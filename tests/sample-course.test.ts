import { existsSync, readFileSync } from "node:fs";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  anyCourse,
  bannerSchema,
  categorySchema,
  courseSchema,
  instructorSchema,
  kstDay,
  resumeLesson,
} from "@/lib/course";
import {
  sampleCatalog,
  sampleCheckout,
  sampleCommunity,
  sampleData,
  sampleEnrollments,
  sampleOrders,
  samplePurchases,
} from "@/lib/sample-course";
import { SETUP_PROMPT } from "@/lib/setup-prompt";
import { samplePhotos } from "../scripts/seed/catalog";

vi.mock("@/server/repository", () => ({}));

function browser(blocked = false) {
  const saved = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem(key: string, value: string) {
      if (blocked) throw new Error("storage is blocked");
      saved.set(key, value);
    },
  };
  vi.stubGlobal("window", { localStorage });
  vi.stubGlobal("localStorage", localStorage);
}
beforeEach(() => browser());
afterEach(() => vi.unstubAllGlobals());

const { courses, categories, instructors, products, banners } = sampleData;
const page = { page: 1, limit: 50 };
const everything = anyCourse;

it("links every course, bundle and banner to something that exists", () => {
  for (const course of courses) {
    expect(categories.map((c) => c.id)).toContain(course.categoryId);
    if (course.instructorId) expect(instructors.map((i) => i.id)).toContain(course.instructorId);
    expect(course.lessonCount).toBeGreaterThan(0);
  }
  for (const product of products)
    expect(product.courses).toHaveLength(product.courseCount);
  const links = ["/courses", ...courses.map((c) => "/courses/" + c.id)];
  for (const banner of banners) expect(links).toContain(banner.linkUrl);
  expect(new Set(courses.map((c) => c.slug)).size).toBe(courses.length);
});

it("has every picture file and stays inside the limits of the admin forms", () => {
  for (const { file } of Object.values(samplePhotos()))
    for (const path of [file, file.replace(".webp", "-s.webp")])
      expect(existsSync(path), path).toBe(true);
  const stored = (value: unknown) =>
    JSON.parse(
      JSON.stringify(value).replaceAll('"/sample/', '"https://assets.invalid/'),
    );
  for (const course of courses)
    expect(
      courseSchema.safeParse({
        ...stored(course),
        id: undefined,
        categoryId: null,
        instructorId: null,
        sections: stored(
          course.sections.map((section) => ({
            title: section.title,
            lessons: section.lessons.map(({ id: _id, ...lesson }) => lesson),
          })),
        ),
      }).error,
    ).toBeUndefined();
  for (const teacher of instructors)
    expect(
      instructorSchema.safeParse({ ...stored(teacher), id: undefined }).error,
    ).toBeUndefined();
  for (const category of categories)
    expect(
      categorySchema.safeParse({ ...stored(category), id: undefined }).error,
    ).toBeUndefined();
  for (const banner of banners)
    expect(
      bannerSchema.safeParse({ ...stored(banner), id: undefined }).error,
    ).toBeUndefined();
});

it("lists by category and keeps unopened lessons closed until enrolment", async () => {
  const [first] = courses;
  expect(
    (
      await sampleCatalog.findAll(
        { ...everything, category: first.categoryId! },
        page,
      )
    ).items.map((course) => course.id),
  ).toEqual(
    courses.filter((c) => c.categoryId === first.categoryId).map((c) => c.id),
  );
  const closed = (await sampleCatalog.find(first.id))!;
  expect(closed.enrollment).toBeNull();
  expect(
    closed.sections
      .flatMap((section) => section.lessons)
      .filter((lesson) => !lesson.isPreview)
      .every((lesson) => lesson.content === ""),
  ).toBe(true);
  expect(await sampleCatalog.find("없는 강의")).toBeNull();
  await expect(sampleEnrollments.player(first.id)).rejects.toThrow("수강 신청");
});

it("narrows by lesson time, teacher and saved ids the way the live query does", async () => {
  const ids = async (patch: Partial<typeof anyCourse>) =>
    (await sampleCatalog.findAll({ ...anyCourse, ...patch }, page)).items.map(
      (course) => course.id,
    );
  for (const minutes of [10, 15, 20])
    expect(await ids({ minutes })).toEqual(
      courses
        .filter((course) => course.lessonMinutes <= minutes)
        .map((course) => course.id),
    );
  expect(await ids({ instructor: "unassigned" })).toEqual([]);
  for (const teacher of instructors)
    expect(await ids({ instructor: teacher.id })).toEqual(
      courses.filter((course) => course.instructorId === teacher.id).map((course) => course.id),
    );
  const last = courses.at(-1)!;
  expect(await ids({ ids: [last.id] })).toEqual([last.id]);
});

