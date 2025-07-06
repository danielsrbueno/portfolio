import Image from "next/image";
import ProfileImage from "@public/images/profile-image.webp";
import { Fingerprint } from "lucide-react";
import Link from "next/link";
import { PulsatingButton } from "../magicui/pulsating-button";
import TechText from "../global/tech-text";

export default function AboutSection() {
  return (
    <section className="w-full flex flex-col z-10 bg-accent-foreground text-accent text-lg selection:bg-background selection:text-accent-foreground p-10">
      <h1 className="text-4xl font-black font-serif italic px-6">Um pouco sobre mim...</h1>
      <div className="flex items-center justify-around gap-10 w-full max-w-7xl flex-wrap">
        <div className="max-w-2xl p-6 flex flex-col gap-4">
          <p>Meu nome é Daniel Bueno. Sou apaixonado por tecnologia desde pequeno. Comecei a desenvolver e programar em 2022, me apaixonei completamente pela programação e, desde então, tenho buscado aprimorar me constantemente. Sendo assim, me candidatei ao processo seletivo para ingressar na Etec Jaraguá, no curso de Desenvolvimento de Sistemas com Ensino Médio, e felizmente, fui aprovado em segundo lugar.</p>
          <p>Atualmente, estou no 3º ano do ensino médio na Etec Jaraguá. Faço projetos com <TechText text="React" />, <TechText text="Node.js" />, <TechText text="Next.js" />, dentre outras tecnologias, e desejo explorar novas linguagens, ferramentas e frameworks. Pretendo me candidatar a vagas de estágio para adquirir experiência profissional, pois ainda não trabalhei na área.</p>
          {/* <p>Gosto de aprender coisas novas para aplicar em meus projetos e sempre reservo uma parte do meu dia para estudar desenvolvimento por conta própria. Além da tecnologia, amo treinar musculação, lutar Muay Thai, andar de bicicleta, acampar, escutar música, ir à igreja e acompanhar meus dividendos caindo na conta.</p> */}
          <Link href="/about" className="w-fit">
            <PulsatingButton className="text-accent-foreground bg-accent hover:shadow-lg hover:shadow-accent hover:scale-[1.01] transition-all duration-200 ease-in">
              <span className="flex items-center gap-2 text-base">Saiba mais <Fingerprint className="w-5" /></span>
            </PulsatingButton>
          </Link>
        </div>
        <div className=""><Image className="max-w-sm rounded-full" src={ProfileImage} alt="Profile image" /></div>
      </div>
    </section>
  )
}