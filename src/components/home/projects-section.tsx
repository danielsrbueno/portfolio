import Link from "next/link"
import AnimatedContent from "../reactbits/AnimatedContent"
import { Button } from "../ui/button"
import { ProjectsView } from "./project-cards"
import { CircleEllipsis } from "lucide-react"

export default function ProjectsSection() { 
  return (
    <section className="max-w-dvw w-full">
      <AnimatedContent>
        <h1 className="pl-6 text-4xl font-black font-serif italic sm:text-5xl sm:pl-32">Projetos</h1>
        <p className="pl-8 text-lg text-secondary-foreground/30 font-mono tracking-tighter font-bold mb-6 sm:pl-36 sm:mb-10">Where I showcase my skills</p>
      </AnimatedContent>
      <AnimatedContent>
        <ProjectsView />
      </AnimatedContent>
      <div className="w-full flex justify-center">
        <Link href={"/projects"}>
          <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2 mt-10"><CircleEllipsis /> Mais projetos</Button>
        </Link>
      </div>
    </section>
  )
}