import AnimatedSection from "@/components/AnimatedSection";
import LeadershipCard from "@/components/LeadershipCard";
import MemberRow from "@/components/MemberRow";
import teamDataJson from "@/content/team-members.json";
import { club } from "@/content/club";
import { hero, executiveSection, departmentsSection, joinBanner } from "@/content/team";
import type {
  TeamData,
  TeamCommitteeMember,
  TeamMember,
} from "@/types/team";

// The text on this page lives in content/team.ts,
// and the people in content/team-members.json.
const teamData = teamDataJson as TeamData;

// =====================================================
// TEAM DATA RESOLUTION
// =====================================================

const memberById = new Map(
  teamData.members.map((member) => [member.id, member])
);

// Resolve references into full members once, up front.
function resolveReferences(refs: TeamCommitteeMember[]): TeamMember[] {
  return refs.flatMap((ref) => {
    const member = memberById.get(ref.memberId);

    if (!member) {
      console.warn(`[team] Missing member profile: "${ref.memberId}"`);
      return [];
    }

    return [{ ...member, ...ref.overrides }];
  });
}

const executives = resolveReferences(teamData.executiveCommittee);

// First two executive positions are featured.
const leadership = executives.slice(0, 2);
const remainingExecutives = executives.slice(2);

// Don't list executives a second time inside departments.
const executiveIds = new Set(executives.map((member) => member.id));

const subcommittees = teamData.subcommittees.map((group) => ({
  ...group,
  members: resolveReferences(group.members).filter(
    (member) => !executiveIds.has(member.id)
  ),
}));

const stagger = (index: number) => Math.min(index * 0.06, 0.3);

export default function TeamPage() {
  return (
    <div className="overflow-hidden">
      {/* =====================================================
          HERO (compact)
      ===================================================== */}
      <section className="hero-team-bg grid-bg relative overflow-hidden pb-10 pt-28 md:pb-14 md:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-[color:color-mix(in_srgb,var(--color-accent-primary)_10%,transparent)] blur-[120px]" />
          <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-[color:color-mix(in_srgb,var(--color-tone-blue)_7%,transparent)] blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[color:var(--color-bg-primary)] to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6">
          <AnimatedSection>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              {hero.label}
            </p>

            <h1 className="max-w-3xl text-4xl font-bold leading-[1.02] tracking-[-0.05em] text-primary sm:text-5xl md:text-6xl">
              {hero.heading}{" "}
              <span className="text-muted">{hero.headingFaded}</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-secondary md:text-base">
              {hero.intro}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* =====================================================
          EXECUTIVE COMMITTEE
      ===================================================== */}
      <section
        id="executive"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 md:py-16"
      >
        <AnimatedSection>
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-accent">{executiveSection.label}</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">
                {executiveSection.heading}
              </h2>
            </div>
            <p className="text-sm leading-6 text-secondary md:whitespace-nowrap md:text-right">
              {executiveSection.description}
            </p>
          </div>
        </AnimatedSection>

        {/* President and Vice President */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {leadership.map((member, index) => (
            <AnimatedSection key={member.id} delay={index * 0.1}>
              <LeadershipCard member={member} />
            </AnimatedSection>
          ))}
        </div>

        {/* Remaining executives */}
        {remainingExecutives.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {remainingExecutives.map((member, index) => (
              <div key={member.id} className="[&>*]:h-full [&>*>*]:h-full">
                <AnimatedSection delay={stagger(index)}>
                  <MemberRow member={member}/>
                </AnimatedSection>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* =====================================================
          DEPARTMENTS
      ===================================================== */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <AnimatedSection>
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-accent">{departmentsSection.label}</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">
                {departmentsSection.heading}
              </h2>
            </div>
          </AnimatedSection>

          <div className="divide-y divide-white/[0.08]">
            {subcommittees.map((group) => (
              <AnimatedSection key={group.id}>
                <div
                  id={group.id}
                  className="grid scroll-mt-24 gap-5 py-7 lg:grid-cols-12 lg:gap-10"
                >
                  <div className="lg:col-span-4">
                    <h3 className="text-lg font-semibold text-primary">
                      {group.team}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-secondary">
                      {group.description}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
                    {group.members.length > 0 ? (
                      group.members.map((member) => (
                        <MemberRow
                          key={`${group.id}-${member.id}`}
                          member={member}
                        />
                      ))
                    ) : (
                      <p className="text-sm text-muted">
                        {departmentsSection.emptyDepartment}
                      </p>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          JOIN (slim banner)
      ===================================================== */}
      <section className="border-t border-white/[0.08] py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <div className="flex flex-col gap-8 rounded-3xl border border-white/[0.12] bg-[color:var(--color-glass)] px-7 py-8 md:flex-row md:items-center md:justify-between md:px-10">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-accent">{joinBanner.label}</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-primary">
                  {joinBanner.heading}
                </h2>
                <p className="mt-3 text-sm leading-6 text-secondary">
                  {joinBanner.text}
                </p>

                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {joinBanner.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2 text-xs text-secondary"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-accent"
                      />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={club.links.join}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-[color:var(--color-on-accent)] transition-opacity hover:opacity-90"
              >
                {joinBanner.button}
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
