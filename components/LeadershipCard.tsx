// components/LeadershipCard.tsx
import { toColor, tint } from "@/lib/colors";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { TeamMember } from "@/types/team";

const isReal = (value?: string) =>
  !!value && value.trim().toUpperCase() !== "TBD";



type Size = "lg" | "md";

const sizes = {
  // President / VP
  lg: {
    card: "",
    photo: "w-32 sm:w-40",
    sizesAttr: "160px",
    body: "p-5 md:p-6",
    name: "text-xl md:text-2xl",
    bio: "mt-3 text-sm leading-6",
    cert: "px-2 py-0.5 text-[10px]",
  },
  // Other executives: same style, a step smaller
  md: {
    card: "min-h-[190px]",
    photo: "w-28 sm:w-32",
    sizesAttr: "128px",
    body: "p-5",
    name: "text-lg",
    bio: "mt-2.5 text-[13px] leading-5",
    cert: "px-1.5 py-0.5 text-[10px]",
  },
} as const;

export default function LeadershipCard({
  member,
  size = "lg",
}: {
  member: TeamMember;
  size?: Size;
}) {
  const s = sizes[size];
  const certs = (member.certifications ?? []).filter(isReal);
  const hasBio = isReal(member.bio);

  return (
    <div
      // Assumes member.rgb looks like "124, 58, 237". Adjust if yours differs.
      style={{ "--c": toColor(member.rgb) } as CSSProperties}
      className={`group flex overflow-hidden rounded-2xl border border-white/[0.12] bg-[color:var(--color-glass)] transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--c)] hover:shadow-[0_20px_50px_-16px_var(--c)] ${s.card}`}
    >
      {/* Photo */}
      <div
        className={`relative shrink-0 overflow-hidden ${s.photo}`}
      >
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes={s.sizesAttr}
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-2xl font-semibold text-primary"
            style={{ background: tint(member.rgb, 0.25) }}
          >
            {member.initials}
          </div>
        )}
      </div>

      {/* Details */}
      <div className={`min-w-0 flex-1 ${s.body}`}>
        <h3
          className={`font-bold tracking-[-0.03em] text-primary ${s.name}`}
        >
          {member.name}
        </h3>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          {member.role}
        </p>

        {hasBio && <p className={`text-secondary ${s.bio}`}>{member.bio}</p>}

        {certs.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {certs.map((cert) => (
              <span
                key={cert}
                className={`rounded border border-white/[0.14] font-medium text-secondary ${s.cert}`}
              >
                {cert}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
