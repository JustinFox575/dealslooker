import { Story, storyMeta } from "@/components/story";
import { affiliatePage } from "@/lib/editorial";

export async function generateMetadata() {
  return storyMeta(affiliatePage);
}

export default function AffiliateDisclosurePage() {
  return <Story page={affiliatePage} />;
}
