import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ClipboardCheck,
  PackageCheck,
  SearchCheck,
  ShieldCheck,
  Target,
  XCircle
} from "lucide-react";
import {
  brandSafeCards,
  futureServiceLinks,
  heroOutcomeCards,
  idealPartners,
  navLinks,
  partnershipProcessSteps,
  regainControlCards,
  resellerComparison,
  riskAvoidanceRows,
  siteConfig,
  snapshotChecklist,
  supportLevels
} from "@/lib/brand-content";
import { SnapshotRequestForm } from "@/components/SnapshotRequestForm";

function SectionIntro({
  eyebrow,
  title,
  copy,
  align = "left",
  tone = "light"
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <p className={tone === "dark" ? "eyebrow text-amber" : "eyebrow"}>{eyebrow}</p> : null}
      <h2 className={tone === "dark" ? "section-title text-white" : "section-title"}>{title}</h2>
      {copy ? <p className={tone === "dark" ? "section-copy text-white/70" : "section-copy"}>{copy}</p> : null}
    </div>
  );
}

function CtaButtons() {
  return (
    <div className="cta-cluster">
      <p className="cta-handwritten-callout" aria-hidden="true">
        Low-risk first step
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a className="btn-primary" href={siteConfig.reviewHref}>
          <SearchCheck size={18} aria-hidden="true" />
          {siteConfig.primaryCta}
        </a>
        <a className="btn-secondary" href="#partner-model">
          {siteConfig.secondaryCta}
          <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">
        No Seller Central login. No account access. No obligation. Initial snapshot typically completed within 2 business days using public
        Amazon marketplace data.
      </p>
    </div>
  );
}

