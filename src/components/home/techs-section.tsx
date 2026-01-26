import { TechCardGrid } from "./tech-grid";
import AnimatedContent from "../reactbits/AnimatedContent";

export default function TechsSection() {
  return (
    <section className="flex flex-col items-start justify-center min-h-dvh max-w-6xl max-xl:px-2 2xl:max-w-7xl mx-auto  overflow-x-hidden">
      <AnimatedContent>
        <h2 className="text-4xl font-black font-serif italic mt-9 max-sm:px-4 sm:text-5xl sm:mt-0 md:pl-32">Tecnologias</h2>
        <p className="pl-24 text-base text-secondary-foreground/30 font-mono tracking-tighter font-bold sm:text-lg sm:pl-36">My hard skills</p>
      </AnimatedContent>
      <div className="flex flex-wrap items-center justify-center gap-6 max-w-7xl">
        <TechCardGrid />
      </div>
    </section>
  );
}