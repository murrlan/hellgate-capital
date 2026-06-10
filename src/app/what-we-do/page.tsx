import type { Metadata } from "next";
import Section from "@/components/Section";
import { whatWeDoContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "What We Do",
};

export default function WhatWeDoPage() {
  return (
    <Section narrow className="pt-20">
      <h1 className="mb-12 text-4xl font-semibold text-crimson">What We Do</h1>

      <div className="flex flex-col gap-12">
        {whatWeDoContent.map((item) => (
          <div key={item.title}>
            <h2 className="mb-4 text-xl font-semibold text-crimson">
              {item.title}
            </h2>
            <p className="text-black/80">{item.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
