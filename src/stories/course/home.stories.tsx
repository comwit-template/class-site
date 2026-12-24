/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import Home from "@/services/app/page/home";
import { SiteFooter } from "@/services/app/_components/site-footer";
import { SiteHeader } from "@/services/app/_components/site-header";
import { TabBar } from "@/services/app/_components/tab-bar";
import { sampleStore } from "../fixtures";

const meta = {
  id: "course-home",
  title: "강의/홈",
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
  },
  render: () => (
    <>
      <SiteHeader />
      <Home />
      <SiteFooter />
      <TabBar />
    </>
  ),
  tags: ["!autodocs"],
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  name: "견본 플랫폼",
  parameters: { apiMock: { data: sampleStore } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [first, second] = sampleStore.banners;
    await expect(await canvas.findByText(first.headline)).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "다음 배너" }));
    await expect(await canvas.findByText("2 / 4")).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: new RegExp(second.headline) }),
    ).toHaveAttribute("href", second.linkUrl);
    // 15분을 고른 상태라 한 차시가 더 긴 목도리는 없고, 넉넉해요를 누르면 나온다.
    const long = sampleStore.courses.find((course) => course.lessonMinutes > 15)!;
    const card = { name: long.title, level: 3 };
    await expect(canvas.queryByRole("heading", card)).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "넉넉해요" }));
    await expect(await canvas.findByRole("heading", card)).toBeVisible();
  },
};
export const Empty: Story = {
  name: "등록 콘텐츠 없음",
  parameters: { apiMock: { mode: "empty" } },
};
export const Loading: Story = {
  name: "불러오는 중",
  parameters: { apiMock: { mode: "loading" } },
};
