// app/connect/page.tsx
import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import ConnectIcon from "@/components/ConnectIcon";
import connectDataJson from "@/data/connect.json";
import type { ConnectData } from "@/types/connect";

export const metadata: Metadata = {
  title: "Connect | AWS Cloud Club UniMelb",
  description:
    "Find the AWS Cloud Club at the University of Melbourne on Discord, Instagram, YouTube and more.",
};

const data = connectDataJson as ConnectData;

// Links with an empty href stay hidden until you fill them in.
const links = data.links.filter((link) => link.href.trim() !== "");

const isExternal = (href: string) => /^https?:\/\//i.test(href);

export default function ConnectPage() {
  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="hero-team-bg grid-bg relative overflow-hidden pb-10 pt-28 md:pb-14 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-[color:color-mix(in_srgb,var(--color-accent-primary)_10%,transparent)] blur-[120px]" />
          <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[color:color-mix(in_srgb,var(--color-tone-blue)_7%,transparent)] blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[color:var(--color-bg-primary)] to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6">
          <AnimatedSection>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              {data.eyebrow}
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-[1.02] tracking-[-0.05em] text-primary sm:text-5xl md:text-6xl">
              {data.title}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-secondary md:text-base">
              {data.description}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* LINKS */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-6 md:pb-28">
        {links.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {links.map((link, index) => {
              const external = isExternal(link.href);

              return (
                <div
                  key={link.id}
                  className={`[&>*]:h-full [&>*>*]:h-full ${
                    link.featured ? "sm:col-span-2" : ""
                  }`}
                >
                  <AnimatedSection delay={Math.min(index * 0.06, 0.3)}>
                    <a
                      href={link.href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={`group flex items-center gap-5 rounded-2xl border bg-[color:var(--color-glass)] transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-[0_16px_40px_-16px_color-mix(in_srgb,var(--color-accent-primary)_60%,transparent)] ${
                        link.featured
                          ? "border-white/[0.16] p-7 md:p-8"
                          : "border-white/[0.10] p-6"
                      }`}
                    >
                      <span
                        className={`flex shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent ${
                          link.featured ? "h-16 w-16" : "h-14 w-14"
                        }`}
                      >
                        <ConnectIcon
                          platform={link.platform}
                          className={link.featured ? "h-8 w-8" : "h-7 w-7"}
                        />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span
                          className={`block font-semibold text-primary ${
                            link.featured ? "text-xl" : "text-lg"
                          }`}
                        >
                          {link.label}
                        </span>
                        {link.description && (
                          <span className="mt-1 block text-sm leading-6 text-secondary">
                            {link.description}
                          </span>
                        )}
                      </span>

                      <span
                        aria-hidden="true"
                        className="shrink-0 text-lg text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent"
                      >
                        →
                      </span>
                    </a>
                  </AnimatedSection>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="rounded-xl border border-white/[0.08] p-6 text-sm text-secondary">
            Our links are coming soon.
          </p>
        )}
      </section>
    </main>
  );
}
