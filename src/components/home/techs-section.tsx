import { TechCardGrid } from "./tech-grid";

export default function TechsSection() {
  return (
    <section className="flex flex-col items-start justify-center pt-16">
      <h2 className="text-4xl font-black font-serif italic pl-32">Tecnologias</h2>
      <p className="pl-36 text-lg text-secondary-foreground/30 font-mono tracking-tighter font-bold">Onde tudo começa</p>
      <div className="flex flex-wrap items-center justify-center gap-6 max-w-7xl">
        <TechCardGrid />
      </div>
    </section>
  );
}