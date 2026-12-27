import { Story, storyMeta } from "@/components/story";
import { giveawayPage } from "@/lib/editorial";

export async function generateMetadata() {
  return storyMeta(giveawayPage);
}

export default function GiveawayPage() {
  return <Story page={giveawayPage} />;
}
