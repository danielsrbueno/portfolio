"use client";

import { projects, ProjectTag } from "@/data/projects"
import { Calendar, CircleEllipsis, FolderGit2 } from "lucide-react";
import Image from "next/image"
import { Button } from "../ui/button";
import Link from "next/link";
import LogoLoop from "../reactbits/LogoLoop/LogoLoop";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

export default function ProjectsSection() {
   useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const contents = gsap.utils.toArray<HTMLElement>('#horizontal-scroll #horizontal-content');

    gsap.to(contents, {
      xPercent: -100 * (contents.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: "#horizontal-scroll",
        end: () => `+=${window.innerWidth * contents.length * 0.9}`,
        scrub: 1,
        pin: true,
      },
    });
  }, []);
  
  return (
    <section>
      <h1 className="text-5xl font-black font-serif italic pl-32">Projetos</h1>
      <p className="pl-36 text-lg text-secondary-foreground/30 font-mono tracking-tighter font-bold mb-10">Where I showcase my skills</p>
      <div id="horizontal-scroll" className="relative flex shrink-0">
        {projects.map((project, index) => (
          <div
            key={index}
            id="horizontal-content"
            className="relative -left-9 inset-0 w-dvw h-dvh px-3 pt-24 pb-10 flex flex-row items-center gap-10 shadow-2xl shadow-black 2xl:-left-60"
            style={{backgroundColor: project.theme}}
          >
            <div className="w-1/2 h-full flex flex-col justify-evenly pt-10">
              <span className="w-full px-10 flex items-center gap-6">
                <Image
                  className="drop-shadow-xl drop-shadow-black/20"
                  src={project.icon}
                  alt={project.title}
                  width={92}
                  height={92}
                />
                <h1 className="text-5xl font-black font-mono">{project.title}</h1>
              </span>
              <div className="w-full h-full flex flex-col justify-center items-start px-10 gap-6">
                <p className="text-lg font-medium text-justify">{project.description}</p>
                <p className="flex gap-1 font-medium"><Calendar /> {project.date}</p>
              </div>
              <div className="w-full px-10 pb-10 flex items-center gap-4">
                <Link href={project.link} target="_blank" rel="noopener noreferrer">
                  <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2"><CircleEllipsis /> Visitar projeto</Button>
                </Link>
                <Link href={project.repository} target="_blank" rel="noopener noreferrer">
                  <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2"><FolderGit2 /> Ver repositório</Button>
                </Link>
                <Link href={`/projects/${project.slug}`}>
                  <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2"><CircleEllipsis /> Mais detalhes</Button>
                </Link>
              </div>
            </div>
            <div className="w-1/2 h-full flex flex-col justify-evenly pt-10 pr-3">
              <Image
                src={project.image}
                alt={project.title}
                width={800}
                height={600}
                className="object-cover w-full rounded-lg"
              />
              <div style={{ position: 'relative', overflow: 'hidden'}}>
                <LogoLoop
                  logos={project.tags
                    .filter((tag): tag is ProjectTag => Boolean(tag))
                    .map((tag) => ({
                      node: (
                        <Image
                          className="drop-shadow-sm drop-shadow-black/70"
                          src={tag.icon}
                          alt={tag.name}
                          width={24}
                          height={24}
                        />
                      ),
                      title: tag.name
                    }))
                  }
                  speed={40}
                  direction="left"
                  logoHeight={24}
                  gap={24}
                  hoverSpeed={5}
                  scaleOnHover
                  fadeOut
                  fadeOutColor={project.theme}
                  ariaLabel="Technology partners"
                />
              </div>
            </div>
          </div>
         ))}
      </div>
    </section>
  )
}