it("resumes at the first lesson that is not finished", async () => {
  const { sections } = courses[0];
  const lessons = sections.flatMap((section) => section.lessons);
  const done = (index: number) => ({
    lessonId: lessons[index].id,
    positionSeconds: 0,
    completed: true,
  });
  const at = (progress: ReturnType<typeof done>[], last: number | null) =>
    resumeLesson({
      sections,
      progress,
      lastLessonId: last === null ? null : lessons[last].id,
    })?.id;
  expect(at([], null)).toBe(lessons[0].id);
  expect(at([], lessons.length - 1)).toBe(lessons.at(-1)!.id);
  expect(at([done(0)], 0)).toBe(lessons[1].id);
  // 마지막 차시를 먼저 끝냈으면 앞으로 돌아가 남은 차시를 연다.
  expect(at([done(lessons.length - 1)], lessons.length - 1)).toBe(lessons[0].id);
  expect(at(lessons.map((_, index) => done(index)), 1)).toBe(lessons[1].id);
});

it.skipIf(!products.length)("opens every course of a bundle", async () => {
  const [bundle] = products;
  await sampleCheckout.prepare({
    itemType: "product",
    itemId: bundle.id,
    couponCode: null,
    requestKey: "sample-request",
    contact: null,
  });
  expect(
    (await sampleEnrollments.findAll(page)).items.map((e) => e.courseId).sort(),
  ).toEqual(bundle.courses.map((course) => course.id).sort());
  expect((await samplePurchases.findAll(page)).items).toMatchObject([
    { productId: bundle.id },
  ]);
});

it.each([
  ["saved", false],
  ["blocked", true],
])(
  "enrols without payment, keeps progress and issues a certificate when storage is %s",
  async (_name, blocked) => {
    browser(blocked);
    const [course] = courses;
    const input = { itemType: "course", itemId: course.id } as const;
    const prepared = await sampleCheckout.prepare({
      ...input,
      couponCode: null,
      requestKey: "sample-request",
      contact: null,
    });
    // 결제창을 여는 길이 없어야 한다.
    expect(prepared).toMatchObject({
      free: true,
      continueUrl: "/learn/" + course.id,
    });
    expect((await sampleOrders.findAll(page)).items).toMatchObject([
      { itemTitle: course.title, paymentLabel: "결제 없음" },
    ]);
    expect(
      (await sampleCheckout.quote({ ...input, couponCode: null }))
        .alreadyEnrolled,
    ).toBe(true);

    const lessons = (await sampleEnrollments.player(course.id)).sections.flatMap(
      (section) => section.lessons,
    );
    expect(lessons.every((lesson) => lesson.content !== "")).toBe(true);
    let result = await sampleEnrollments.saveProgress({
      lessonId: lessons[0].id,
      positionSeconds: 5,
      completed: false,
    });
    expect(result).toMatchObject({ completed: false, completedLessons: 0 });
    expect(await sampleEnrollments.stamps()).toEqual([]);
    for (const lesson of lessons)
      result = await sampleEnrollments.saveProgress({
        lessonId: lesson.id,
        positionSeconds: 0,
        completed: true,
      });
    expect(result).toMatchObject({ progressPercent: 100 });
    expect(await sampleEnrollments.stamps()).toEqual([kstDay(Date.now())]);
    expect(await sampleEnrollments.certificate(result.certificateId!)).toMatchObject(
      { courseTitle: course.title },
    );

    await sampleCommunity.writeReview({
      courseId: course.id,
      rating: 4,
      content: "차근차근 따라 하기 좋았어요.",
    });
    expect((await sampleCatalog.find(course.id))!.ratingLabel).toBe("4.0");
  },
);

it("shows the same setup message in the admin guide, README and AGENTS", () => {
  for (const file of ["README.md", "AGENTS.md"]) {
    // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
    const text = readFileSync(file, "utf8").replaceAll(/^ *> ?/gm, "");
    expect(text, file).toContain(SETUP_PROMPT);
  }
  // 작업 화면의 입력칸에 그대로 들어간다. 채울 빈칸이 줄마다 하나씩 있어야 한다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000);
  const blanks = SETUP_PROMPT.split("\n").filter((line) => line.endsWith(":"));
  expect(blanks.length).toBeGreaterThanOrEqual(5);
  expect(blanks.length).toBeLessThanOrEqual(8);
});
