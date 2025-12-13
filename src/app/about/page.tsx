import TechText from "@/components/global/tech-text";
import Image from "next/image";
import ProfileImage from "@public/images/profile-image.webp";
import Logo from "@public/logos/logo-bg-light.svg";
import { DraggableCardBody, DraggableCardContainer } from "@/components/ui/draggable-card";
import { hobbies } from "@/data/hobbies";
import { AuroraBackground } from "@/components/ui/aurora-background";
import InviteCard from "@/components/shared/invite-card";

export default function AboutPage() {
  return (
    <section className="h-full w-full">
      <div className="w-fit h-fit max-w-dvw mx-auto overflow-hidden -z-10">
        <AuroraBackground className="bg-background absolute left-0 flex h-full w-full -z-10"><span /></AuroraBackground>
      </div>
      <section className="w-full flex flex-col z-10 p-10 pt-24">
        <h1 className="text-4xl font-black font-serif italic px-6">Um pouco sobre mim...</h1>
        <div className="flex items-center justify-around gap-10 w-full max-w-7xl flex-wrap">
          <div className="max-w-2xl p-6 flex flex-col gap-4 font-medium indent-2">
            <p>Meu nome é Daniel Bueno. Sou apaixonado por tecnologia desde pequeno. Comecei a desenvolver e programar em 2022, me apaixonei completamente pela programação e, desde então, tenho buscado aprimorar me constantemente. Sendo assim, me candidatei ao processo seletivo para ingressar na Etec Jaraguá, no curso de Desenvolvimento de Sistemas com Ensino Médio, e felizmente, fui aprovado em segundo lugar.</p>
            <p>Atualmente, estou no 3º ano do ensino médio na Etec Jaraguá. Faço projetos com <TechText text="React" />, <TechText text="Next.js" />, <TechText text="Node.js" />, <TechText text="Nest.js" />, dentre outras tecnologias, e desejo explorar novas linguagens, ferramentas e frameworks. Pretendo me candidatar a vagas de estágio para adquirir experiência profissional, pois ainda não trabalhei na área.</p>
          </div>
          <div className=""><Image className="max-w-sm rounded-full drop-shadow-xl drop-shadow-background/40" src={ProfileImage} alt="Profile image" /></div>
        </div>
      </section>
      <section className="w-full flex flex-col z-10 p-10">
        <h1 className="text-4xl font-black font-serif italic px-6 text-right">Meus planos...</h1>
        <div className="flex flex-row-reverse items-center justify-around gap-10 w-full max-w-7xl flex-wrap">
          <div className="max-w-2xl p-6 flex flex-col gap-4 font-medium indent-2">
            <p>Estou me dedicando aos estudos com o objetivo de conquistar uma bolsa na faculdade de Engenharia de Software, pois acredito que a formação acadêmica será fundamental para minha trajetória profissional. Quero aprofundar meus conhecimentos em desenvolvimento de software, arquitetura de sistemas e outras áreas que me ajudem a crescer como desenvolvedor.</p>
            <p>Também tenho interesse em fazer uma pós-graduação para me especializar em Inteligência Artificial, pois é uma área que me facisna, além de ser o futuro da humanidade.</p>
            <p>Depois de formado e com experiência sólida na área, pretendo morar fora do Brasil — desde pequeno tenho o sonho de viver em um país nórdico. Acredito que essa mudança pode me proporcionar novos desafios, uma qualidade de vida melhor e contato com culturas que valorizam a inovação e a tecnologia.</p>
          </div>
          <div className=""><Image className="max-w-sm rounded-full" src={Logo} alt="Profile image" /></div>
        </div>
      </section>
      <h1 className="text-4xl font-black font-serif italic py-12 text-center mt-4">Alguns hobbies além da tecnologia...</h1>
      <div className="w-fit h-[70dvh] max-w-dvw mx-auto overflow-hidden">
        <DraggableCardContainer className="absolute left-0 flex h-full w-full">
          {hobbies.map((item) => (
          <DraggableCardBody key={item.title} className={item.className}>
            <Image
              src={item.image}
              alt={item.title}
              width={320}
              height={320}
              className="pointer-events-none relative z-10 h-80 w-80 object-cover"
            />
            <h3 className="mt-4 text-center text-2xl font-bold text-neutral-700 dark:text-neutral-300">
              {item.title}
            </h3>
          </DraggableCardBody>
        ))}
        </DraggableCardContainer>
      </div>
      <InviteCard />
    </section>
  );
}