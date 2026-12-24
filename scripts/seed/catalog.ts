import "server-only";
import type { UploadFolder } from "../../src/lib/course";
import type { ImageAsset } from "../../src/lib/image";
import { sampleData } from "../../src/lib/sample-course";
import {
  catalogRepository,
  contentRepository,
  productRepository,
} from "../../src/server/repository";

export const SEED_OWNER = "sample-seed";
const EVERYTHING = { search: "", status: "" };

/**
 * 견본 플랫폼이 쓰는 사진. 키는 `/sample/pot-rice-cover.webp` 같은 화면 주소에 올릴 폴더를 붙인 것이다.
 * 같은 그림을 강의와 묶음 상품이 함께 쓰면 폴더마다 한 번씩 올린다(저장 검증이 폴더를 본다).
 */
export function samplePhotos(): Record<
  string,
  { file: string; folder: UploadFolder }
> {
  const { categories, courses, instructors, products, banners } = sampleData;
  const groups: [UploadFolder, (ImageAsset | null)[]][] = [
    ["categories", categories.map((category) => category.image)],
    [
      "courses",
      courses.flatMap(({ thumbnail, detail, sections }) => [
        thumbnail,
        ...detail.works,
        ...detail.scenes.map((scene) => scene.image),
        detail.suppliesImage,
        ...sections.flatMap((section) =>
          section.lessons.map((lesson) => lesson.image),
        ),
      ]),
    ],
    [
      "instructors",
      instructors.flatMap(({ image, workImage }) => [image, workImage]),
    ],
    ["products", products.map((product) => product.thumbnail)],
    ["banners", banners.map((banner) => banner.image)],
  ];
  return Object.fromEntries(
    groups.flatMap(([folder, images]) =>
      images.flatMap((image) =>
        image
          ? [[photoKey(folder, image), { file: "public" + image.url, folder }]]
          : [],
      ),
    ),
  );
}
export const photoKey = (folder: UploadFolder, image: ImageAsset) =>
  `${folder}:${image.url}`;

/**
 * 견본 분야·강사·강의와 커리큘럼·묶음 상품·배너·공지를 DB 로 옮긴다. 중간에 멈춰도 다시 실행하면 없는 것만 채운다.
 * 이미 있는 강의와 상품은 덮지 않고, 배너와 공지는 하나라도 있으면 그대로 둔다.
 * `run` 은 한 번 실행하는 동안의 기억이다. 배너를 넣다가 끊겨 다시 부르면 빠진 것만 채운다.
 */
