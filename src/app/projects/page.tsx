"use client"

import AnimatedContent from "@/components/reactbits/AnimatedContent";
import Footer from "@/components/shared/footer";
import InviteCard from "@/components/shared/invite-card";
import ProjectCard from "@/components/shared/project-card";
import { IProject, projects } from "@/data/projects";
import { LightRays } from "@/components/magicui/light-rays"
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projetos"
}

export default function ProjectsPage() { 
  return (
    <>
      <section className="min-h-dvh pt-24 max-xl:px-2 2xl:px-20 mx-auto overflow-hidden relative">
        <LightRays speed={5} />
        <AnimatedContent className="w-full flex flex-col items-center justify-center mb-10 h-[40dvh]">
          <h2 className="text-4xl font-black font-serif italic max-sm:px-4 sm:text-5xl sm:mt-0">Meus Projetos</h2>
          <p className="text-base text-secondary-foreground/30 font-mono tracking-tighter font-bold sm:text-lg">Where I showcase my skills</p>
        </AnimatedContent>
        <div className="w-full h-full grid grid-cols-1 gap-3 md:grid-cols-2">
          {projects.map((project, index) => (
            <AnimatedContent 
              key={index}
              delay={0.2 + index * 0.1}
              duration={0.8}
            >
              <div className={`flex flex-col ${index%2 != 0 ? "md:mt-[5%]" : "md:-mt-[10%]"}`} >
                <p className="text-secondary-foreground/60 font-mono">{project.date}</p>
                <p className="text-secondary-foreground/90 font-mono">{project.filters.join(" | ")}</p>
                <h1 className="mb-3 font-mono text-2xl font-bold">{project.title}</h1>
                <ProjectCard project={project as IProject} />
              </div>
            </AnimatedContent>
          ))}
        </div>
        <InviteCard className="mt-10"/>
      </section>
      <Footer />
    </>
  );
}