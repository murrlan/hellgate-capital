import Image from "next/image";
import { mission } from "@/lib/content";

export default function Hero() {
  return (
    <section className="px-6 py-20 text-center">
      <div className="mx-auto max-w-3xl">
        <Image
          src="/logo.png"
          alt="Hellgate Capital"
          width={452}
          height={580}
          priority
          className="mx-auto mb-10 h-auto w-56 md:w-72"
        />
        <h1 className="text-2xl font-semibold leading-snug text-crimson md:text-3xl">
          {mission}
        </h1>
      </div>
    </section>
  );
}
