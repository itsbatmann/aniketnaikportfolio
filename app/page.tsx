import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WorkIndex from "@/components/WorkIndex";
import Interlude from "@/components/Interlude";
import InlineSvg from "@/components/InlineSvg";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import { homeGraph } from "@/lib/schema";

// The home page declares its own canonical rather than inheriting one from the
// layout; see the note on `metadata` in app/layout.tsx.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={homeGraph} />
      <Hero />
      <About />
      <WorkIndex />
      <Interlude
        art={
          <InlineSvg file="interlude/mandala.svg" className="interlude-mandala" />
        }
      />
      <Contact />
    </main>
  );
}
