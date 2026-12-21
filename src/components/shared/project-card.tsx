"use client"

import Image from "next/image"
import { IProject } from "@/data/projects"
import { ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { ComponentProps } from "react";

type ProjectCardProps = {
  project: IProject;
} & ComponentProps<"div">;

export default function ProjectCard({
    project,
    className,
  }: ProjectCardProps) {
    const router = useRouter()
    const goToProject = () => {
      router.push(`/projects/${project.slug}`)
    }

  return (
    <div className={cn("rounded-3xl p-2 flex bg-black border-1 hover:-translate-y-2 hover:scale-101 transition-all group shadow-md h-[460px] cursor-pointer max-lg:h-92 max-md:h-76", className)} onClick={goToProject}>
      <div className="rounded-2xl p-10 w-full overflow-hidden flex flex-col gap-5" style={{background: `${project.theme} linear-gradient(30deg, #ffffff50 0%, #00000000 75%, #ffffffa0 100%)`}}>
        <span className="w-full flex justify-between">
          <p className="text-lg md:text-2xl text-primary/80 group-hover:text-primary transition-all">{project.summary}</p>
          <ArrowRight className="w-7 h-8 -mr-3 text-primary/80 group-hover:text-primary group-hover:scale-110 transition-all"/>
        </span>
        <Image
          className="rounded-xl w-full object-cover size-fit object-center -mb-10 group-hover:-rotate-5 transition-all duration-300"
          src={project.image}
          alt={project.title}
          width={1000}
          height={1000}
        />
        { project.mobileImage && (
            <Image
              className="relative max-w-42 left-8/12 bottom-10/12 rounded-3xl size-fit object-center -mb-10 group-hover:opacity-100 group-hover:translate-y-0 transition-all group-hover:rotate-3 rotate-8 duration-300 opacity-0 translate-y-10 max-md:hidden"
              src={project.mobileImage}
              alt={project.title}
              width={200}
              height={200}
            />
          )
        }
      </div>
    </div>
  )
} 