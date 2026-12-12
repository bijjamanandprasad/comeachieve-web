import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { programs } from "@/content/programs";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Enquire } from "@/components/Enquire";
import { ProgramView } from "@/components/program/ProgramView";
import { ProgramNav } from "@/components/program/ProgramNav";

export const dynamicParams = false;

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = programs.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} | ${site.name}`, description: p.summary };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();
  return (
    <>
      <Header sub={<ProgramNav schedule={!!program.detail.journey} />} />
      <main>
        <ProgramView program={program} />
        <Enquire program={program.title} />
      </main>
      <Footer />
    </>
  );
}
