import AnimatedContent from "@/components/reactbits/AnimatedContent";
import TimelineItem, {
  ITimelineItemProps,
} from "@/components/ui/timeline-item";

export const timelineItemData: ITimelineItemProps[] = [
  {
    // 2022
    id: 1,
    title: "O primeiro contato com a programação",
    description:
      "No começo de 2022, tudo começou de forma despretensiosa: um anúncio no YouTube me levou a me inscrever em uma maratona de desenvolvimento web da Rocketseat. Meu primeiro projeto foi um cardápio para uma cafeteria, feito com HTML e CSS. Simples, mas marcante - foi ali que percebi que programar era exatamente o que eu queria. A partir disso, comecei a estudar desenvolvimento web e lógica de programação com HTML, CSS, JavaScript e Python.",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278774/rocketseat-icon_tvfhvl.webp",
  },
  {
    id: 2,
    title: "Um passo importante: Etec Jaraguá",
    description:
      "Com a certeza de que queria seguir na área, decidi prestar o processo seletivo da Etec Jaraguá para o curso de Desenvolvimento de Sistemas integrado ao Ensino Médio. Estudei o ano inteiro com foco total no vestibular - e o esforço valeu a pena: fui aprovado em segundo lugar!",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278774/etec-jaragua_xfag4u.webp",
  },
  {
    // 2023
    id: 3,
    title: "Explorando e construindo na prática",
    description:
      "Em 2023, mergulhei de vez nos estudos e projetos pessoais. Aprendi React com Vite, utilizei Tailwind CSS e comecei a ganhar mais confiança no frontend. Também participei de hackathons e da minha primeira Olimpíada Brasileira de Informática (OBI), avançando até a fase estadual. Na Etec, tive contato com bancos de dados relacionais como MySQL e desenvolvi backends usando C# com .NET.",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278774/ds_rxjjy0.webp",
  },
  {
    // 2024
    id: 4,
    title: "Evolução para o full stack",
    description:
      "Este foi o ano de consolidar conhecimentos. Foquei em desenvolvimento web full stack, explorando Node.js, Express e MongoDB no backend, enquanto continuava evoluindo com React no frontend. Participei de eventos de tecnologia, o que trouxe muito aprendizado e networking. Também avancei novamente para a fase estadual da OBI. Na Etec, aprendi sobre metodologias ágeis e trabalhei em projetos colaborativos, desenvolvendo aplicações com PHP e Java.",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278778/backend_n0tywn.webp",
  },
  {
    // 2025
    id: 5,
    title: "Trabalho de Conclusão de Curso",
    description:
      "No início de 2025, definimos o tema do Trabalho de Conclusão de Curso (TCC) na Etec. Junto aos meus colegas, escolhemos as tecnologias e passei os primeiros dois meses estudando Docker, NestJS, Next.js, PostgreSQL, DDD, SOLID, entre outras (mais detalhes na aba de projetos).",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278775/flyra_osof3j.webp",
  },
  {
    id: 6,
    title: "Desafios maiores e novos objetivos",
    description:
      "Nesse mesmo período, decidi que queria cursar Ciência da Computação. Então estudei intensamente durante o ano todo, tentando conciliar com o TCC, fui aprovado no processo seletivo da SPTech!",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278775/sptech_abjsyt.webp",
  },
  {
    // 2026
    id: 7,
    title: "O que vem pela frente",
    description:
      "A partir daqui, o foco é continuar aprendendo, construindo e evoluindo. Quero me aprofundar ainda mais em desenvolvimento backend, explorar novas tecnologias e encarar os desafios acadêmicos e profissionais que a faculdade e o mercado vão trazer. Estou animado, pois isso é só o começo!",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767278775/future_ocgrxi.webp",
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
      </div>
    ),
  },
];