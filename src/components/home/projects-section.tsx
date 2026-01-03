import AnimatedContent from "../reactbits/AnimatedContent"
import ProjectCards from "./project-cards"

export default function ProjectsSection() {
   
  
  return (
    <section>
      <AnimatedContent distance={200} delay={0.3}>
        <h1 className="pl-6 text-4xl font-black font-serif italic sm:text-5xl sm:pl-32">Projetos</h1>
        <p className="pl-8 text-lg text-secondary-foreground/30 font-mono tracking-tighter font-bold mb-6 sm:pl-36 sm:mb-10">Where I showcase my skills</p>
      </AnimatedContent>
      <AnimatedContent direction="horizontal" delay={1.2} duration={1.5} distance={400}>
        <ProjectCards />
      </AnimatedContent>
    </section>
  )
}