import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { landingPagesAr } from "@/content";
import { landingAlternates, pageSocial } from "@/lib/seo";

const page = landingPagesAr.find((l) => l.slug === "gym-management-software-egypt")!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: landingAlternates(page),
  ...pageSocial(page.title, page.description, page.path, "ar_EG"),
};

export default function Page() {
  return <LandingPage page={page} />;
}
