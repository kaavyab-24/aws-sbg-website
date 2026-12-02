export interface TeamMember {
  id: string;
  name: string;
  role?: string;
  bio?: string;
  certifications: string[];
  initials: string;
  rgb: string;
  image?: string;
}

export type TeamMemberOverride = Partial<
  Omit<TeamMember, "id" | "name">
>;

export interface TeamCommitteeMember {
  memberId: string;
  overrides?: TeamMemberOverride;
}

export interface Subcommittee {
  id: string;
  team: string;
  description: string;
  members: TeamCommitteeMember[];
}

export interface TeamData {
  members: TeamMember[];
  executiveCommittee: TeamCommitteeMember[];
  subcommittees: Subcommittee[];
}