import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Images, Search } from "lucide-react";
import studio from "@/assets/studio.jpg";
import { SERVICES, getService } from "@/lib/site";
import { PORTFOLIO_TAGS, type PortfolioCase, type PortfolioTag } from "@/lib/portfolio";
import { Crumbs, type Crumb } from "@/components/site";

const chipCls = "inline-flex items-center whitespace-nowrap rounded-full border px-4 py-2 text-sm transition hover:border-champagne";
const chipOn = "border-primary bg-primary text-primary-foreground hover:border-primary";

export function GalleryHero({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <section className="relative isolate overflow-hidden border-b">
      <img src={studio} alt="" width={1280} height={912} className="absolute inset-0 -z-10 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
      <div className="container-page py-14 md:py-20 fade-up">
        <Crumbs items={crumbs} />
        <div className="mt-8 text-center">
          <p className="eyebrow">Brow Gallery</p>
          <h1 className="mt-3 text-3xl tracking-[0.2em] md:text-5xl">{title}</h1>
          <p className="mt-5 text-sm tracking-widest text-muted-foreground md:text-base">真實案例 × 專業設計 × 自然耐看</p>
        </div>
      </div>
    </section>
  );
}

// Service chips are links so each category keeps its own URL; "全部作品" is the index.
export function ServiceChips({ active }: { active?: string }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      <Link to="/portfolio" className={`${chipCls} ${active ? "" : chipOn}`}>全部作品</Link>
      {SERVICES.map((s) => (
        <Link key={s.slug} to="/portfolio/$slug" params={{ slug: s.slug }} className={`${chipCls} ${active === s.slug ? chipOn : ""}`}>{s.name}</Link>
      ))}
    </div>
  );
}

function CaseCard({ item }: { item: PortfolioCase }) {
  const service = getService(item.serviceSlug);
  return (
    <Link to="/portfolio/$slug" params={{ slug: item.serviceSlug }} hash={item.id} className="group block overflow-hidden rounded-lg border bg-card transition hover:border-champagne">
      <div className="grid grid-cols-2 gap-0.5 bg-border">
        {(["before", "after"] as const).map((stage) => (
          <figure key={stage} className="relative">
            <img src={item[stage]} alt={`${item.title}・${stage === "before" ? "施作前" : item.afterLabel}`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <figcaption className="absolute bottom-1.5 left-1.5 rounded bg-background/85 px-1.5 text-[11px]">{stage === "before" ? "施作前" : item.afterLabel}</figcaption>
          </figure>
        ))}
      </div>
      <div className="p-4">
        <p className="flex flex-wrap gap-1.5">
          {[service?.name, ...item.tags].filter(Boolean).map((t) => <span key={t} className="rounded bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground">{t}</span>)}
        </p>
        <p className="mt-2 flex items-center justify-between gap-2 text-sm">
          {item.title}<ArrowRight className="size-4 shrink-0 text-champagne transition group-hover:translate-x-0.5" aria-hidden="true" />
        </p>
      </div>
    </Link>
  );
}

function PendingCard({ slug, name }: { slug: string; name: string }) {
  return (
    <Link to="/portfolio/$slug" params={{ slug }} className="group block overflow-hidden rounded-lg border bg-card transition hover:border-champagne">
      <div className="flex aspect-[8/3] flex-col items-center justify-center gap-2 bg-secondary/60 text-muted-foreground">
        <Images className="size-5" aria-hidden="true" />
        <span className="text-xs">授權照片待上架</span>
      </div>
      <p className="flex items-center justify-between p-4 text-sm">{name}案例<ArrowRight className="size-4 text-champagne transition group-hover:translate-x-0.5" aria-hidden="true" /></p>
    </Link>
  );
}

export function PortfolioGallery({ cases }: { cases: PortfolioCase[] }) {
  const [tag, setTag] = useState<PortfolioTag | null>(null);
  const [query, setQuery] = useState("");
  const q = query.trim();
  const shown = cases.filter((c) => (!tag || c.tags.includes(tag)) && (!q || [c.title, c.need, getService(c.serviceSlug)?.name, ...c.tags].some((t) => t?.includes(q))));
  return (
    <section className="container-page py-12 md:py-16">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl">找到適合妳的眉型</h2>
          <p className="mt-2 text-sm text-muted-foreground">依照妳的眉毛狀況或想改善的需求，瀏覽真實作品案例。</p>
        </div>
        <label className="relative block md:w-80">
          <span className="sr-only">搜尋案例</span>
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜尋案例：例如「眉尾缺失」、「舊眉修正」" className="w-full rounded-full border bg-card py-2.5 pl-10 pr-4 text-sm outline-none focus-visible:border-champagne" />
        </label>
      </div>
      <div className="mt-6 space-y-3">
        <ServiceChips />
        <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="特色標籤">
          {PORTFOLIO_TAGS.map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(tag === t ? null : t)} className={`${chipCls} ${tag === t ? chipOn : ""}`}>#{t}</button>
          ))}
        </div>
      </div>
      {cases.length === 0 ? (
        <>
          <p className="mt-8 text-sm text-muted-foreground">僅刊登取得顧客授權的真實案例，照片整理中，敬請期待。</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{SERVICES.map((s) => <PendingCard key={s.slug} slug={s.slug} name={s.name} />)}</div>
        </>
      ) : shown.length === 0 ? (
        <p className="mt-10 text-sm text-muted-foreground">沒有符合的案例，試試其他關鍵字或分類。</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{shown.map((c) => <CaseCard key={c.id} item={c} />)}</div>
      )}
    </section>
  );
}
