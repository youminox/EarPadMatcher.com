import type { AmazonProductCard } from "@/lib/amazon";

export type ArticleType = "transactional" | "informational";
export type SeoStatus = "indexed" | "vault";

export interface TocItem {
  id: string;
  label: string;
}

export interface ComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ReviewedProduct {
  rank: number;
  badge: string;
  name: string;
  brand: string;
  bestFor: string;
  material: string;
  mountingStyle: string;
  thicknessMm: string;
  ancImpact: string;
  summary: string;
  analysis: string;
  pros: string[];
  cons: string[];
  queryUS: string;
  queryES?: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  html: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Article {
  id: number;
  slug: string;
  type: ArticleType;
  cluster: string;
  title: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  seoStatus: SeoStatus;
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  requiresImage: boolean;
  heroImage: string | null;
  heroImageAlt: string | null;
  mountingBadge?: string;
  directSnippetAnswer: string;
  keyTakeaways: string[];
  toc: TocItem[];
  comparisonTable?: ComparisonTable | null;
  reviewedProducts?: ReviewedProduct[];
  sections: ArticleSection[];
  amazonRecommendations: AmazonProductCard[];
  faqs: FaqItem[];
}

/**
 * Lightweight DTO safe to serialize into Client Components (never includes body HTML).
 */
export interface ArticleCardDTO {
  slug: string;
  type: ArticleType;
  cluster: string;
  clusterShortName: string;
  title: string;
  metaDescription: string;
  releaseAt: string;
  readTimeMinutes: number;
  requiresImage: boolean;
  heroImage: string | null;
  heroImageAlt: string | null;
  mountingBadge?: string;
}
