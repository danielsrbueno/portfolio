export interface ProjectTag {
  name: string;
  icon: string;
}

export interface IContent {
  type: "heading" | "paragraph" | "image" | "code";
  content: string;
}

export interface IProject {
  slug: string;
  icon: string;
  title: string;
  summary: string;
  image: string;
  mobileImage: string;
  description: string;
  link: string;
  repository: string;
  tags: ProjectTag[];
  date: string;
  theme: string;
  filters: string[];
  content: readonly IContent[];
}

export const projects = [
  {
    slug: "flyra",
    icon: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1749691050/logo-mini-390x394_zm1jbb.png",
    title: "Flyra Drones",
    summary: "Drones inteligentes para detecção de incêndios florestais",
    image:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761695715/flyra-resized_wvkcdm.webp",
    mobileImage:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767908678/flyra-mobile_xdvxas.png",
    description:
      "A Flyra é o meu projeto de TCC. Sou responsável pelo desenvolvimento do site institucional, do aplicativo mobile e do backend central do sistema. O objetivo do projeto é criar drones embarcados com IA capazes de detectar incêndios florestais ainda em seu estágio inicial.",
    link: "https://flyra.tech",
    repository: "https://github.com/Flyra-Drones",
    tags: [
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-plain.svg",
      },
      {
        name: "NestJS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg",
      },
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "Zod",
        icon: "https://raw.githubusercontent.com/colinhacks/zod/master/logo.svg",
      },
      {
        name: "Zustand",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-plain.svg",
      },
      {
        name: "Framer Motion",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg",
      },
      {
        name: "TypeScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg",
      },
      {
        name: "Tauri",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tauri/tauri-original.svg",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-plain.svg",
      },
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain.svg",
      },
      {
        name: "Vercel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
    ],
    date: "Outubro, 2024 - Dezembro, 2025",
    theme: "#5284e0",
    filters: ["Fullstack", "Web", "Desktop", "Mobile"],
    content: [
      {
        type: "heading",
        content: "O que é a Flyra?",
      },
      {
        type: "paragraph",
        content:
          "A Flyra é meu projeto de TCC em conjunto com outros 9 colegas, desenvolvemos um drone equipado com inteligência artificial que ficará responsável por identificar, relatar, e prevenir incêndios (em florestas ou terrenos particulares, como fazendas). Contamos com um sistema completo e multiplataforma (aplicativos mobile e desktop, atendendo Windows, Linux, MacOS, Android e iOS), onde podemos acessar relatórios, informações do drone em tempo real, receber avisos, entre outros.",
      },
      {
        type: "heading",
        content: "Aprendizados",
      },
      {
        type: "paragraph",
        content:
          "O projeto Flyra foi uma experiência incrível de aprendizado e crescimento profissional. Trabalhar em um sistema tão complexo e integrado me permitiu aprimorar minhas habilidades em diversas áreas, desde o desenvolvimento frontend com Next.js e React, até a construção de backends robustos com NestJS respeitando os princípios SOLID, a arquitetura Domain-Driven Design e Clean Architecture. Além disso, a necessidade de criar um aplicativo desktop/mobile utilizando Tauri expandiu meu conhecimento sobre tecnologias multiplataforma. A parte de infraestrutura, servidor e streaming de dados com websockets também foi um grande aprendizado. A colaboração com uma equipe multidisciplinar também me ensinou muito sobre comunicação eficaz e gerenciamento de projetos.",
        },
      {
        type: "heading",
        content: "Atuações",
      },
      {
        type: "paragraph",
        content:
          "Eu e meu amigo Michel Freitas tomamos a frente do desenvolvimento do sistema completo, sendo que fui responsável principalmente pelo frontend web/mobile/desktop e por parte do backend.",
      },
    ] as const,
  },
  {
    slug: "short-summary",
    icon: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694956/short-logo_qqjtnm.svg",
    title: "Short Summary",
    summary: "Resumo de vídeos com Inteligência Artificial",
    image:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694956/short_fpd99h.webp",
    mobileImage:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694956/short_fpd99h.webp",  
    description:
      "O Short Summary permite ao usuário visualizar um resumo do vídeo sem precisar assisti-lo, utilizando inteligência artificial para extrair o texto e criar o resumo. Essa foi minha primeira experiência com Express, a qual me proporcionou muitos aprendizados sobre NodeJS.",
    link: "https://short-summary-nu.vercel.app",
    repository: "https://github.com/danielsrbueno/short-summary",
    tags: [
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg",
      },
      {
        name: "HTML",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg",
      },
      {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg",
      },
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg",
      },
      {
        name: "Express",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      },
      {
        name: "Vercel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
    ],
    date: "Outubro, 2023",
    theme: "#8152e0",
    filters: ["Fullstack", "Web"],
    content: [
      {
        type: "heading",
        content: "O que é o Short Summary?",
      },
      {
        type: "paragraph",
        content:
          "O Short Summary é uma aplicação web que permite ao usuário obter um resumo de vídeos do YouTube. Utilizando inteligência artificial, o sistema extrai o áudio do vídeo, converte-o em texto e gera um resumo que destaca os pontos principais abordados no conteúdo. Isso é especialmente útil para pessoas que desejam economizar tempo e obter rapidamente as informações essenciais sem precisar assistir ao vídeo completo. Desenvolvi o projeto durante um evento da Rocketseat chamado Next Level Week.", 
      },  
      {
        type: "heading",
        content: "Aprendizados",
      },
      {
        type: "paragraph",
        content:
          "Este projeto foi minha primeira experiência com desenvolvimento backend utilizando Node.js. Durante o desenvolvimento do Short Summary, aprendi a configurar servidores e manipular arquivos com o File System. Além disso, adquiri conhecimentos sobre integração de APIs externas para transcrição de áudio e geração de resumos, o que ampliou minha compreensão sobre como construir aplicações web completas e funcionais.",
      },
    ] as const,
  },
  {
    slug: "ticket-generator",
    icon: "https://codingconf.netlify.app/favicon.ico",
    title: "Ticket Generator",
    summary: "Gerador de ticket para o evento Coding Conf",
    image:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694958/ticket_kn9rcu.webp",
    mobileImage:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767908678/ticket-mobile_botbbl.png",
    description:
      "O Ticket Generator é uma aplicação web que permite ao usuário gerar seu ticket para o evento Coding Conf (fictício). Neste projeto aprendi manipulação de formulários, validação de dados com o Zod + React Hook Form, e enviar emails automaticamente com o EmailJs, além de me aprofundar um pouco mais em Next.js.",
    link: "https://codingconf.netlify.app",
    repository: "https://github.com/danielsrbueno/ticket-generator",
    tags: [
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-plain.svg",
      },
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "Zod",
        icon: "https://raw.githubusercontent.com/colinhacks/zod/master/logo.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg",
      },
      {
        name: "Vercel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
      },
      {
        name: "Express",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      },
      {
        name: "MongoDB",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-plain.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
    ],
    date: "Janeiro, 2025",
    theme: "#e18275",
    filters: ["Fullstack", "Web"],
    content: [  
      {
        type: "heading",
        content: "O que é o Ticket Generator?",
      },
      {
        type: "paragraph",
        content:
          "O Ticket Generator é uma aplicação web desenvolvida para permitir aos usuários gerar seus tickets para o evento Coding Conf (fictício). Através de um formulário simples, os usuários podem inserir suas informações e receber um ticket personalizado por email. O sistema utiliza validação de dados para garantir que as informações fornecidas sejam corretas e completas, proporcionando uma experiência de usuário eficiente e agradável. A ideia do projeto foi inspirada em um exemplo do Frontend Mentor.",
      },
      {
        type: "heading",
        content: "Aprendizados",
      },
      {
        type: "paragraph",
        content:
          "Durante o desenvolvimento do Ticket Generator, aprendi a manipular formulários em React utilizando React Hook Form, o que facilitou a gestão do estado do formulário e a validação dos dados com Zod. Além disso, adquiri conhecimentos sobre como integrar serviços de envio de email automático utilizando EmailJs. Este projeto também me permitiu aprofundar meus conhecimentos em Next.js e Express, explorando suas funcionalidades para criar uma aplicação web moderna e responsiva.",
      },
    ],
  },
  {
    slug: "ds-jaragua",
    icon: "https://ds-jaragua.vercel.app/assets/logo-7e40ab17.svg",
    title: "DS Jaraguá",
    summary: "Tudo sobre o curso de Desenvolvimento de Sistemas",
    image:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694959/ds_ffigxp.webp",
    mobileImage:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767908678/ds-mobile_vfhnli.png",
    description:
      "Desenvolvido em parceria com dois amigos da escola, com o objetivo de promover nosso curso e ampliar nossa visibilidade, essa ideia foi sugerida por um professor, e nós decidimos assumir a responsabilidade pelo projeto. Este foi meu primeiro projeto em desenvolvimento com ReactJS!",
    link: "https://ds-jaragua.vercel.app",
    repository: "https://github.com/freitassdev/ds-etecjaragua",
    tags: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg",
      },
      {
        name: "Vercel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
      },
      {
        name: "Figma",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
      },
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
    ],
    date: "Novembro, 2023",
    theme: "#52a0e0",
    filters: ["Frontend", "Web"],
    content: [  
      {
        type: "heading",
        content: "O que é o DS Jaraguá?",
      },
      {
        type: "paragraph",
        content:
          "O DS Jaraguá é o site do curso de Desenvolvimento de Sistemas da ETEC de Jaraguá. Desenvolvido em parceria com dois amigos da escola, com o objetivo de promover nosso curso e ampliar nossa visibilidade, essa ideia foi sugerida por um professor, e nós decidimos assumir a responsabilidade pelo projeto. O site apresenta informações sobre o curso, corpo docente e projetos desenvolvidos pelos alunos, além de oferecer recursos para futuros estudantes interessados em ingressar no curso.", 
      },  
      {
        type: "heading",  
        content: "Aprendizados",
      },    
      {   
        type: "paragraph",
        content:
          "Desenvolver o site do DS Jaraguá foi uma experiência enriquecedora que me permitiu aprimorar minhas habilidades em ReactJS e desenvolvimento frontend. Trabalhar em equipe com meus colegas também foi fundamental para aprender sobre colaboração e divisão de tarefas em um projeto real. Além disso, tive a oportunidade de aplicar conceitos de design responsivo e otimização de desempenho, garantindo que o site oferecesse uma experiência agradável em diferentes dispositivos. Este projeto reforçou minha paixão pelo desenvolvimento web e me motivou a continuar explorando novas tecnologias e abordagens na área.",
      },
    ] as const,
  },
];
