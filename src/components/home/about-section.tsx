import Image from "next/image";
import ProfileImage from "@public/images/profile-image.webp";
import { Fingerprint } from "lucide-react";
import Link from "next/link";
import { PulsatingButton } from "../magicui/pulsating-button";
import TechText from "../shared/tech-text";
import AnimatedContent from "../reactbits/AnimatedContent";

export default function AboutSection() {
  return (
    <AnimatedContent delay={0.3} distance={100}>
      <section className="max-w-dvw flex flex-col z-10 bg-accent-foreground text-accent selection:bg-background selection:text-accent-foreground text-base py-10 sm:text-lg sm:p-10">
        <AnimatedContent delay={0.5}>
          <h1 className="text-4xl font-black font-serif italic px-6">Um pouco sobre mim...</h1>
        </AnimatedContent>
        <AnimatedContent delay={0.7}>
          <div className="flex items-center justify-around gap-10 w-full flex-wrap flex-col-reverse lg:flex-row mt-6">
            <div className="w-full p-4 flex flex-col gap-4 indent-2 lg:w-1/2 sm:p-6">
              <p>Meu nome é Daniel Bueno. Sou apaixonado por tecnologia desde pequeno. Comecei a desenvolver e programar em 2022, me apaixonei completamente pela programação e, desde então, tenho buscado aprimorar me constantemente. Sendo assim, me candidatei ao processo seletivo para ingressar na Etec Jaraguá, no curso de Desenvolvimento de Sistemas com Ensino Médio, e felizmente, fui aprovado em segundo lugar.</p>
              <p>Finalizei meu ensino médio/técnico em 2025, e atualmente, estou no primeiro semestre em Ciência da Computação na São Paulo Tech School. Faço projetos com <TechText text="React" />, <TechText text="Next.js" />, <TechText text="Node.js" />, <TechText text="Nest.js" />, dentre outras tecnologias, e desejo explorar novas linguagens, ferramentas e frameworks. Pretendo me candidatar a vagas de estágio para adquirir experiência profissional, pois ainda não trabalhei na área.</p>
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