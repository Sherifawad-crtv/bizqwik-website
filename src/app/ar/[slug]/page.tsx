import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/LandingPage";
import { landingPagesAr } from "@/content";
import { landingAlternates, pageSocial } from "@/lib/seo";

/** Arabic landing pages without their own route folder (the first two keep theirs). Unknown slugs are a 404. */
export const dynamicParams = false;
const rest = landingPagesAr.filter((l) => !["pilates-studio-software", "gym-management-software-egypt"].includes(l.slug));

export const generateStaticParams = () => rest.map((l) => ({ slug: l.slug }));

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return rest.find((l) => l.slug === slug);
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = await find(params);
  if (!page) return {};
  return { title: page.title, description: page.description, alternates: landingAlternates(page), ...pageSocial(page.title, page.description, page.path, "ar_EG") };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const page = await find(params);
  if (!page) notFound();
  return <LandingPage page={page} />;
}
