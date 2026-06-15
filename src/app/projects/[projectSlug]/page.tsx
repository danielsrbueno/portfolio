"use client"

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { projects, IProject, IContent } from "@/data/projects";
import { Safari } from "@/components/ui/safari";
// import { Iphone } from "@/components/ui/iphone";
import { Calendar, Github, SquareArrowOutUpRight } from "lucide-react";
import { Techs, ITech } from "@/data/techs";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import InviteCard from "@/components/shared/invite-card";
import Footer from "@/components/shared/footer";
import { motion } from "framer-motion"

export default function ProjectPage() {
  const [project, setProject] = useState<IProject>({} as IProject); 
  const [techs, setTechs] = useState<ITech[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { projectSlug } = useParams();
  const router = useRouter();
  
  const getProjectBySlug = async (slug: string | undefined) => {
    return await projects.find((project) => project.slug === slug);
  }

  const getTechByName = async (name: string) => {
    return await Techs.flatMap(group => group.items).find((tech) => tech.name === name);
  }

  useEffect(() => {
    const fetchProject = async () => {
      const projectFind = await getProjectBySlug(projectSlug?.toString());

      if (!projectFind) { 
        router.push("/not-found");
        return;
      }

      setProject({
        ...projectFind,
        tags: projectFind.tags.filter(
          (tag): tag is NonNullable<typeof tag> => tag !== undefined
        ),
        content: projectFind.content as readonly IContent[],
        mobileImage: projectFind.mobileImage || "",
        link: projectFind.link || "",
      });

      const techsResolved = await Promise.all(
        projectFind.tags
          .filter((tag): tag is NonNullable<typeof tag> => tag !== undefined)
          .map(tag => getTechByName(tag.name))
      );

      setTechs(
        techsResolved.filter(
          (tech): tech is ITech => tech !== undefined
        )
      );

      setLoading(false);
    };

    fetchProject();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectSlug]);  

  return (
    <section className="">
      {
        loading ? (
          <></>
        ) : (
            <>
              <motion.div 
                className="max-w-dvw h-dvh flex items-center justify-center pb-[12dvh] flex-col md:flex-row" 
                style={{ background: `linear-gradient(to bottom, ${project?.theme}, #00000000)` }}
                initial={{ opacity: 0, y: -10, filter: "blur(20px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: 1 }}
              >
                <motion.div 
                  className="justify-center items-center mx-auto sm:w-full sm:px-10 flex flex-col max-sm:px-2 md:max-w-1/2" 
                  initial={{ opacity: 0, y: -10, filter: "blur(20px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ type: "spring", stiffness: 100, damping: 20, delay: 1.5 }}
                >
                  <span className="flex justify-center items-center gap-3 sm:gap-6 mb-6">
                    <Image
                      className="w-28 h-28 drop-shadow-xl drop-shadow-black/20 xl:w-32 2xl:h-32"
                      src={project.icon}
                      alt={project.title + " icon"}
                      width={128}
                      height={128}
                    />
                    <h1 className="font-black font-mono text-5xl drop-shadow-lg 2xl:text-7xl">{project.title}</h1>
                  </span>
                  <div className="w-full flex flex-row items-center gap-2 flex-wrap justify-center sm:gap-4 sm:mt-0 sm:pb-10 sm:px-10 sm:flex-nowrap md:px-4">
                    {
                      project.link && (
                        <Link href={project.link} target="_blank" rel="noopener noreferrer">
                          <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2"><SquareArrowOutUpRight /> Visitar projeto</Button>
                        </Link>
                      )
                    }
                    <Link href={project.repository} target="_blank" rel="noopener noreferrer">
                      <Button className="cursor-pointer relative overflow-hidden transition-all duration-300 hover:bg-background hover:text-accent-foreground hover:ring-2 hover:ring-neutral-800 hover:ring-offset-2"><Github /> Ver repositório</Button>
                    </Link>
                  </div>
                </motion.div>
                <motion.div 
                  className="flex max-2xl:scale-80 mx-auto max-w-[780px]"
                  initial={{ opacity: 0, y: -10, filter: "blur(20px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ type: "spring", stiffness: 100, damping: 20, delay: 1.8 }}
                >
                  {/* {
                    project.mobileImage && (
                      <Iphone className="min-h-[380px] max-h-[400px] mt-16 z-10 drop-shadow-lg max-sm:mt-0" src={project.mobileImage}></Iphone>
                    )
                  } */}
                  <Safari className="min-h-[420px] relative -left-20 -z-0 drop-shadow-lg max-lg:hidden" url={project.link} imageSrc={project.image} videoSrc={project.video} />
                </motion.div>
              </motion.div>
              <motion.div 
                className="border-2 bg-background -mt-[20dvh] z-10 p-6 sm:p-10 2xl:max-w-7xl mx-auto rounded-xl"
                initial={{ opacity: 0, y: 20, filter: "blur(20px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ type: "spring", stiffness: 100, damping: 20, delay: 2 }}
              >
                <p className="flex gap-2 font-medium font-mono text-muted-foreground items-center text-sm sm:text-base"><Calendar />{project?.date} | {project.filters.join(", ")}</p>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 scale-80 py-2">
                  {techs.map((tech) => (
                    <div key={tech.name} className="flex items-center gap-1.5 bg-secondary/50 shadow px-2 py-1.5 rounded-lg border border-secondary hover:border-primary hover:scale-[103%] transition-all sm:rounded-xl sm:py-2 sm:px-3">
                    <Image
                      src={tech.icon}
                      alt={tech.name}
                      width={20}
                      height={20}
                      className="w-5 h-5 sm:w-6 sm:h-6"
                    />
                    <span className="text-foreground font-mono font-bold tracking-tighter text-sm sm:text-base">
                      {tech.name}
                    </span>
                  </div>))}
                </div>
                <div>
                  {project.content?.map((contentItem, index) => (
                    <div key={index} className="mb-6 text-justify">
                      {contentItem.type === "heading" && (
                        <>
                          <h2 className="ml-2 font-semibold text-lg sm:text-2xl mt-5">{contentItem.content}</h2>
                          <Separator className="mt-2" />
                        </>
                      )}
                      {contentItem.type === "paragraph" && (
                        <span className="ml-2 text-sm sm:text-base">{contentItem.content}</span>
                      )}
                      {contentItem.type === "image" && (
                        <div className="w-full flex justify-center mt-4">
                          <Image
                            width={1000}
                            height={800}
                            src={contentItem.content}
                            alt="Project related"
                            className="rounded-lg border border-secondary shadow-lg object-contain"
                          />
                        </div>
                      )}
                      {contentItem.type === "caption" && (
                        <div className="w-full flex justify-center -mt-4 mb-4">
                          <span className="text-center text-sm italic text-muted-foreground">{contentItem.content}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
              <InviteCard className="my-10"/>
              <Footer />
            </>
        )
      }
    </section>
  )
}