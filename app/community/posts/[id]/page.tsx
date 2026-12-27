import Link from "next/link";
import { notFound } from "next/navigation";
import { CommunityPostCard } from "@/components/community-post-card";
import { getCommunityPost } from "@/lib/community";
import { getLang, getRegion, phrase } from "@/lib/i18n";
import { getPost } from "@/lib/queries";
import { initialsFor } from "@/lib/community";

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lang = await getLang();
  const region = await getRegion();
  const live = getCommunityPost(id, region);
  const fallback = getPost(id);
  if (!live && !fallback) notFound();
  const post = live ?? {
    ...fallback!,
    initials: initialsFor(fallback!.author),
    tone: "#fb923c",
  };

  return (
    <article className="page community-page">
      <div className="community-shell is-single">
        <p className="comm-back">
          <Link href="/community">{phrase(lang, { en: "← Community", es: "← Comunidad" })}</Link>
        </p>
        <CommunityPostCard post={post} lang={lang} />
      </div>
    </article>
  );
}
