import { Story, storyMeta } from "@/components/story";
import { aboutPage } from "@/lib/editorial";

export async function generateMetadata() {
  return storyMeta(aboutPage);
}

export default function AboutPage() {
  return <Story page={aboutPage} />;
}
