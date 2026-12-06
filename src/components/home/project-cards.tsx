"use client";

import { IProject, projects } from "@/data/projects"
import ProjectCard from "../shared/project-card";
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function ProjectsView() {
  const MAX_PROJECTS_TO_SHOW = 3
  const [activeIndex, setActiveIndex] = useState(0)
  const itemsRef = useRef<HTMLDivElement[]>([])

  const projectsCopy = [...projects]
  projectsCopy.length = MAX_PROJECTS_TO_SHOW

  useEffect(() => {
    itemsRef.current.forEach((item, index) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top center",
        end: "top center",
        onEnter: () => setActiveIndex(index),
        onEnterBack: () => setActiveIndex(index),
      })
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

 return (
  <div className="w-full h-full grid grid-cols-1 gap-6 2xl:px-16 min-h-dvh max-w-6xl max-xl:px-2 2xl:max-w-7xl mx-auto">
    {projectsCopy.map((project, index) => (
        <div 
          className={`flex flex-col sticky  h-fit ${index.toString() == "0" ? "top-28": "top-56"}`} 
          ref={(el) => {
            if (el) itemsRef.current[index] = el
          }} 
          key={project.slug}
        >
          <p className={`text-secondary-foreground/60 font-mono max-sm:text-sm pl-2 ${index.toString() == "0" ? "": "hidden"}`}>{projectsCopy[activeIndex].date}</p>
          <p className={`text-secondary-foreground/90 font-mono max-sm:text-sm pl-2 ${index.toString() == "0" ? "": "hidden"}`}>{projectsCopy[activeIndex].filters.join(" | ")}</p>
           <span className={`w-fit flex items-center justify-center gap-1 pl-1 mb-5 ${index.toString() == "0" ? " ": " hidden"}`}>
              <Image
                className="w-10 h-10 drop-shadow-xl drop-shadow-black/20 sm:w-12 sm:h-12 p-1"
                src={projectsCopy[activeIndex].icon}
                alt={projectsCopy[activeIndex].title + " icon"}
                width={92}
                height={92}
              />
              <h1 className="font-mono text-2xl sm:text-3xl font-extrabold">{projectsCopy[activeIndex].title}</h1>
            </span>
          <ProjectCard className="h-[560px]" project={project as IProject} />
        </div>
    ))}
  </div>
 )
}