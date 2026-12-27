import { chrome } from "./locale";
import type { Copy, GuideTopic } from "./types";

export const guideTopics: { id: GuideTopic | "all" | "calendar"; href: string; label: Copy }[] = [
  { id: "all", href: "/shopping-guides", label: chrome.shoppingGuides },
  { id: "electronics", href: "/shopping-guides?topic=electronics", label: chrome.guideElectronics },
  { id: "home", href: "/shopping-guides?topic=home", label: chrome.guideHome },
  { id: "kitchen", href: "/shopping-guides?topic=kitchen", label: chrome.guideKitchen },
  { id: "beauty", href: "/shopping-guides?topic=beauty", label: chrome.guideBeauty },
  { id: "sports", href: "/shopping-guides?topic=sports", label: chrome.guideSports },
  { id: "tips", href: "/shopping-guides?topic=tips", label: chrome.guideTips },
  { id: "stores", href: "/shopping-guides?topic=stores", label: chrome.guideStores },
  { id: "calendar", href: "/shopping-guides?topic=calendar", label: chrome.guideCalendar },
];

export function topicLabel(topic: string | undefined): Copy {
  return guideTopics.find((item) => item.id === topic)?.label ?? chrome.shoppingGuides;
}
