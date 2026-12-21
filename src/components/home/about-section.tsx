"use client"

import Image from "next/image";
import ProfileImage from "@public/images/profile-image.webp";
import { Fingerprint } from "lucide-react";
import Link from "next/link";
import { PulsatingButton } from "../magicui/pulsating-button";
import TechText from "../shared/tech-text";
import AnimatedContent from "../reactbits/AnimatedContent";

export default function AboutSection() {
  const semesters = ["primeiro", "segundo", "terceiro", "quarto", "quinto", "sexto", "sétimo", "oitavo e último"]
  const now = new Date().getTime()
  const collegeInit = new Date(2026, 0, 1).getTime()

  const difference = now - collegeInit
  const semester = Math.floor(difference / (1000 * 60 * 60 * 24 * (365.25 / 12) * 6))

  return (
    <AnimatedContent delay={0.3} distance={100}>
      <section className="max-w-dvw flex flex-col z-10 bg-accent-foreground text-accent selection:bg-background selection:text-accent-foreground text-base py-10 sm:text-lg sm:p-10">
        <AnimatedContent delay={0.5}>
          <h1 className="text-4xl font-black font-serif italic px-6">Um pouco sobre mim...</h1>
        </AnimatedContent>
        <AnimatedContent delay={0.7}>
          <div className="flex items-center justify-around gap-10 w-full flex-wrap flex-col-reverse lg:flex-row mt-6">
            <div className="w-full p-4 flex flex-col gap-4 indent-2 lg:w-1/2 sm:p-6">
              <p>Meu nome é Daniel Bueno. Tenho interesse por tecnologia desde a infância e iniciei minha jornada na programação em 2022. Desde então, venho me dedicando de forma consistente ao aprimoramento técnico e à construção de projetos que fortalecem minha base em desenvolvimento de software. Fui aprovado em segundo lugar no processo seletivo da Etec Jaraguá, onde concluí o curso técnico integrado ao Ensino Médio em Desenvolvimento de Sistemas.</p>

              <p>Finalizei minha formação técnica em 2025 e atualmente estou no {semesters[semester]} semestre de Ciência da Computação na São Paulo Tech School (SPTech). Tenho foco em desenvolvimento Full-Stack, utilizando principalmente <TechText>React</TechText>, <TechText>Next.js</TechText>, <TechText>Node.js</TechText> e <TechText>NestJS</TechText>. No momento, estou aprofundando meus estudos em <TechText>Java</TechText>, além de conceitos como Domain-Driven Design (DDD), Clean Architecture e princípios SOLID.</p>
              <Link href="/about" className="w-fit">
                <PulsatingButton className="text-accent-foreground bg-accent hover:shadow-md hover:shadow-accent hover:scale-[1.01] transition-all duration-200 ease-in">
                  <span className="flex items-center gap-2 text-base">Saiba mais <Fingerprint className="w-5" /></span>
                </PulsatingButton>
              </Link>
            </div>
            <div className=""><Image className="p-2 rounded-full max-w-xs sm:max-w-sm -mb-7 lg:mb-0 shadow-2xl" src={ProfileImage} alt="Profile image" /></div>
          </div>
        </AnimatedContent>
      </section>
    </AnimatedContent>
  )
}