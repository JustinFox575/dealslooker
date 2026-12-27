const APPAREL =
  /\b(pajama|pyjamas?|nightgown|robe|bra|bras|brassiere|lingerie|underwear|panty|panties|briefs?|boxers?|shapewear|sweater|sweaters|cardigan|hoodie|sweatshirt|t-?shirts?|tank tops?|blouse|blouses|dress|dresses|gown|skirt|skirts|jeans|pants|trousers|palazzo|leggings|joggers|shorts|jacket|jackets|coat|coats|parka|windbreaker|romper|jumpsuit|bodysuit|swimsuit|swimwear|bikini|socks?|stockings?|tights|shoes?|boots?|sandals?|sneakers?|trainers?|loafers?|heels?|slippers?|clogs?|mules?|oxfords?|wedges?|outfit|apparel|clothing|pullover|vests?|polo|shirts?|activewear|sportswear|sweatsuit|tracksuit|workout tops?|yoga pants?)\b/i;

const APPAREL_CATEGORY =
  /clothing,\s*shoes\s*&\s*jewelry|women'?s clothing|men'?s clothing|boys'? clothing|girls'? clothing|\bapparel\b|\bfashion\b|\bshoes\b|\bclothing\b/i;

export function isApparelText(...parts: Array<string | undefined>): boolean {
  const text = parts.filter(Boolean).join(" ").toLowerCase();
  if (!text) return false;
  if (APPAREL_CATEGORY.test(text) || APPAREL.test(text)) return true;
  return false;
}

export function isApparelDeal(deal: { title?: { en?: string }; category?: string; subcategory?: string }): boolean {
  return isApparelText(deal.title?.en, deal.category, deal.subcategory);
}
