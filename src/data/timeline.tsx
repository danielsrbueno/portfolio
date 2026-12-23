import AnimatedContent from "@/components/reactbits/AnimatedContent";
import TechText from "@/components/shared/tech-text";
import TimelineItem, {
  ITimelineItemProps,
} from "@/components/ui/timeline-item";
import Link from "next/link";

export const timelineItemData: ITimelineItemProps[] = [
  {
    // 2022
    id: 1,
    title: "O primeiro contato com a programação",
    description:
      <>No começo de 2022, tudo começou de forma despretensiosa: um anúncio no YouTube me levou a me inscrever em uma maratona de desenvolvimento web da Rocketseat. Meu primeiro projeto foi um cardápio para uma cafeteria, feito com <TechText>HTML</TechText> e <TechText>CSS</TechText>. Simples, mas marcante - foi ali que percebi que programar era exatamente o que eu queria. A partir disso, comecei a estudar desenvolvimento web e lógica de programação com <TechText>HTML</TechText>, <TechText>CSS</TechText>, <TechText>JavaScript</TechText> e <TechText>Python</TechText>.</>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278774/rocketseat-icon_tvfhvl.webp",
    type: "education"
  },
  {
    id: 2,
    title: "Um passo importante: Etec Jaraguá",
    description:
      <>Com a certeza de que queria seguir na área, decidi prestar o processo seletivo da Etec Jaraguá para o curso de Desenvolvimento de Sistemas integrado ao Ensino Médio. Estudei o ano inteiro com foco total no vestibular - e o esforço valeu a pena: fui aprovado em segundo lugar!</>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278774/etec-jaragua_xfag4u.webp",
    type: "education"
  },
  {
    // 2023
    id: 3,
    title: "Explorando e construindo na prática",
    description:
      <>Em 2023, mergulhei de vez nos estudos e projetos pessoais. Aprendi <TechText>React</TechText> com <TechText>Vite</TechText>, utilizei <TechText>Tailwind CSS</TechText> e comecei a ganhar mais confiança no frontend. Também participei de hackathons e da minha primeira Olimpíada Brasileira de Informática (OBI), avançando até a fase estadual.</>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278774/ds_rxjjy0.webp",
    type: "education"
  },
  {
    // 2024
    id: 4,
    title: "Evolução para o full stack",
    description:
      <>Este foi o ano de consolidar conhecimentos. Foquei em desenvolvimento web full stack, explorando <TechText>Node.js</TechText>, <TechText>Express</TechText> e <TechText>MongoDB</TechText> no backend, enquanto continuava evoluindo com <TechText>React</TechText> no frontend. Participei de eventos de tecnologia, o que trouxe muito aprendizado e networking. Também avancei novamente para a fase estadual da OBI.</>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278778/backend_n0tywn.webp",
    type: "education"
  },
  {
    // 2025
    id: 5,
    title: "Trabalho de Conclusão de Curso",
    description:
    <>Este foi um ano de muita evolução, em que por meio do meu <Link className="underline" href="/projects/flyra">Trabalho de Conclusão de Curso (TCC) na Etec</Link> passei a estudar e aplicar tecnologias e conceitos como <TechText>Docker</TechText>, <TechText>NestJS</TechText>, <TechText>Next.js</TechText>, <TechText>PostgreSQL</TechText>, <TechText>DDD</TechText> e <TechText>SOLID</TechText>.</>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278775/flyra_osof3j.webp",
    type: "education"
  },
  {
    id: 6,
    title: "Desafios maiores e novos objetivos",
    description:
      <>Nesse mesmo período, decidi que queria cursar Ciência da Computação. Então estudei intensamente durante o ano todo, tentando conciliar com o TCC, fui aprovado no processo seletivo da SPTech!</>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278775/sptech_abjsyt.webp",
    type: "education"
  },
  {
    // 2026
    id: 7,
    title: "Não é só sobre tecnologia",
    description:
      <>Sem sombra de dúvidas, este foi o ano em que eu mais evoluí como profissional, não só tecnicamente, mas principalmente socioemocionalmente. Como são muitas experiências para registrar nesse card, convido você a ler <Link className="underline" href="/blog/minha-experiencia-sptech">um artigo que escrevi somente sobre isto.</Link></>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1797815937/imagine-buddy-bTMTggEt5s4-unsplash_llhodw.jpg",
    type: "education"
  },
  {
    id: 8,
    title: "Minha primeira oportunidade",
    description:
      <>Após um ano de muito aprendizado, em dezembro, finalmente consegui minha primeira oportunidade de estágio, sendo indicado pela minha faculdade para a área de Core Banking na Evertec como Desenvolvedor Back-end.</>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1797816069/evertec-logo_aarqao.jpg",
    type: "work"
  },
  {
    // 2027
    id: 9,
    title: "O que vem pela frente",
    description:
      <>Como o estágio irá se iniciar de fato somente em abril, mal posso esperar para começar no mercado corporativo. Tenho a convicção de que será um ano intenso, principalmente por conciliar o estágio com a faculdade, mas tenho certeza de que será mais um ano de muita evolução profissional.</>,
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1797816564/photo-1535957998253-26ae1ef29506_gbijz6.avif",
    type: "work"
  },
];

export const timelineItems = [
  {
    title: "2022",
    content: (
      <div className="grid grid-cols-1 gap-4">
        <AnimatedContent delay={0.2}>
          <TimelineItem {...timelineItemData[0]} />
        </AnimatedContent>
        <AnimatedContent delay={0.2}>
          <TimelineItem {...timelineItemData[1]} />
        </AnimatedContent>
      </div>
    ),
  },
  {
    title: "2023",
    content: (
      <div className="grid grid-cols-1 gap-4">
        <AnimatedContent delay={0.2}>
            <TimelineItem {...timelineItemData[2]} />
        </AnimatedContent>
      </div>
    ),
  },
  {
    title: "2024",
    content: (
      <div className="grid grid-cols-1 gap-4">
        <AnimatedContent delay={0.2}>
          <TimelineItem {...timelineItemData[3]} />
        </AnimatedContent>
      </div>
    ),
  },
  {
    title: "2025",
    content: (
      <div className="grid grid-cols-1 gap-4">
        <AnimatedContent delay={0.2}>
          <TimelineItem {...timelineItemData[4]} />
        </AnimatedContent>
        <AnimatedContent delay={0.2}>
          <TimelineItem {...timelineItemData[5]} />
        </AnimatedContent>
      </div>
    ),
  },
  {
    title: "2026",
    content: (
      <div className="grid grid-cols-1 gap-4">
        <AnimatedContent delay={0.2}>
          <TimelineItem {...timelineItemData[6]} />
        </AnimatedContent>
        <AnimatedContent delay={0.2}>
          <TimelineItem {...timelineItemData[7]} />
        </AnimatedContent>
      </div>
    ),
  },
  {
    title: "2027",
    content: (
      <div className="grid grid-cols-1 gap-4">
        <AnimatedContent delay={0.2}>
          <TimelineItem {...timelineItemData[8]} />
        </AnimatedContent>
      </div>
    ),
  },
];