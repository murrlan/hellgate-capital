import Hero from "@/components/Hero";
import Section from "@/components/Section";
import FeatureBlock from "@/components/FeatureBlock";
import { homeContent } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />

      <Section narrow>
        <h2 className="mb-6 text-2xl font-semibold text-crimson">Who We Are</h2>
        <p className="text-black/80">{homeContent.whoWeAre}</p>
      </Section>

      <Section className="border-t border-black/10">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {homeContent.features.map((feature) => (
            <FeatureBlock
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
