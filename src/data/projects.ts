 export interface ProjectTag {
  name: string;
  icon: string;
}

export interface IProject {
  slug: string;
  icon: string;
  title: string;
  image: string;
  description: string;
  link: string;
  repository: string;
  tags: ProjectTag[];
  date: string;
  theme: string;
}

export const projects = [
  {
    slug: "flyra",
    icon: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1749691050/logo-mini-390x394_zm1jbb.png",
    title: "Flyra Drones",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761695715/flyra-resized_wvkcdm.webp",
    description: "A Flyra é o meu projeto de TCC. Sou responsável pelo desenvolvimento do site institucional, do aplicativo mobile e do backend central do sistema. O objetivo do projeto é criar drones embarcados com IA capazes de detectar incêndios florestais ainda em seu estágio inicial.",
    link: "https://flyra.tech",
    repository: "https://github.com/Flyra-Drones",
    tags: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg"}, { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-plain.svg" }, { name: "NestJS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg" }, { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" }, { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" }, { name: "Zod", icon: "https://raw.githubusercontent.com/colinhacks/zod/master/logo.svg" }, { name: "Zustand", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/zustand/zustand-plain.svg" }, { name: "Framer Motion", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg" }, { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg" }, { name: "Tauri", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tauri/tauri-original.svg" }, { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-plain.svg" }, { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain.svg" }, { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" }, { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" }
    ],
    date: "Outubro, 2024 - Dezembro, 2025",
    theme: "#5284e0"
  },
  {
    slug: "short-summary",  
    icon: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694956/short-logo_qqjtnm.svg",
    title: "Short Summary",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694956/short_fpd99h.webp",
    description: "O Short Summary permite ao usuário visualizar um resumo do vídeo sem precisar assisti-lo, utilizando inteligência artificial para extrair o texto e criar o resumo. Essa foi minha primeira experiência com Express, a qual me proporcionou muitos aprendizados sobre NodeJS.",
    link: "https://short-summary-nu.vercel.app",
    repository: "https://github.com/danielsrbueno/short-summary",
    tags: [{ name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg" }, { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg" }, { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg" }, { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg" }, { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" }, { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" }, { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" }],
    date: "Outubro, 2023",
    theme: "#8152e0"
  },
  {
    slug: "ticket-generator",
    icon: "https://codingconf.netlify.app/favicon.ico",
    title: "Ticket Generator",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694958/ticket_kn9rcu.webp",
    description: "O Ticket Generator é uma aplicação web que permite ao usuário gerar seu ticket para o evento Coding Conf (fictício). Neste projeto aprendi manipulação de formulários, validação de dados com o Zod + React Hook Form, e enviar emails automaticamente com o EmailJs, além de me aprofundar um pouco mais em Next.js.",
    link: "https://codingconf.netlify.app",
    repository: "https://github.com/danielsrbueno/ticket-generator",
    tags: [{ name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg" }, { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-plain.svg" }, { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" }, { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" }, { name: "Zod", icon: "https://raw.githubusercontent.com/colinhacks/zod/master/logo.svg" }, , { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg" }, { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" }, { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" }, { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-plain.svg" }, { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" }],
    date: "Janeiro, 2025",
    theme: "#e18275"
  },
  {
    slug: "ds-jaragua",
    icon: "https://ds-jaragua.vercel.app/assets/logo-7e40ab17.svg",
    title: "DS Jaraguá",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761694959/ds_ffigxp.webp",
    description: "Desenvolvido em parceria com dois amigos da escola, com o objetivo de promover nosso curso e ampliar nossa visibilidade, essa ideia foi sugerida por um professor, e nós decidimos assumir a responsabilidade pelo projeto. Este foi meu primeiro projeto em desenvolvimento com ReactJS!",
    link: "https://ds-jaragua.vercel.app",
    repository: "https://github.com/freitassdev/ds-etecjaragua",
    tags: [{ name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" }, { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg" }, { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" }, { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" }, { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg" }, { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg" }, { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" }],
    date: "Novembro, 2023",
    theme: "#52a0e0"
  }
];