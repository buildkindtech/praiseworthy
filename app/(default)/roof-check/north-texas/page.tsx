import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import InspectionPreview from "@/components/inspection/InspectionPreview";

export const metadata: Metadata = {
  title: "Roof Check After Storms in North Texas | Praise Worthy",
  description:
    "Request a free roof inspection in Denton and Collin County. We take photos and show you what we find.",
  // Campaign page for paid traffic; kept out of search and the sitemap.
  robots: { index: false, follow: true },
};

export default function NorthTexasRoofCheckPage() {
  return (
    <main className="min-h-screen bg-brand-surface px-4 py-10 text-brand-text">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-start">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
            Praise Worthy Roofing
          </p>
          <h1 className="font-heading text-4xl font-bold text-brand-navy">
            Free Roof Inspection After North Texas Storms
          </h1>
          <p className="text-lg leading-8">
            Serving Denton and Collin County. We take photos of your roof and show you what we
            find. Not every roof has damage.
          </p>
          <a
            href="tel:+16822500078"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-navy px-6 py-3 text-lg font-bold text-white"
          >
            <Phone aria-hidden="true" className="h-5 w-5" />
            Call 682-250-0078
          </a>
          <ul className="list-disc space-y-2 pl-5 leading-7">
            <li>Water coming inside? Call us and stay clear of sagging ceilings and wet wiring.</li>
            <li>Please do not climb onto your roof, especially while it is wet.</li>
            <li>No obligation. We confirm your onsite visit time by phone.</li>
          </ul>
          <p className="text-sm">
            <Link className="underline" href="/">Praise Worthy Roofing home</Link>
            {" · "}
            <Link className="underline" href="/privacy-policy">Privacy Policy</Link>
          </p>
        </div>
        <InspectionPreview locale="en" instanceId="north-texas" />
      </div>
    </main>
  );
}
