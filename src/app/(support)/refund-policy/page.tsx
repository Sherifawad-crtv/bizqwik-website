import type { Metadata } from "next";
import { pageSocial } from "@/lib/seo";
import { ArticlePage } from "@/components/support/parts";
import { articleBySlug } from "@/content";

const a = articleBySlug("refund-policy");

export const metadata: Metadata = { title: `${a.title} | Bizqwik`, description: a.intro, alternates: { canonical: a.path }, ...pageSocial(`${a.title} | Bizqwik`, a.intro, a.path) };

export default function Page() {
  return <ArticlePage a={a} />;
}
