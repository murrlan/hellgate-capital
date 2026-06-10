import type { Metadata } from "next";
import Section from "@/components/Section";
import { aboutContent, mission } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <Section narrow className="pt-20">
        <h1 className="mb-12 text-4xl font-semibold text-crimson">About</h1>

        <div className="flex flex-col gap-10">
          <div>
            <h2 className="mb-4 text-xl font-semibold text-crimson">
              Our Mission
            </h2>
            <p className="text-black/80">{mission}</p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold text-crimson">
              Our History
            </h2>
            <p className="text-black/80">{aboutContent.history}</p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold text-crimson">
              Governance
            </h2>
            <p className="text-black/80">{aboutContent.governance}</p>
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold text-crimson">
              Legal Status
            </h2>
            <p className="text-black/80">{aboutContent.legalStatus}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
