import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, seo } from "@/components/site";
import { GalleryHero, PortfolioGallery } from "@/components/portfolio-gallery";
import { PORTFOLIO_CASES } from "@/lib/portfolio";

export const Route = createFileRoute("/portfolio/")({
  head: () => seo("作品案例｜淡水飄眉・霧眉・霧唇真實案例｜日日眉好 紋繡設計所", "日日眉好 紋繡設計所的飄眉、霧眉、飄霧眉、紋眼線與霧唇作品案例，說明顧客需求與眉型設計考量。", "/portfolio"),
  component: Portfolio,
});

function Portfolio() {
  return (
    <>
      <GalleryHero title="作品集" crumbs={[{ label: "作品案例" }]} />
      <PortfolioGallery cases={PORTFOLIO_CASES} />
      <CtaBand />
    </>
  );
}
