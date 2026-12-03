
"use client";

import { toColor, tint } from "@/lib/colors";
import { useState } from "react";

interface TeamCardProps {
  name: string;
  role?: string;
  bio?: string;
  certifications: string[];
  initials: string;
  rgb: string;
  image?: string;
  imagePosition?: string;
  variant?: "featured" | "standard";
}

const certLabels: Record<string, string> = {
  CCP: "Cloud Practitioner",
  SAA: "Solutions Architect Associate",
  SAP: "Solutions Architect Professional",
  DVA: "Developer Associate",
  DOP: "DevOps Engineer Professional",
  MLS: "Machine Learning Specialty",
  ANS: "Advanced Networking Specialty",
  SCS: "Security Specialty",
};

export default function TeamCard({
  name,
  role,
  bio,
  certifications,
  initials,
  rgb,
  image,
  imagePosition = "center 30%",
  variant = "standard",
}: TeamCardProps) {
  const [hovered, setHovered] = useState(false);
  const featured = variant === "featured";

  return (
    <article
      className={`group relative flex h-full overflow-hidden rounded-2xl border transition-all duration-300 ${
        featured ? "flex-col sm:flex-row" : "flex-col"
      }`}
      style={{
        background: "var(--color-card)",
        borderColor: hovered
          ? tint(rgb, 0.5)
          : "var(--color-border)",
        boxShadow: hovered
          ? `0 16px 45px ${tint(rgb, 0.13)}`
          : "0 5px 24px rgba(0,0,0,0.08)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Portrait */}
      <div
        className={`relative shrink-0 overflow-hidden ${
          featured
            ? "h-64 w-full sm:h-auto sm:min-h-[340px] sm:w-[43%]"
            : "h-64 w-full"
        }`}
        style={{ background: tint(rgb, 0.12) }}
      >
        {image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{
              objectPosition: imagePosition,
            }}
          />
        ) : (
          <div
            className="flex h-full min-h-[220px] items-center justify-center text-6xl font-semibold"
            style={{
              background: `linear-gradient(145deg, ${tint(rgb, 0.24)}, ${tint(rgb, 0.04)})`,
              color: toColor(rgb),
            }}
          >
            {initials}
          </div>
        )}

        {/* Image overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:color-mix(in_srgb,var(--color-glass-deep)_70%,transparent)] via-transparent to-transparent" />

        {featured && (
          <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            Leadership
          </div>
        )}

        {/* Individual accent */}
        <div
          className="absolute bottom-5 left-5 h-1 w-12 rounded-full"
          style={{ background: tint(rgb, 0.95) }}
        />
      </div>

      {/* Details */}
      <div
        className={`flex min-w-0 flex-1 flex-col ${
          featured ? "p-6 sm:p-8 lg:p-9" : "p-5 sm:p-6"
        }`}
      >
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
            {featured ? "Meet the leadership" : "Committee member"}
          </p>

          <h3
            className={`font-semibold tracking-[-0.04em] text-primary ${
              featured ? "text-3xl md:text-4xl" : "text-xl"
            }`}
          >
            {name}
          </h3>

          {role && (
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.13em] text-accent">
              {role}
            </p>
          )}
        </div>

        {bio && (
          <p
            className={`mt-5 leading-[1.8] text-secondary ${
              featured ? "text-sm md:text-base" : "text-sm"
            }`}
          >
            {bio}
          </p>
        )}

        <div className="mt-auto pt-7">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            AWS certifications
          </p>

          <div className="flex flex-wrap gap-2">
            {certifications.map((cert) => (
              <span
                key={cert}
                title={certLabels[cert] ?? cert}
                className="rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-wide text-secondary transition-colors group-hover:border-white/[0.16]"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
