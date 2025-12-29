"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { projects, ProjectTag } from "@/data/projects"
import { Calendar, CircleEllipsis, Github, SquareArrowOutUpRight } from "lucide-react";
import Image from "next/image"
import { Button } from "../ui/button";
import Link from "next/link";
import LogoLoop from "../reactbits/LogoLoop/LogoLoop";

export default function ProjectCards () {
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
    <div id="horizontal-scroll" className="relative flex shrink-0">
      {projects.map((project, index) => (
        <div
          key={index}
          id="horizontal-content"
          className="relative inset-0 w-dvw min-h-dvh px-2 py-6 flex flex-col sm:flex-row items-center shadow-2xl shadow-black sm:pb-10 sm:gap-10 sm:pt-24 sm:px-3"
          style={{backgroundColor: project.theme}}
        >
          <div className="w-full h-full flex flex-col gap-8 sm:gap-0 sm:justify-evenly sm:pt-10 sm:w-1/2">
            <span className="w-fit flex items-center gap-3 mx-auto sm:gap-6 sm:w-full sm:px-10 sm:mx-0">
              <Image
                className="w-20 h-20 drop-shadow-xl drop-shadow-black/20 sm:w-24 sm:h-24"
                src={project.icon}
                alt={project.title + " icon"}
                width={92}
                height={92}
              />
              <h1 className="font-black font-mono text-4xl sm:text-5xl">{project.title}</h1>
            </span>
            <div className="w-full h-full flex flex-col justify-center items-start px-4 sm:px-10 gap-6">
              <p className="text-lg font-medium text-justify">{project.description}</p>
              <p className="flex gap-1 font-medium"><Calendar /> {project.date}</p>
            </div>
            <div className="w-full px-4 flex items-center gap-2 flex-wrap sm:gap-4 sm:mt-0 sm:pb-10 sm:px-10 sm:flex-nowrap max-sm:justify-center">
              <Link href={project.link} target="_blank" rel="noopener noreferrer">
                <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2"><SquareArrowOutUpRight /> Visitar projeto</Button>
              </Link>
              <Link href={project.repository} target="_blank" rel="noopener noreferrer">
                <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2"><Github /> Ver repositório</Button>
              </Link>
              <Link href={`/projects/${project.slug}`}>
                <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2"><CircleEllipsis /> Mais detalhes</Button>
              </Link>
            </div>
          </div>
          <div className="w-full h-full flex flex-col justify-evenly pt-5 sm:pt-10 sm:pr-3 sm:w-1/2">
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
  )
}