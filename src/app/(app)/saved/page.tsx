import type { Metadata } from "next";
import Saved from "@/services/app/page/saved";
import { siteText } from "@/lib/ui-text";

export const metadata: Metadata = {
  title: siteText.pages.saved,
  robots: { index: false },
};
export default function Page() {
  return <Saved />;
}
