// Feature tags shown as filters on the portfolio gallery; a case can carry several.
export const PORTFOLIO_TAGS = ["男士眉型", "舊眉修正", "眉型改造", "一年後回補"] as const;
export type PortfolioTag = (typeof PORTFOLIO_TAGS)[number];

export type PortfolioCase = {
  id: string;
  serviceSlug: string;
  title: string;
  tags: PortfolioTag[];
  before: string;
  after: string;
  afterLabel: string;
  need: string;
  design: string;
  outcome: string;
};

// Only owner-provided, consented case photos and verified descriptions belong here.
export const PORTFOLIO_CASES: PortfolioCase[] = [];
