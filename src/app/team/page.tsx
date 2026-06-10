import type { Metadata } from "next";
import Section from "@/components/Section";
import TeamCard from "@/components/TeamCard";
import { teamMembers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Team",
};

export default function TeamPage() {
  return (
    <Section className="pt-20">
      <h1 className="mb-4 text-4xl font-semibold text-crimson">Team</h1>
      <p className="mb-12 max-w-3xl text-black/80">
        Hellgate Capital is led by a student Board of Directors under the
        supervision of a Faculty Advisor.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <TeamCard
            key={member.title}
            name={member.name}
            title={member.title}
          />
        ))}
      </div>
    </Section>
  );
}
