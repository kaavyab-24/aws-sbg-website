
import AnimatedSection from "@/components/AnimatedSection";
import TeamCard from "@/components/TeamCard";
import teamDataJson from "@/data/team.json";
import type {
  TeamData,
  TeamCommitteeMember,
  TeamMember,
} from "@/types/team";

const teamData = teamDataJson as TeamData;

// =====================================================
// TEAM DATA RESOLUTION
// =====================================================

// Create a lookup of all existing member profiles.
const memberById = new Map(
  teamData.members.map((member) => [member.id, member])
);

// Remove committee references whose profiles no longer exist.
const activeExecutiveCommittee =
  teamData.executiveCommittee.filter((reference) =>
    memberById.has(reference.memberId)
  );

// Remove deleted profiles from every department.
const activeSubcommittees = teamData.subcommittees.map((group) => ({
  ...group,
  members: group.members.filter((reference) =>
    memberById.has(reference.memberId)
  ),
}));

// Resolve a committee reference into its full member profile.
function resolveMember(
  reference: TeamCommitteeMember
): TeamMember {
  const member = memberById.get(reference.memberId);

  if (!member) {
    throw new Error(
      `Unexpected missing member: "${reference.memberId}"`
    );
  }

  return {
    ...member,
    ...reference.overrides,
  };
}

// Featured leadership and remaining executives.
const leadership = activeExecutiveCommittee.slice(0, 2);
const remainingExecutives = activeExecutiveCommittee.slice(2);

// Join section benefits.
const joinBenefits = [
  "Open to all UniMelb students",
  "No prior experience required",
  "Committee training provided",
  "Direct industry exposure",
];

