import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { engagementTiers } from "../../components/services";

export function generateStaticParams() {
  return engagementTiers.map((tier) => ({
    slug: tier.slug,
  }));
}

export default async function Engagement({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tier = engagementTiers.find((item) => item.slug === slug);

  if (!tier) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-bg-primary text-text-primary font-sans py-16 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <Link
            href="/#ways-to-work"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-2 bg-bg-surface border border-border-subtle px-3 py-1.5 rounded-full shadow-2xs">
            {engagementTiers.map((item, index) => {
              const isCurrent = item.slug === tier.slug;
              return (
                <React.Fragment key={item.slug}>
                  <Link
                    href={`/work/${item.slug}`}
                    className={`text-xs font-mono px-3 py-1 rounded-full transition-colors ${
                      isCurrent
                        ? "bg-accent text-accent-foreground font-semibold"
                        : "text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {item.tabLabel}
                  </Link>
                  {index < engagementTiers.length - 1 && (
                    <span className="text-xs text-text-secondary">→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <div className="bg-bg-surface rounded-[28px] border border-border-subtle shadow-[0_8px_30px_rgba(0,0,0,0.03)] p-8 sm:p-12">
          <span className="inline-block font-mono text-xs font-semibold bg-surface-subtle text-text-primary px-3.5 py-1.5 rounded-full mb-4">
            {tier.number} • {tier.timeline}
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary mb-3">
            {tier.title}
          </h1>

          <p className="text-base sm:text-lg font-medium text-text-secondary mb-6">
            {tier.audience}
          </p>

          <p className="text-[15px] sm:text-base text-text-secondary leading-[1.75] mb-8">
            {tier.description}
          </p>

          <div className="bg-bg-primary rounded-2xl p-6 border border-border-subtle mb-10">
            <h2 className="text-sm font-bold uppercase tracking-wider text-text-primary mb-4">
              What You Get
            </h2>
            <ul className="space-y-3">
              {tier.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-center gap-3 text-sm sm:text-[15px] text-text-primary"
                >
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>

          <form className="space-y-4">
            <h3 className="text-lg font-bold text-text-primary">
              {tier.ctaLabel}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
              />
            </div>
            <textarea
              rows={4}
              required
              placeholder={`Tell me a bit about your project for ${tier.title}...`}
              className="w-full bg-bg-primary border border-border-subtle rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-accent-foreground text-sm font-semibold px-7 py-3.5 rounded-full transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>{tier.ctaLabel}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
