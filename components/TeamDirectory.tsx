
"use client";

import { toColor, tint } from "@/lib/colors";
import { useMemo, useState } from "react";
import type { TeamData } from "@/types/team";

interface TeamDirectoryProps {
  data: TeamData;
}

export default function TeamDirectory({ data }: TeamDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState("Everyone");

  // Build one directory entry per person.
  const members = useMemo(() => {
    return data.members.map((member) => {
      const executiveReference = data.executiveCommittee.find(
        (reference) => reference.memberId === member.id
      );

      const executiveProfile = executiveReference
        ? { ...member, ...executiveReference.overrides }
        : member;

      const departments = data.subcommittees
        .filter((group) =>
          group.members.some(
            (reference) => reference.memberId === member.id
          )
        )
        .map((group) => group.team);

      return {
        ...member,
        displayRole: executiveProfile.role || member.role || "Club Member",
        displayInitials: executiveProfile.initials || member.initials,
        displayRgb: executiveProfile.rgb || member.rgb,
        departments,
        isExecutive: Boolean(executiveReference),
      };
    });
  }, [data]);

  const filters = [
    "Everyone",
    "Executive",
    ...data.subcommittees.map((group) => group.team),
  ];

  const filteredMembers = members.filter((member) => {
    if (activeFilter === "Everyone") return true;

    if (activeFilter === "Executive") return member.isExecutive;

    return member.departments.includes(activeFilter);
  });

  const memberCount = filteredMembers.length;

  return (
    <section
      id="team-directory"
      className="relative scroll-mt-24 border-t border-white/[0.08] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Directory heading */}
        <div className="mb-12">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Get to know us
          </p>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-4xl font-bold tracking-[-0.06em] text-primary sm:text-5xl md:text-6xl">
                Meet the people.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-secondary md:text-base">
                A community of students bringing different skills,
                perspectives and ideas together to build with AWS.
              </p>
            </div>

            <p className="font-mono text-xs tracking-wider text-muted">
              {memberCount.toString().padStart(2, "0")} PEOPLE
            </p>
          </div>
        </div>

        {/* Department filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const selected = activeFilter === filter;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={selected}
                className={`rounded-full border px-4 py-2.5 text-xs font-medium transition-all duration-200 ${
                  selected
                    ? "border-accent bg-accent text-[color:var(--color-on-accent)] shadow-[0_0_24px_color-mix(in_srgb,var(--color-accent-primary)_20%,transparent)]"
                    : "border-white/[0.12] bg-white/[0.02] text-secondary hover:border-white/[0.3] hover:text-primary"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Member cards */}
        {memberCount > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {filteredMembers.map((member, index) => {
              const isLast = index === memberCount - 1;

              // Centre a single card on the final row at each breakpoint.
              const mobileOrphan = isLast && memberCount % 2 === 1;
              const tabletOrphan = isLast && memberCount % 3 === 1;
              const desktopOrphan = isLast && memberCount % 4 === 1;

              const orphanClasses = `
                ${mobileOrphan ? "col-span-2 w-1/2 justify-self-center" : ""}
                md:col-span-1 md:w-full md:justify-self-stretch
                ${tabletOrphan ? "md:col-span-3 md:w-1/3 md:justify-self-center" : ""}
                xl:col-span-1 xl:w-full xl:justify-self-stretch
                ${desktopOrphan ? "xl:col-span-4 xl:w-1/4 xl:justify-self-center" : ""}
              `;

              return (
                <article
                  key={member.id}
                  className={`group relative min-w-0 overflow-hidden rounded-2xl border border-white/[0.09] bg-[color:var(--color-bg-secondary)] transition-all duration-300 hover:-translate-y-1 hover:border-[color:color-mix(in_srgb,var(--color-accent-secondary)_40%,transparent)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.25)] ${orphanClasses}`}
                >
                  {/* Portrait */}
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-[color:var(--color-surface)]">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center"
                        style={{
                          background: `radial-gradient(circle at 50% 35%, ${tint(member.displayRgb, 0.3)}, transparent 65%), var(--color-surface)`,
                        }}
                      >
                        <span
                          className="text-5xl font-bold tracking-tight"
                          style={{
                            color: toColor(member.displayRgb),
                          }}
                        >
                          {member.displayInitials}
                        </span>
                      </div>
                    )}

                    {/* Image overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80" />

                    {/* Executive marker */}
                    {member.isExecutive && (
                      <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-md">
                        Executive
                      </span>
                    )}
                  </div>

                  {/* Member details */}
                  <div className="p-3.5 sm:p-4">
                    <h3 className="truncate text-sm font-semibold text-primary sm:text-base">
                      {member.name}
                    </h3>

                    <p className="mt-1 min-h-8 text-xs leading-5 text-secondary">
                      {member.displayRole}
                    </p>

                    {/* Department labels */}
                    {member.departments.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {member.departments.map((department) => (
                          <span
                            key={department}
                            className="rounded-md border border-white/[0.09] bg-white/[0.035] px-2 py-1 text-[9px] leading-3 text-muted"
                          >
                            {department}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.09] bg-white/[0.02] px-6 py-16 text-center">
            <p className="text-sm text-secondary">
              No members found in this department yet.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