export default function TeamPage() {
  return (
    <main className="overflow-hidden">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="hero-team-bg grid-bg relative overflow-hidden pb-24 pt-40 md:pb-32 md:pt-48">
        <div className="bottom-fade pointer-events-none absolute inset-x-0 bottom-0 h-40" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-12">

          {/* Editorial heading */}
          <div className="relative z-10 lg:col-span-8">
            <AnimatedSection>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-9 bg-accent" />
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  AWS Cloud Club / The people
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <h1 className="max-w-5xl text-6xl font-bold leading-[0.98] tracking-[-0.065em] text-primary sm:text-7xl md:text-8xl">
                People make
                <br />
                <span className="text-muted">possibilities.</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.16}>
              <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-center">
                <p className="max-w-lg text-base leading-[1.85] text-secondary md:text-lg">
                  Meet the students behind Melbourne&apos;s AWS learning
                  community. Different skills, shared curiosity, and one
                  ambition to build something meaningful.
                </p>

                <a
                  href="#executive"
                  className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-white/[0.14] px-5 py-3 text-xs font-semibold text-primary transition-all hover:border-accent hover:bg-white/[0.04]"
                >
                  Meet the team
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Statistics composition */}
          <div className="relative lg:col-span-4">
            <AnimatedSection direction="right" delay={0.2}>
              <div className="relative mx-auto max-w-sm lg:ml-auto">

                <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-purple-400/[0.12]" />
                <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full border border-purple-400/[0.10]" />

                <div className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-[#171027]/75 p-7 shadow-[0_25px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl md:p-9">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                    One community
                  </p>

                  <div className="my-8">
                    <p className="text-7xl font-bold tracking-[-0.07em] text-primary">
                      {teamData.members.length}
                    </p>
                    <p className="mt-2 text-sm text-secondary">
                      People bringing the club to life
                    </p>
                  </div>

                  <div className="h-px bg-white/[0.1]" />

                  <div className="grid grid-cols-2 gap-6 pt-6">
                    <div>
                      <p className="text-3xl font-semibold text-primary">
                        {activeExecutiveCommittee.length}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted">
                        Executives
                      </p>
                    </div>

                    <div>
                      <p className="text-3xl font-semibold text-primary">
                        {activeSubcommittees.length}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-muted">
                        Departments
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-[10px] uppercase tracking-[0.15em] text-muted">
                      University of Melbourne
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>


      {/* =====================================================
          EXECUTIVE COMMITTEE
      ===================================================== */}
      <section
        id="executive"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-6 py-24 md:py-32"
      >
        <AnimatedSection>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                01 / The leadership
              </p>

              <h2 className="text-4xl font-bold tracking-[-0.055em] text-primary md:text-6xl">
                Executive committee
              </h2>
            </div>

            <p className="max-w-md text-sm leading-[1.85] text-secondary md:text-base">
              The people shaping the club&apos;s direction, leading its
              initiatives and creating opportunities for the community.
            </p>
          </div>
        </AnimatedSection>

        {/* Featured President and Vice President */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {leadership.map((reference, index) => {
            const member = resolveMember(reference);

            return (
              <AnimatedSection
                key={member.id}
                delay={index * 0.1}
              >
                <TeamCard
                  name={member.name}
                  role={member.role}
                  bio={member.bio}
                  certifications={member.certifications}
                  initials={member.initials}
                  rgb={member.rgb}
                  image={member.image}
                  variant="featured"
                />
              </AnimatedSection>
            );
          })}
        </div>

        {/* Remaining executives */}
        {remainingExecutives.length > 0 && (
          <div className="mt-20">
            <AnimatedSection>
              <div className="mb-9 flex items-center gap-5">
                <p className="text-xs font-semibold uppercase tracking-[0.17em] text-muted">
                  The wider committee
                </p>
                <div className="h-px flex-1 bg-white/[0.09]" />
                <p className="font-mono text-xs text-muted">
                  {String(remainingExecutives.length).padStart(2, "0")} MEMBERS
                </p>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {remainingExecutives.map((reference, index) => {
                const member = resolveMember(reference);

                return (
                  <AnimatedSection
                    key={member.id}
                    delay={Math.min(index * 0.06, 0.3)}
                  >
                    <TeamCard
                      name={member.name}
                      role={member.role}
                      bio={member.bio}
                      certifications={member.certifications}
                      initials={member.initials}
                      rgb={member.rgb}
                      image={member.image}
                      variant="standard"
                    />
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        )}
      </section>


      {/* =====================================================
          SUBCOMMITTEES
      ===================================================== */}
      <section className="border-t border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">

          <AnimatedSection>
            <div className="mb-20 max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                02 / The people behind the work
              </p>

              <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.055em] text-primary md:text-6xl">
                Different teams.
                <br />
                <span className="text-muted">One shared direction.</span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-[1.85] text-secondary">
                Every event, project and initiative takes a team. Meet the
                people working across the different parts of our club.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-24">
            {activeSubcommittees.map((group, groupIndex) => (
              <section
                key={group.id}
                className="relative"
              >
                <AnimatedSection>
                  <div className="mb-10 grid grid-cols-1 gap-5 border-b border-white/[0.09] pb-7 md:grid-cols-12 md:items-end">
                    <div className="md:col-span-7">
                      <p className="mb-3 font-mono text-xs text-accent">
                        DEPARTMENT / {String(groupIndex + 1).padStart(2, "0")}
                      </p>

                      <h3 className="text-4xl font-bold tracking-[-0.05em] text-primary md:text-5xl">
                        {group.team}
                      </h3>
                    </div>

                    <div className="flex items-end justify-between gap-5 md:col-span-5">
                      <p className="max-w-sm text-sm leading-[1.8] text-secondary">
                        {group.description}
                      </p>

                      <span className="shrink-0 font-mono text-xs text-muted">
                        {String(group.members.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </AnimatedSection>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {group.members.map((reference, index) => {
                    const member = resolveMember(reference);

                    return (
                      <AnimatedSection
                        key={`${group.id}-${member.id}`}
                        delay={Math.min(index * 0.06, 0.3)}
                      >
                        <TeamCard
                          name={member.name}
                          role={member.role}
                          bio={member.bio}
                          certifications={member.certifications}
                          initials={member.initials}
                          rgb={member.rgb}
                          image={member.image}
                          variant="standard"
                        />
                      </AnimatedSection>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>


      {/* =====================================================
          JOIN THE TEAM
      ===================================================== */}
      <section className="relative overflow-hidden border-t border-white/[0.08] py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_50%,rgba(124,58,237,0.16),transparent_55%)]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.12] bg-[#171027] px-7 py-12 md:px-14 md:py-16 lg:px-20">

              <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-purple-300/[0.08]" />
              <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-purple-300/[0.08]" />

              <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Your next chapter starts here
                  </p>

                  <h2 className="max-w-2xl text-5xl font-bold leading-[1.03] tracking-[-0.06em] text-primary md:text-7xl">
                    Make an impact.
                    <br />
                    <span className="text-muted">Build with us.</span>
                  </h2>

                  <p className="mt-7 max-w-lg text-base leading-[1.85] text-secondary">
                    Committee applications open at the start of each semester.
                    Bring your ideas, develop your skills and help shape the
                    future of the club.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                    What you can expect
                  </p>

                  <div className="space-y-5">
                    {joinBenefits.map((point, index) => (
                      <div
                        key={point}
                        className="flex items-center gap-4 border-b border-white/[0.08] pb-4"
                      >
                        <span className="font-mono text-xs text-accent">
                          0{index + 1}
                        </span>

                        <span className="text-sm text-secondary">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
