import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import logo from "@/assets/logo.png";
import heroPortrait from "@/assets/hero-portrait.jpg";
import { BRAND, SERVICES, SOCIAL_LINKS, SITE_URL, canonicalUrl } from "@/lib/site";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const nav = [
  { to: "/about", label: "認識日日眉好" },
  { to: "/portfolio", label: "作品案例" },
  { to: "/pricing", label: "價格說明" },
  { to: "/knowledge", label: "知識中心" },
  { to: "/faq", label: "常見問題" },
  { to: "/contact", label: "聯絡預約" },
] as const;

export function LineButton({ children = "LINE 免費評估", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <a href={BRAND.lineUrl} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full bg-line px-6 py-3 text-sm font-medium text-line-foreground transition hover:opacity-90 ${className}`}>
      {children}
    </a>
  );
}

const navLinkCls = "whitespace-nowrap border-b border-transparent py-1 transition hover:text-champagne";
const navActive = { className: "border-primary text-primary" };
const menuActive = { className: "text-champagne" };

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="container-page flex h-16 items-center gap-6">
        <Link to="/" className="mr-auto flex items-center gap-2 whitespace-nowrap">
          <span className="font-serif text-base tracking-widest md:text-lg">{BRAND.name}</span>
          <img src={logo} alt="" width={853} height={435} className="h-6 w-auto md:h-7" />
        </Link>
        <nav aria-label="主選單" className="hidden items-center gap-5 text-sm lg:flex">
          {nav.map((n) => <Link key={n.to} to={n.to} className={navLinkCls} activeProps={navActive}>{n.label}</Link>)}
        </nav>
        <LineButton className="px-4 py-2 text-xs lg:text-sm">LINE 諮詢</LineButton>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="-mr-2 p-2 lg:hidden" aria-label="開啟選單"><Menu className="size-5" aria-hidden="true" /></SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="font-serif text-base tracking-widest">{BRAND.name}</SheetTitle>
            <nav aria-label="主選單" className="mt-8 flex flex-col gap-1">
              <Link to="/" className="py-3" activeOptions={{ exact: true }} activeProps={menuActive} onClick={() => setOpen(false)}>首頁</Link>
              {nav.map((n) => <Link key={n.to} to={n.to} className="py-3" activeProps={menuActive} onClick={() => setOpen(false)}>{n.label}</Link>)}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="font-serif text-xl tracking-widest">{BRAND.name}</p>
          <p className="mt-3 text-sm opacity-80">「{BRAND.motto}」</p>
          <p className="mt-3 text-sm opacity-80">服務地區：{BRAND.serviceAreas.join("、")}</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 eyebrow">Pages</p>
          {nav.map((n) => <Link key={n.to} to={n.to} className="block py-1 opacity-80 hover:opacity-100">{n.label}</Link>)}
        </div>
        <div className="text-sm">
          <p className="mb-3 eyebrow">Services</p>
          {SERVICES.map((s) => <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="block py-1 opacity-80 hover:opacity-100">淡水{s.name}</Link>)}
        </div>
        <address className="not-italic text-sm opacity-80 space-y-1">
          <p className="mb-3 eyebrow opacity-100">Contact</p>
          <p>地址：{BRAND.address}</p>
          <p>LINE：<a href={BRAND.lineUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 break-all">{BRAND.lineUrl}</a></p>
          <p>{BRAND.hours}</p>
          {SOCIAL_LINKS.length > 0 && <p className="flex gap-4 pt-2">{SOCIAL_LINKS.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</p>}
        </address>
      </div>
      <p className="border-t border-primary-foreground/20 py-5 text-center text-xs opacity-60">© {new Date().getFullYear()} {BRAND.name}｜本網站內容為美容服務資訊，不取代醫療診斷</p>
    </footer>
  );
}

export type Crumb = {
  label: string;
  to?: "/" | "/portfolio" | "/knowledge";
  hash?: string;
};

const crumbCls = "text-primary underline decoration-champagne decoration-1 underline-offset-4 hover:text-champagne";

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="麵包屑" className="text-xs text-muted-foreground">
      <Link to="/" className={crumbCls}>首頁</Link>
      {items.map((i) => (
        <span key={i.label}>
          {" ／ "}
          {i.to && i.hash ? (
            <Link to={i.to} hash={i.hash} className={crumbCls}>{i.label}</Link>
          ) : i.to ? (
            <Link to={i.to} className={crumbCls}>{i.label}</Link>
          ) : (
            <span aria-current="page">{i.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHead({ eyebrow, title, intro, crumbs }: { eyebrow: string; title: string; intro?: string; crumbs: Crumb[] }) {
  return (
    <section className="border-b bg-secondary/60">
      <div className="container-page py-14 md:py-20 fade-up">
        <Crumbs items={crumbs} />
        <p className="eyebrow mt-6">{eyebrow}</p>
        <h1 className="mt-3 text-3xl md:text-4xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-muted-foreground">{intro}</p>}
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y border-y">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none justify-between font-serif text-lg">
            {f.q}<span className="text-champagne transition group-open:rotate-45">＋</span>
          </summary>
          <p className="mt-3 text-muted-foreground">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand() {
  return (
    <section className="container-page mt-24">
      <div className="bg-blush/60 px-6 py-14 text-center md:px-16">
        <p className="eyebrow">Free Assessment</p>
        <h2 className="mt-3 text-2xl md:text-3xl">先傳照片，免費評估適合的眉型</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">提供素顏正面、左側、右側三張自然光照片，紋繡師會依妳的五官比例與原生眉毛給予建議。</p>
        <LineButton className="mt-8">加入 LINE 免費評估</LineButton>
      </div>
    </section>
  );
}

export function TbdNote({ children }: { children: ReactNode }) {
  return <p className="border-l-2 border-champagne bg-muted px-4 py-3 text-sm text-muted-foreground">{children}</p>;
}

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }),
});

// Prepends 首頁 so every trail starts at the site root, matching <Crumbs>.
export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  type: "application/ld+json",
  children: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "首頁", path: "/" }, ...items].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: canonicalUrl(c.path) })),
  }),
});

export const shareImage = `${SITE_URL}${heroPortrait}`;
export const logoImage = `${SITE_URL}${logo}`;

export const seo = (title: string, description: string, path: string, type = "website") => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: canonicalUrl(path) },
    { property: "og:image", content: shareImage },
    { property: "og:image:width", content: "1280" },
    { property: "og:image:height", content: "1920" },
    { property: "og:image:alt", content: `紋繡師${BRAND.artist}｜${BRAND.name}` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: shareImage },
  ],
  links: [{ rel: "canonical", href: canonicalUrl(path) }],
});
