import type { Article } from "@/lib/cms/types";

export const SEED_ARTICLES: Article[] = [];

export function isKnownSeedId(_id: string) {
  return false;
}

export function getSeedArticleById(_id: string): Article | undefined {
  return undefined;
}
