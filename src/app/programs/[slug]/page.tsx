import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { openPrograms } from "@/content/programs";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Enquire } from "@/components/Enquire";
import { ProgramView } from "@/components/program/ProgramView";
import { ProgramNav } from "@/components/program/ProgramNav";

export const dynamicParams = false;

export function generateStaticParams() {
  return openPrograms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = openPrograms.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} | ${site.name}`, description: p.summary };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = openPrograms.find((p) => p.slug === slug);
  if (!program?.detail) notFound();
  return (
    <>
      <Header sub={<ProgramNav />} />
      <main>
        <ProgramView program={program} />
        <Enquire />
      </main>
      <Footer />
    </>
  );
}
