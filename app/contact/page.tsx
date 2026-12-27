import { Story, storyMeta } from "@/components/story";
import { contactPage } from "@/lib/editorial";

export async function generateMetadata() {
  return storyMeta(contactPage);
}

export default function ContactPage() {
  return <Story page={contactPage} />;
}