export async function seedCatalog(
  photos: Record<string, ImageAsset>,
  run: { banners?: boolean; notices?: boolean } = {},
) {
  const { categories, instructors, courses, products, banners, notices } =
    sampleData;
  const uploaded = (folder: UploadFolder, image: ImageAsset | null) =>
    image && photos[photoKey(folder, image)];
  const coursePhoto = (image: ImageAsset) => uploaded("courses", image)!;

  const categoryIds = new Map(
    (await catalogRepository.findCategories()).map((c) => [c.slug, c.id]),
  );
  for (const { slug, name, image } of categories)
    if (!categoryIds.has(slug))
      categoryIds.set(
        slug,
        await catalogRepository.saveCategory(
          { slug, name, image: uploaded("categories", image) },
          SEED_OWNER,
        ),
      );

  // 강사는 주소가 없어 이름으로 찾는다.
  const saved = await catalogRepository.findInstructors();
  const instructorIds = new Map<string, string>();
  for (const { id, name, title, bio, image, workImage } of instructors)
    instructorIds.set(
      id,
      saved.find((row) => row.name === name)?.id ??
        (await catalogRepository.saveInstructor(
          {
            name,
            title,
            bio,
            image: uploaded("instructors", image),
            workImage: uploaded("instructors", workImage),
          },
          SEED_OWNER,
        )),
    );

  const courseIds = new Map<string, string>();
  for (let page = 1; ; page++) {
    const found = await catalogRepository.findAll(EVERYTHING, {
      page,
      limit: 100,
    });
    for (const { slug, id } of found.items) courseIds.set(slug, id);
    if (page >= found.totalPages) break;
  }
  let added = 0;
  // 목록은 최근 공개순이므로 뒤에서부터 넣어 견본과 같은 순서로 보이게 한다.
  for (const course of courses.toReversed()) {
    if (courseIds.has(course.slug)) continue;
    courseIds.set(
      course.slug,
      await catalogRepository.save(
        {
          title: course.title,
          slug: course.slug,
          categoryId: categoryIds.get(course.categoryId ?? "") ?? null,
          instructorId: instructorIds.get(course.instructorId ?? "") ?? null,
          summary: course.summary,
          description: course.description,
          detail: {
            works: course.detail.works.map(coursePhoto),
            scenes: course.detail.scenes.map((scene) => ({
              ...scene,
              image: coursePhoto(scene.image),
            })),
            supplies: course.detail.supplies,
            suppliesImage: uploaded("courses", course.detail.suppliesImage),
          },
          thumbnail: uploaded("courses", course.thumbnail),
          level: course.level,
          price: course.price,
          discountPrice: course.discountPrice,
          discountEndsAt: null,
          status: "published",
          sections: course.sections.map((section) => ({
            title: section.title,
            lessons: section.lessons.map((lesson) => ({
              title: lesson.title,
              video: lesson.video && {
                provider: lesson.video.provider,
                url: lesson.video.url,
              },
              durationSeconds: lesson.durationSeconds,
              isPreview: lesson.isPreview,
              content: lesson.content,
              image: uploaded("courses", lesson.image),
            })),
          })),
        },
        SEED_OWNER,
      ),
    );
    added += 1;
  }

  const productSlugs = new Set<string>();
  for (let page = 1; ; page++) {
    const found = await productRepository.findAll(EVERYTHING, {
      page,
      limit: 100,
    });
    for (const { slug } of found.items) productSlugs.add(slug);
    if (page >= found.totalPages) break;
  }
  for (const product of products.toReversed())
    if (!productSlugs.has(product.slug))
      await productRepository.save(
        {
          title: product.title,
          slug: product.slug,
          categoryId: categoryIds.get(product.categoryId ?? "") ?? null,
          summary: product.summary,
          description: product.description,
          thumbnail: uploaded("products", product.thumbnail),
          kind: product.kind,
          price: product.price,
          discountPrice: product.discountPrice,
          discountEndsAt: null,
          status: "published",
          downloadLimit: null,
          fileIds: [],
          courseIds: product.courses.flatMap(
            (course) => courseIds.get(course.slug) ?? [],
          ),
        },
        SEED_OWNER,
      );

  const savedBanners = await contentRepository.findBanners();
  run.banners ??= savedBanners.length === 0;
  if (run.banners)
    for (const banner of banners.filter(
      ({ title }) => !savedBanners.some((row) => row.title === title),
    ))
      await contentRepository.saveBanner(
        {
          title: banner.title,
          image: uploaded("banners", banner.image)!,
          // 견본 주소의 강의는 slug 이므로 저장된 id 로 바꾼다.
          linkUrl: banner.linkUrl.replace(
            /(?<=^\/courses\/).+$/,
            (slug) => courseIds.get(slug) ?? slug,
          ),
          headline: banner.headline,
          text: banner.text,
          color: banner.color,
          position: banner.position,
          active: true,
          startsAt: null,
          endsAt: null,
        },
        SEED_OWNER,
      );

  const savedNotices = (
    await contentRepository.findNotices(EVERYTHING, { page: 1, limit: 100 })
  ).items;
  run.notices ??= savedNotices.length === 0;
  if (run.notices)
    // 목록은 최근 공개순이므로 뒤에서부터 넣는다.
    for (const { title, content, pinned } of notices
      .filter(({ title }) => !savedNotices.some((row) => row.title === title))
      .toReversed())
      await contentRepository.saveNotice(
        { title, content, pinned, status: "published" },
        SEED_OWNER,
      );
  return { added, bannersKept: !run.banners, noticesKept: !run.notices };
}