function HeroDashboard() {
  const stages = [
    {
      title: "Channel Control",
      items: ["Seller crowding", "Buy Box volatility", "Price erosion"],
      icon: SearchCheck
    },
    {
      title: "Growth Opportunities",
      items: ["Listing gaps", "SKU opportunity", "Bundle potential"],
      icon: BarChart3
    },
    {
      title: "Controlled Expansion",
      items: ["Initial SKUs", "FBA coverage", "Reorder path"],
      icon: ClipboardCheck
    }
  ];

  return (
    <div
      className="snapshot-visual-wrap relative lg:max-w-[540px] lg:justify-self-end"
      role="img"
      aria-label="Amazon Channel Snapshot report showing channel control, growth opportunities, controlled expansion, status pills, and result"
    >
      <div className="hero-dashboard snapshot-motion relative">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber/20 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-growth/20 blur-3xl" aria-hidden="true" />
        <div className="snapshot-sheen" aria-hidden="true" />
        <div className="snapshot-scanline" aria-hidden="true" />

        <div className="relative flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div>
            <p className="text-xs font-bold uppercase text-amber">Amazon Channel Snapshot</p>
            <p className="mt-1 text-sm text-white/70">No login required &middot; 2 business days &middot; Public marketplace data</p>
          </div>
          <span className="rounded-md border border-growth/40 bg-growth/20 px-3 py-1 text-sm font-bold text-white">Report</span>
        </div>

        <div className="relative p-5">
          <p className="mb-4 text-sm font-bold text-white">What your brand can quickly see</p>
          <div className="grid gap-3 lg:grid-cols-3 lg:items-stretch lg:gap-4">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <div className="relative min-w-0" key={stage.title}>
                  <div className="snapshot-stage-card flex h-full min-h-[176px] min-w-0 flex-col rounded-lg border border-white/10 bg-[#2d343a] p-3 shadow-tight">
                    <div className="flex flex-col items-start gap-2">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-white/10 bg-white/10 text-amber">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <h3 className="min-w-0 text-[13px] font-bold leading-5 text-white">{stage.title}</h3>
                    </div>
                    <ul className="mt-3 grid gap-2.5">
                      {stage.items.map((item) => (
                        <li className="snapshot-check-row text-[13px] leading-5 text-white/72" key={item}>
                          <CheckCircle2 size={15} className="mt-[2px] shrink-0 text-growth" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {index < stages.length - 1 ? (
                    <div
                      className="pointer-events-none absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-amber/20 bg-[#20262b] p-1 text-amber/75 lg:block"
                      aria-hidden="true"
                    >
                      <ArrowRight size={18} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-lg border border-gold/30 bg-[#2a251f] p-4">
            <p className="text-xs font-bold uppercase text-amber">Result:</p>
            <p className="mt-2 text-lg font-bold leading-7 text-white">
              Clear next step: controlled resale, catalog growth, or no fit.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Brand-safe", "No login", "MAP-aware", "Listing review", "Pilot-first"].map((pill) => (
              <span className="rounded-md border border-growth/30 bg-growth/20 px-3 py-1 text-xs font-bold text-white/80" key={pill}>
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/10 to-transparent" aria-hidden="true" />
      <div className="site-container relative py-4">
        <header className="flex items-center justify-between gap-5">
          <a href="#" className="flex items-center gap-3" aria-label="Rykas Inc home">
            <span className="grid h-10 w-10 place-items-center rounded-md border border-white/15 bg-white/10 font-bold text-amber">R</span>
            <span>
              <strong className="block text-base leading-none">Rykas Inc</strong>
              <span className="mt-1 block text-xs text-white/60">Authorized resale and Amazon channel discipline</span>
            </span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-white/70 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
          <a className="hidden rounded-md border border-white/20 px-4 py-2 text-sm font-bold text-white hover:bg-white/10 md:inline-flex" href={siteConfig.reviewHref}>
            Free Channel Snapshot
          </a>
        </header>

        <div className="grid items-start gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-12 lg:py-14">
          <div>
            <p className="eyebrow text-amber">Authorized Amazon reseller partner for consumer brands</p>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.04] text-white sm:text-5xl lg:text-[54px] xl:text-[58px]">
              Grow on Amazon Without Pricing Chaos or Brand Risk
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
              Rykas Inc. helps select consumer brands and distributors grow through controlled authorized resale &mdash; protecting pricing
              discipline, improving FBA coverage, and identifying listing, catalog, and SKU opportunities before expansion.
            </p>
            <p className="mt-6 max-w-2xl text-sm font-bold leading-6 text-white/72">
              Built by active Amazon FBA operators using Keepa, Buy Box review, seller count checks, pricing stability checks, and controlled
              pilot orders.
            </p>
            <div className="mt-8">
              <CtaButtons />
            </div>
          </div>
          <HeroDashboard />
        </div>

        <div className="grid gap-4 border-t border-white/10 py-5 lg:grid-cols-3">
          {heroOutcomeCards.map((card, index) => {
            const Icon = [ShieldCheck, PackageCheck, Target][index] ?? CheckCircle2;
            return (
              <article className="rounded-lg border border-white/10 bg-white/[0.045] p-4 shadow-tight" key={card.title}>
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-amber/25 bg-amber/10 text-amber">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-6 text-white">{card.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/65">{card.copy}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BrandClarificationSection() {
  return (
    <section className="bg-mist py-6">
      <div className="site-container">
        <p className="rounded-lg border border-line bg-white px-5 py-4 text-sm font-bold leading-6 text-steel shadow-tight">
          Rykas is an authorized resale partner first. Marketplace growth support is available where it helps the brand improve listing
          quality, catalog structure, SKU expansion, visibility, and reorder performance.
        </p>
      </div>
    </section>
  );
}

export function IntakeFormSection() {
  return (
    <section className="section-band bg-white" id="channel-snapshot-form">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionIntro
            eyebrow="Request the snapshot"
            title="Request Your Free Amazon Channel Snapshot"
            copy="Share enough context for a public-data review. No Seller Central login required, and no account access needed."
          />
          <SnapshotRequestForm />
        </div>
      </div>
    </section>
  );
}

export function BrandSafeSection() {
  const icons = [ShieldCheck, PackageCheck, BarChart3, SearchCheck, Target, ClipboardCheck, CheckCircle2, BarChart3];

  return (
    <section className="section-band bg-mist" id="support">
      <div className="site-container">
        <SectionIntro
          eyebrow="Brand-direct value stack"
          title="What Rykas Can Support"
          copy="Rykas is positioned first as a brand-safe authorized resale partner, with marketplace growth support available where the brand wants it and access allows it."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {brandSafeCards.map((card, index) => {
            const Icon = icons[index] ?? CheckCircle2;
            return (
              <article className="info-card" key={card.title}>
                <Icon size={22} className="text-growth" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-ink">{card.title}</h3>
                <p className="mt-3 text-base leading-7 text-steel">{card.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RegainControlSection() {
  const icons = [ShieldCheck, PackageCheck, SearchCheck, ClipboardCheck];

  return (
    <section className="section-band bg-white">
      <div className="site-container">
        <SectionIntro
          eyebrow="Channel control"
          title="How Rykas Helps Brands Regain Control"
          copy="The detailed work happens below the first snapshot: pricing discipline, FBA coverage, seller visibility, and a measured pilot path."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {regainControlCards.map((card, index) => {
            const Icon = icons[index] ?? CheckCircle2;
            return (
              <article className="info-card" key={card.title}>
                <Icon size={22} className="text-growth" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-bold text-ink">{card.title}</h3>
                <p className="mt-3 text-base leading-7 text-steel">{card.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RiskAvoidanceSection() {
  return (
    <section className="section-band bg-white">
      <div className="site-container">
        <SectionIntro
          eyebrow="What to avoid"
          title="What Brands Usually Want to Avoid"
          copy="A controlled resale partner should reduce the problems that make Amazon feel risky for sales, operations, and leadership teams."
        />
        <div className="mt-10 overflow-hidden rounded-lg border border-line bg-white shadow-tight">
          <table className="w-full border-collapse text-left">
            <thead className="bg-ink text-white">
              <tr>
                <th scope="col" className="w-1/2 px-4 py-4 text-sm font-bold uppercase tracking-[0.08em] sm:px-6">
                  Risk
                </th>
                <th scope="col" className="w-1/2 px-4 py-4 text-sm font-bold uppercase tracking-[0.08em] sm:px-6">
                  Rykas Approach
                </th>
              </tr>
            </thead>
            <tbody>
              {riskAvoidanceRows.map((row) => (
                <tr className="border-t border-line align-top" key={row.risk}>
                  <td className="px-4 py-4 text-base font-bold leading-7 text-ink sm:px-6">{row.risk}</td>
                  <td className="px-4 py-4 text-base leading-7 text-steel sm:px-6">{row.approach}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function SnapshotSection() {
  return (
    <section className="section-band bg-white" id="snapshot">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionIntro
            eyebrow="Free front-end offer"
            title="What You Get in the Free Amazon Channel Snapshot"
            copy="A concise marketplace readout showing where pricing, seller crowding, FBA coverage gaps, listing and catalog gaps, and SKU opportunity issues may be limiting a controlled Amazon channel."
          />
          <div className="rounded-lg border border-line bg-mist p-5 shadow-tight sm:p-6">
            <ul className="grid gap-3">
              {snapshotChecklist.map((item) => (
                <li className="aligned-check-row rounded-md bg-white p-3 text-base font-bold text-ink" key={item}>
                  <Check size={18} className="mt-1 text-growth" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-md border border-growth/25 bg-growth/10 p-4 text-sm font-bold leading-6 text-ink">
              No Seller Central access required. We use public Amazon marketplace data and only review your catalog if you choose to
              share it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PartnershipSection() {
  return (
    <section className="section-band bg-mist" id="partner-model">
      <div className="site-container">
        <SectionIntro
          eyebrow="Support levels"
          title="Choose the Level of Support That Fits Your Brand"
          copy="Start with a public-data snapshot, approve a controlled resale relationship, or add marketplace growth support where listing, catalog, visibility, or reporting help makes sense."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {supportLevels.map((level, index) => (
            <article className="process-card" key={level.title}>
              <span className="grid h-11 w-11 place-items-center rounded-md bg-growth/10 text-sm font-bold text-growth">
                0{index + 1}
              </span>
              <h3 className="mt-5 text-2xl font-bold text-ink">{level.title}</h3>
              <p className="mt-4 text-base leading-7 text-steel">{level.copy}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.08em] text-growth">{level.includesLabel}</p>
              <ul className="mt-3 grid gap-2">
                {level.includes.map((item) => (
                  <li className="aligned-check-row text-sm font-bold leading-6 text-ink" key={item}>
                    <Check size={16} className="mt-1 text-growth" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnershipProcessSection() {
  return (
    <section className="section-band bg-white">
      <div className="site-container">
        <SectionIntro
          eyebrow="Process"
          title="How the Partnership Works"
          copy="The path is structured so both sides understand approval, documentation, SKU selection, FBA execution, reporting, and when expansion makes sense."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {partnershipProcessSteps.map((step, index) => (
            <article className="rounded-lg border border-line bg-mist p-5 shadow-tight" key={step}>
              <span className="text-sm font-bold text-growth">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-bold leading-7 text-ink">{step}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ComparisonSection() {
  return (
    <section className="section-band bg-coal text-white" id="why-rykas">
      <div className="site-container">
        <SectionIntro
          eyebrow="Different by design"
          title="Rykas vs. Typical Amazon Reseller"
          copy="Most reseller conversations start with price lists. Rykas starts with channel fit, brand risk, and whether a controlled resale pilot makes sense."
          tone="dark"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="rounded-lg border border-white/10 bg-white/5 p-6">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-white">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-risk/20 text-[#ffb6ad]">
                <AlertTriangle size={20} aria-hidden="true" />
              </span>
              Typical Reseller
            </h3>
            <ul className="mt-6 grid gap-3">
              {resellerComparison.typical.map((item) => (
                <li className="flex gap-3 text-base leading-7 text-white/70" key={item}>
                  <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-risk" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-lg border border-amber/25 bg-white/5 p-6">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-white">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-growth/20 text-[#8ed5b7]">
                <ShieldCheck size={20} aria-hidden="true" />
              </span>
              Rykas Inc.
            </h3>
            <ul className="mt-6 grid gap-3">
              {resellerComparison.rykas.map((item) => (
                <li className="flex gap-3 text-base leading-7 text-white/75" key={item}>
                  <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-growth" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function FitSection() {
  return (
    <section className="section-band bg-mist" id="fit">
      <div className="site-container">
        <SectionIntro
          eyebrow="Fit"
          title="A Good Fit for Rykas"
          copy="The right partnership has enough demand, enough margin, and enough resale clarity to protect both the brand and the channel."
          align="center"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="comparison-card border-growth/25">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-ink">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-growth/10 text-growth">
                <CheckCircle2 size={20} aria-hidden="true" />
              </span>
              Good Fit
            </h3>
            <ul className="mt-6 grid gap-3">
              {idealPartners.goodFit.map((item) => (
                <li className="comparison-row" key={item}>
                  <span className="h-2 w-2 rounded-full bg-growth" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="comparison-card border-risk/20">
            <h3 className="flex items-center gap-3 text-2xl font-bold text-ink">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-risk/10 text-risk">
                <XCircle size={20} aria-hidden="true" />
              </span>
              Not a Fit
            </h3>
            <ul className="mt-6 grid gap-3">
              {idealPartners.notFit.map((item) => (
                <li className="comparison-row" key={item}>
                  <span className="h-2 w-2 rounded-full bg-risk" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="section-band bg-ink text-white" id="channel-review">
      <div className="site-container text-center">
        <p className="eyebrow text-amber">Free Amazon Channel Snapshot</p>
        <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl">
          Want a Cleaner Amazon Channel?
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/70">
          Request a free Amazon Channel Snapshot and we&apos;ll identify whether Rykas is a fit as a brand-authorized Amazon resale partner.
        </p>
        <div className="mt-8 flex justify-center">
          <a className="btn-primary" href={siteConfig.reviewHref}>
            <SearchCheck size={18} aria-hidden="true" />
            {siteConfig.primaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink py-10 text-white">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-md border border-white/15 bg-white/10 font-bold text-amber">R</span>
              <div>
                <strong className="block">Rykas Inc</strong>
                <span className="text-sm text-white/60">Brand-direct Amazon resale and channel discipline</span>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-6 text-white/60">
              Independent marketplace services and brand-direct resale support. Amazon is a trademark of Amazon.com, Inc. or its
              affiliates. No Amazon endorsement or official Amazon partnership is implied.
            </p>
          </div>
          <nav className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Future service pages">
            {futureServiceLinks.map((link) => (
              <a className="text-sm text-white/70 hover:text-white" href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-sm text-white/50">
          Copyright {new Date().getFullYear()} Rykas Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
