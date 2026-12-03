// components/MemberRow.tsx
// Department member card: same photo style as the leadership cards
// (full-height photo on the left edge), at a smaller size.
import { toColor, tint } from "@/lib/colors";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { TeamMember } from "@/types/team";

const isReal = (value?: string) =>
  !!value && value.trim().toUpperCase() !== "TBD";



export default function MemberRow({ member }: { member: TeamMember }) {
  const certs = (member.certifications ?? []).filter(isReal);
  const hasBio = isReal(member.bio);

  return (
    <div
      // Assumes member.rgb looks like "124, 58, 237". Adjust if yours differs.
      style={{ "--c": toColor(member.rgb) } as CSSProperties}
      className="group flex min-h-[170px] overflow-hidden rounded-2xl border border-white/[0.10] bg-[color:var(--color-glass)] transition-all duration-300 hover:-translate-y-1 hover:border-[color:var(--c)] hover:shadow-[0_16px_40px_-16px_var(--c)]"
    >
      {/* Photo */}
      <div className="relative w-32 shrink-0 overflow-hidden sm:w-36">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="144px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center text-xl font-semibold text-primary"
            style={{ background: tint(member.rgb, 0.25) }}
          >
            {member.initials}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="min-w-0 flex-1 p-5">
        <p className="truncate text-base font-semibold text-primary">
          {member.name}
        </p>
        <p className="truncate text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
          {member.role}
        </p>

        {hasBio && (
          <p className="mt-2 text-[13px] leading-5 text-secondary">
            {member.bio}
          </p>
        )}

        {certs.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {certs.map((cert) => (
              <span
                key={cert}
                className="rounded border border-white/[0.12] px-1.5 py-0.5 text-[10px] text-secondary"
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
