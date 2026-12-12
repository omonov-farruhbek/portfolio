import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { PointerSpotlight } from "@/components/ui/PointerSpotlight";
import { RevealObserver } from "@/components/ui/RevealObserver";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </div>
      {/*
        Rendered in the page segment, not the layout: their effects then run only after the
        sections they touch have hydrated, so they never edit server HTML React has yet to claim.
      */}
      <RevealObserver />
      <PointerSpotlight />
    </>
  );
}
