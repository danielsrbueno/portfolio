import Image from "next/image";
import ProfileImage from "@public/images/profile-image.webp";
import { Fingerprint } from "lucide-react";
import Link from "next/link";
import { PulsatingButton } from "../magicui/pulsating-button";
import TechText from "../global/tech-text";

export default function AboutSection() {
  return (
    <section className="relative w-dvw flex flex-col z-10 bg-accent-foreground text-accent text-lg selection:bg-background selection:text-accent-foreground p-10 -left-9 2xl:-left-60">
      <h1 className="text-4xl font-black font-serif italic px-6">Um pouco sobre mim...</h1>
      <div className="flex items-center justify-around gap-10 w-full flex-wrap">
        <div className="w-1/2 p-6 flex flex-col gap-4 indent-2">
          <p>Meu nome é Daniel Bueno. Sou apaixonado por tecnologia desde pequeno. Comecei a desenvolver e programar em 2022, me apaixonei completamente pela programação e, desde então, tenho buscado aprimorar me constantemente. Sendo assim, me candidatei ao processo seletivo para ingressar na Etec Jaraguá, no curso de Desenvolvimento de Sistemas com Ensino Médio, e felizmente, fui aprovado em segundo lugar.</p>
          <p>Atualmente, estou no 3º ano do ensino médio na Etec Jaraguá. Faço projetos com <TechText text="React" />, <TechText text="Next.js" />, <TechText text="Node.js" />, <TechText text="Nest.js" />, dentre outras tecnologias, e desejo explorar novas linguagens, ferramentas e frameworks. Pretendo me candidatar a vagas de estágio para adquirir experiência profissional, pois ainda não trabalhei na área.</p>
          <Link href="/about" className="w-fit">
            <PulsatingButton className="text-accent-foreground bg-accent hover:shadow-md hover:shadow-accent hover:scale-[1.01] transition-all duration-200 ease-in">
              <span className="flex items-center gap-2 text-base">Saiba mais <Fingerprint className="w-5" /></span>
            </PulsatingButton>
          </Link>
        </div>
        <div className=""><Image className="max-w-sm rounded-full" src={ProfileImage} alt="Profile image" /></div>
      </div>
    </section>
  )
}