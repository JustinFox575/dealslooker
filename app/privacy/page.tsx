import { Story, storyMeta } from "@/components/story";
import { privacyPage } from "@/lib/editorial";

export async function generateMetadata() {
  return storyMeta(privacyPage);
}

export default function PrivacyPage() {
  return <Story page={privacyPage} />;
}
