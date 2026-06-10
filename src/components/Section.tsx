import { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
};

export default function Section({
  children,
  className = "",
  narrow = false,
}: SectionProps) {
  return (
    <section className={`px-6 py-16 ${className}`}>
      <div
        className={`mx-auto ${narrow ? "max-w-3xl" : "max-w-5xl"}`}
      >
        {children}
      </div>
    </section>
  );
}
