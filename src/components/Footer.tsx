import Image from "next/image";
import Link from "next/link";
import { org } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-12 text-center">
        <Image
          src="/logo.png"
          alt="Hellgate Capital"
          width={120}
          height={60}
          className="mb-6 h-auto w-24"
        />
        <p className="mb-2 text-sm text-black/80">
          {org.name} | EIN {org.ein} | Montana Nonprofit Corporation
        </p>
        <p className="mb-2 text-sm text-black/80">{org.address}</p>
        <Link
          href={`mailto:${org.email}`}
          className="mb-4 text-sm text-crimson hover:underline"
        >
          {org.email}
        </Link>
        <p className="text-xs text-black/60">
          &copy; {new Date().getFullYear()} {org.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
