import Link from "next/link";
import { ProductImage } from "@/components/product-image";
import { currentPrice, discountPercent, money, storeName } from "@/lib/format";
import { relativeTime } from "@/lib/community";
import { chrome, phrase, t } from "@/lib/locale";
import type { CommunityCard } from "@/lib/community";
import type { Lang } from "@/lib/types";

export function CommunityPostCard({
  post,
  lang,
  href,
}: {
  post: CommunityCard;
  lang: Lang;
  href?: string;
}) {
  const deal = post.deal;
  const percent = deal ? discountPercent(deal) : 0;
  const tagLabel =
    post.tag === "picks"
      ? phrase(lang, chrome.commPicks)
      : post.tag === "codes"
        ? t({ en: "Promo Codes", es: "Códigos" }, lang)
        : post.tag === "questions"
          ? t({ en: "Questions", es: "Preguntas" }, lang)
          : "";
  const inner = (
    <>
      <div className="comm-post-head">
        <span className="comm-avatar" style={{ background: post.tone }}>
          {post.initials}
        </span>
        <div className="comm-post-meta">
          <strong>
            {post.author}
            {post.featured ? <i className="comm-verified" aria-label="Verified" /> : null}
          </strong>
          <span>
            {relativeTime(post.createdAt, lang)}
            {post.featured ? ` · ${phrase(lang, chrome.commEdited)}` : ""}
            {tagLabel ? ` · #${tagLabel}` : ""}
          </span>
        </div>
        <span className="comm-more" aria-hidden="true">
          ···
        </span>
      </div>
      {post.featured ? <em className="comm-featured">{phrase(lang, chrome.commFeatured)}</em> : null}
      <h2>{t(post.title, lang)}</h2>
      <p className="comm-body">{t(post.body, lang)}</p>
      {deal ? (
        <span className="comm-embed">
          {deal.image ? (
            <span className="comm-embed-photo">
              <ProductImage src={deal.image} sizes="88px" />
            </span>
          ) : null}
          <span className="comm-embed-copy">
            <small>{storeName(deal.retailer)}</small>
            <b>{t(deal.title, lang)}</b>
            <span className="comm-embed-price">
              <strong>{money(currentPrice(deal), deal.currency)}</strong>
              {deal.listPrice > currentPrice(deal) ? <s>{money(deal.listPrice, deal.currency)}</s> : null}
              {percent > 0 ? <i>-{percent}%</i> : null}
            </span>
          </span>
        </span>
      ) : null}
      {post.reactions && post.reactions.length > 0 ? (
        <div className="comm-reactions">
          {post.reactions.map((item) => (
            <span key={item.emoji}>
              {item.emoji} {item.count}
            </span>
          ))}
        </div>
      ) : null}
      <div className="comm-actions">
        <span aria-hidden="true">
          <ShareIcon />
        </span>
        <span>
          <ChatIcon /> {post.comments}
        </span>
        <span aria-hidden="true">
          <SmileIcon />
        </span>
        <span className="comm-votes">
          <b>↑</b> {post.votes} <b>↓</b>
        </span>
      </div>
    </>
  );

  if (!href) return <article className="comm-post">{inner}</article>;
  return (
    <article className="comm-post">
      <Link href={href} className="comm-post-link">
        {inner}
      </Link>
    </article>
  );
}

function ShareIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="4" cy="8" r="1.6" fill="currentColor" />
      <circle cx="12" cy="4" r="1.6" fill="currentColor" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      <path d="M5.4 7.3 10.6 4.7M5.4 8.7 10.6 11.3" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

function SmileIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 9.2c.6 1 1.4 1.5 2 1.5s1.4-.5 2-1.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="6.2" cy="6.6" r="0.7" fill="currentColor" />
      <circle cx="9.8" cy="6.6" r="0.7" fill="currentColor" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3 3.5h10a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 13 11.5H8l-3.5 2v-2H3A1.5 1.5 0 0 1 1.5 10V5A1.5 1.5 0 0 1 3 3.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
