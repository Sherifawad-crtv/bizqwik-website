import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/LandingPage";
import { landingBySlug } from "@/content";
import { landingAlternates, pageSocial } from "@/lib/seo";

const page = landingBySlug("pilates-studio-software");

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: landingAlternates(page),
  ...pageSocial(page.title, page.description, page.path),
};

export default function Page() {
  return <LandingPage page={page} />;
}
