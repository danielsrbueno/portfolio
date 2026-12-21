export interface ProjectTag {
  name: string;
  icon: string;
}

export interface IContent {
  type: "heading" | "paragraph" | "image" | "code" | "caption";
  content: string;
}


export interface IProject {
  slug: string;
  icon: string;
  title: string;
  summary: string;
  image: string;
  mobileImage?: string;
  description: string;
  link?: string;
  repository: string;
  tags: ProjectTag[];
  date: string;
  theme: string;
  filters: string[];
  content: readonly IContent[];
  video?: string;
}

export const getProjectBySlug = (slug: string): IProject => {
  return projects.filter(p => p.slug == slug)[0]
}

export const projects = [
  {
    slug: "flyra",
    icon: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1749691050/logo-mini-390x394_zm1jbb.png",
    title: "Flyra Drones",
    summary: "Drones inteligentes para detecção de incêndios florestais",
    video: 
      "https://res.cloudinary.com/dtvc1ejqk/video/upload/v1781474886/VID-20250828-WA0028_d3ieln.mp4",
    image:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1761695715/flyra-resized_wvkcdm.webp",
    mobileImage:
      "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1767908678/flyra-mobile_xdvxas.png",
    description:
      "A Flyra é o meu projeto de TCC. Sou responsável pelo desenvolvimento do site institucional, do aplicativo mobile e do backend central do sistema. O objetivo do projeto é criar drones embarcados com IA capazes de detectar incêndios florestais ainda em seu estágio inicial.",
    link: "https://flyra.danbueno.com",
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
    filters: ["Fullstack", "Web", "Desktop", "Mobile", "IoT"],
    content: [
      {
        type: "heading",
        content: "O que é a Flyra?",
      },
      {
        type: "paragraph",
        content:
          "A Flyra é uma solução tecnológica baseada em drones equipados com Inteligência Artificial, desenvolvida para identificação, monitoramento e prevenção de incêndios em áreas florestais e propriedades privadas de grande extensão, como fazendas e terrenos rurais. O projeto integra visão computacional, sistemas embarcados e comunicação em tempo real, formando um ecossistema completo de monitoramento inteligente e resposta preventiva.",
      },
      {
        type: "paragraph",
        content:
          "A arquitetura da solução é composta por um sistema embarcado baseado em Raspberry Pi 5, responsável pelo processamento local das imagens captadas pela câmera do drone. A Inteligência Artificial é executada diretamente no dispositivo (edge computing), permitindo detecção de focos de incêndio com baixa latência e reduzindo a dependência de conectividade constante com servidores externos. O sistema também integra sensores ambientais, como o BME280, utilizado para coleta de dados de temperatura e umidade, e o módulo GPS NEO-6M, responsável pela geolocalização precisa do drone em operação.",
      },
      {
        type: "paragraph",
        content:
          "A comunicação entre o drone e a plataforma de monitoramento é estruturada por meio de uma arquitetura baseada em mensageria assíncrona e conexão bidirecional em tempo real, garantindo transmissão estável de dados, envio de alertas automáticos e acesso ao stream de vídeo ao vivo. O sistema inclui mecanismos de reconexão automática e tolerância a falhas de rede, assegurando maior confiabilidade em ambientes com instabilidade de sinal.",
      },
      {
        type: "paragraph",
        content:
          "A solução é complementada por uma plataforma multiplataforma compatível com Windows, Linux, macOS, Android e iOS, permitindo monitoramento em tempo real, acesso a relatórios, visualização de dados ambientais e acompanhamento operacional do drone. Dessa forma, a Flyra se posiciona como uma solução integrada de detecção precoce e apoio à tomada de decisão, combinando processamento embarcado, comunicação eficiente e análise inteligente para aumentar a capacidade de resposta diante de incêndios.",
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
          "Atuei principalmente no desenvolvimento do site institucional com React.js, Next.js, TypeScript e TailwindCSS.",
      },
      {
        type: "paragraph",
        content:
          "Desenvolvi o backend com Node.js, NestJS, TypeScript, Prisma ORM, MongoDB e Redis, aplicando Domain-Driven Design, princípios SOLID e arquitetura limpa. Também fui responsável por funcionalidades como integração de organizações, equipes e outras tarefas.",
      },
      {
        type: "paragraph",
        content:
          "Contribuí no aplicativo desktop/mobile desenvolvido com Tauri e integração em Rust, com foco na responsividade para dispositivos móveis e integração de equipes e organizações.",
      },
      {
        type: "paragraph",
        content:
          "Automatizei o build em APK do aplicativo mobile, permitindo mais agilidade nesse processo.",
      },
    ] as const,
  },
  {
    slug: "fye-finance-tracker",
    icon: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1780232087/fye-logo_ghwmuc.svg",
    title: "Fye Finance Tracker",
    summary: "Sistema web de gestão financeira pessoal com IA integrada",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1780233109/hero-print_gtot3y-cropped.png",
    video: "https://res.cloudinary.com/dtvc1ejqk/video/upload/v1781538872/cursorful-video-1781538763612_apwrkk.mp4",
    description:
      "O Fye (Fuel Your Economy) Finance Tracker é meu projeto semestral individual na São Paulo Tech School. Sou responsável pelo desenvolvimento completo do sistema, do frontend ao backend. O objetivo é oferecer uma aplicação web prática para registro e visualização de finanças pessoais, com dashboard interativo, KPIs dinâmicos e um chatbot com IA capaz de cadastrar transações por linguagem natural.",
    repository: "https://github.com/danielsrbueno/fye-finance-tracker",
    tags: [
      {
        name: "HTML",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg",
      },
      {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg",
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
        name: "MySQL", 
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" 
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
      { 
        name: "Git", 
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg" 
      },
    ],
    date: "Abril, 2026 - Maio, 2026",
    theme: "#ea580c",
    filters: ["Fullstack", "Web"],
    content: [
      {
        type: "heading",
        content: "O que é o Fye?",
      },
      {
        type: "paragraph",
        content:
          "O Fye Finance Tracker é uma aplicação web completa de gestão financeira pessoal desenvolvida como projeto individual semestral na São Paulo Tech School. O nome Fye é um acrônimo de Fuel Your Economy (Impulsione a Sua Economia) e reflete o propósito central do projeto: oferecer uma ferramenta acessível e prática para que qualquer pessoa consiga visualizar, organizar e controlar suas finanças de forma clara.",
      },
      {
        type: "paragraph",
        content:
          "O projeto nasceu de uma dor real: a falta de um software simples e visualmente agradável para acompanhar receitas, despesas e investimentos no dia a dia. A solução é um MVP funcional com dashboard interativo, filtros mensais, gráficos em tempo real e um sistema de chatbot integrado à API do Google Gemini, capaz de interpretar descrições em linguagem natural e cadastrar transações automaticamente.",
      },
      {
        type: "paragraph",
        content:
          "A aplicação conta com landing page institucional, sistema de cadastro e autenticação, página de transações com edição inline, gerenciamento de categorias e um dashboard com 5 KPIs dinâmicos — receita, gastos, investimentos, saldo e um índice de saúde financeira calculado por fórmula própria — além de 4 gráficos, incluindo um heatmap de calendário mensal para visualização da movimentação diária.",
      },
      {
        type: "heading",
        content: "Arquitetura e tecnologias",
      },
      {
        type: "paragraph",
        content:
          "O backend segue o padrão MVC com Node.js e Express.js, separando controllers, models e routes. O banco de dados MySQL roda em uma máquina virtual Lubuntu via VirtualBox, com redirecionamento de portas, simulando um ambiente de servidor isolado. A comunicação entre cliente e servidor acontece por requisições HTTP REST, com as respostas em JSON.",
      },
      {
        type: "paragraph",
        content:
          "O frontend foi desenvolvido em HTML, CSS e JavaScript puro, sem frameworks, com design system próprio baseado em variáveis CSS. A interface utiliza as bibliotecas Chart.js para os gráficos e Phosphor Icons para os ícones. O chatbot consome a API do Google Gemini 2.5 Flash via backend, que processa o input do usuário e retorna uma transação estruturada em JSON pronta para ser salva no banco.",
      },
      {
        type: "heading",
        content: "Desafios",
      },
      {
        type: "paragraph",
        content:
          "O maior desafio do Fye foi trabalhar fora da minha zona de conforto. Minha stack principal é React, Tailwind e NestJS — e o projeto exigiu exatamente o oposto: Express.js com HTML, CSS e JavaScript puro, manipulando o DOM diretamente sem nenhum framework ou biblioteca de componentes. Tudo que eu normalmente resolvo com JSX, hooks e classes utilitárias do Tailwind precisou ser feito na mão, desde a renderização dinâmica de listas até a gestão de estado local com variáveis globais.",
      },
      {
        type: "paragraph",
        content:
          "No frontend, senti muito a ausência de um sistema de componentes. Replicar a sidebar, os estilos dos cards e os padrões visuais em cada página separadamente foi trabalhoso e me fez entender na prática o valor real que frameworks como React entregam — não só em produtividade, mas em organização e manutenibilidade do código.",
      },
      {
        type: "paragraph",
        content:
          "No backend, a maior dificuldade foi a configuração da infraestrutura. Um dos requisitos do projeto era rodar o MySQL Server dentro de uma máquina virtual Lubuntu via VirtualBox. O problema: meu computador tem arquitetura ARM64 (Apple Silicon) e não existe uma imagem oficial do Lubuntu compatível com esse processador. Para cumprir o requisito sem abrir mão do critério, precisei de uma solução alternativa: configurar o banco de dados em outra máquina física disponível na minha casa.",
      },
      {
        type: "paragraph",
        content:
          "Isso me forçou a aprender SSH. Como nunca havia usado antes, precisei entender como configurar o servidor SSH na máquina remota, estabelecer a conexão e configurar o MySQL Server inteiramente pela linha de comando. Em seguida, configurei a comunicação entre as duas máquinas via rede local, ajustando as permissões do MySQL para aceitar conexões externas e apontando as variáveis de ambiente da aplicação para o IP correto.",
      },
    ] as const,
  },
  {
    slug: "composteco",
    icon: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1781468812/logo-simple_s6w2wc.svg",
    title: "CompostEco",
    summary: "Sistema IoT de monitoramento de vermicomposteiras em tempo real",
    video: 
      "https://res.cloudinary.com/dtvc1ejqk/video/upload/v1781970035/page-video_cvb89u.mp4",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1781468399/composteco-print_pydlmf.png",
    description:
      "O CompostEco é meu projeto semestral em grupo na São Paulo Tech School, desenvolvido com mais 5 colegas. Sou responsável pelo desenvolvimento do backend com Node.js e Express, rotas REST, integração com banco de dados MySQL e parte do frontend da dashboard. O objetivo é monitorar temperatura e umidade de composteiras de vermicompostagem via Arduino, exibindo os dados em uma dashboard web interativa com alertas automáticos.",
    repository: "https://github.com/orgs/CompostECO/repositories",
    tags: [
      {
        name: "HTML",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-plain.svg",
      },
      {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-plain.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg",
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
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      },
      {
        name: "Arduino",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg",
      },
      {
        name: "Chart.js",
        icon: "https://www.chartjs.org/img/chartjs-logo.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg",
      },
    ],
    date: "Março, 2026 - Junho, 2026",
    theme: "#65a30d",
    filters: ["Fullstack", "Web", "IoT"],
    content: [
      {
        type: "heading",
        content: "O que é o CompostEco?",
      },
      {
        type: "paragraph",
        content:
          "O CompostEco é meu primeiro projeto semestral em grupo na São Paulo Tech School, desenvolvido em uma equipe de 6 integrantes. O projeto consistiu no desenvolvimento de uma solução IoT para monitoramento em tempo real de composteiras de vermicompostagem. O sistema captura temperatura e umidade via sensores DHT11 conectados a um Arduino UNO, transmite os dados para um banco de dados MySQL e os exibe em uma dashboard web interativa com gráficos e alertas automáticos.",
      },
      {
        type: "paragraph",
        content:
          "O projeto nasceu de um problema real do agronegócio brasileiro: minhocas são extremamente sensíveis a variações de temperatura e umidade, e sem monitoramento contínuo, o processo de vermicompostagem se torna ineficiente ou inviável. A CompostEco resolve esse problema com uma interface web acessível e dados em tempo real para tomada de decisão do produtor.",
      },
      {
        type: "paragraph",
        content:
          "A arquitetura é dividida em três camadas: o hardware (Arduino UNO R3 + sensor DHT11 + protoboard) que atua em conjunto com o backend que envia os dados capturados ao banco de dados, o backend web que é executado na mesma máquina do MySQL Server, em Node.js com Express seguindo o padrão MVC — com rotas REST organizadas por recurso, controllers e models — e o frontend em HTML, CSS e JavaScript puro com Chart.js para os gráficos de linha.",
      },
      {
        type: "image",
        content: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1781534302/diagrama-tecnico-composteco.excalidraw_v1ldo3.png",
      },
      {
        type: "caption",
        content: "Diagrama técnico do projeto",
      },
      {
        type: "paragraph",
        content:
          "A dashboard conta com painel de visão geral por produtor, tela individual por composteira com KPIs de índice de saúde, taxa de estabilidade, temperatura e umidade atuais, gráficos por hora, dia, semana e mês, histórico de detecções com filtro por período, sistema de alertas com quatro níveis de prioridade (normal, moderada, alta e urgente) e painel administrativo para gestão de composteiras, sensores e códigos de ativação, além do acesso ao BobAI, uma inteligencia arficial (Google Gemini 2.5 Flash) para auxiliar o suporte ao cliente.",
      },
      {
        type: "heading",
        content: "Atuações",
      },
      {
        type: "paragraph",
        content:
          "Dentre minhas principais atuações estão o desenvolvimento do banco de dados, algumas rotas do backend como o sistema de alertas, autenticação de usuário, página de composteira e códigos de ativação, integração com o chatbot, diagrama técnico do projeto, frontend do site institucional e maior parte do dashboard.",
      },
      {
        type: "paragraph",
        content:
          "Além da parte técnica, também tive o papel de Scrum Master, sendo responsável pela condução das dailies, sprint plannings e retrospectivas, ata de reuniões, organização do Trello e do gráfico de Burndown do projeto. Também tive a função de Tech Lead, por mais que a stack do projeto tenha sido determinada pela faculdade, eram tecnologias com as quais eu já possuía experiência prévia, então desempenhei o papel de auxiliar meus colegas de equipe no desenvolvimento de suas tasks.",
      },
      {
        type: "heading",
        content: "Desafios",
      },
      {
        type: "paragraph",
        content:
          "Assim como citei logo acima, meu principal desafio foi o papel de liderança e organização da equipe, responsabilidade que eu nunca havia assumido em uma equipe — especialmente com 6 integrantes. Apesar das dificuldades, acredito que eu tenha conseguido desempenhar um bom papel e essa experiência foi riquíssima para meu desenvolvimento e amadurecimento profissional.",
      },
      {
        type: "paragraph",
        content:
          "Outro desafio foi o próprio tema do projeto, o qual exigiu uma pesquisa aprofundada sobre o processo de vermicompostagem para entender quais dados seriam relevantes para as métricas do projeto, o desenvolvimento de uma documentação robusta e como apresentá-los de forma clara e útil.",
      },
    ] as const,
  },
  {
    slug: "voltix-energy",
    title: "Voltix Energy",
    summary: "Monitoramento proativo de servidores MDM para concessionárias de energia",
    description:
    "A Voltix é meu segundo projeto semestral em grupo na São Paulo Tech School, desenvolvido com mais 5 colegas. Atuei como Scrum Master e fui responsável pela dashboard individual de observabilidade, com frontend em Tailwind CSS e backend em Java + Spring Boot, incluindo uma integração com o Google Gemini para resumo de logs. O objetivo é monitorar CPU, memória e armazenamento dos servidores que hospedam o MDM de concessionárias de energia e alertar a equipe de TI antes que o sistema fique indisponível.",
    icon: "https://res.cloudinary.com/dhanssgkj/image/upload/v1790210550/Logo.png",
    image: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1796577963/Captura_de_Tela_2026-12-06_a%CC%80s_14.25.47_sc8cke.png",
    repository: "https://github.com/VoltixEnergy",
    tags: [
      {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      {
        name: "Spring Boot",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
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
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-plain.svg",
      },
      {
        name: "Node.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-plain.svg",
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-plain.svg",
      },
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      },
      {
        name: "Amazon Web Services",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg",
      },
      {
        name: "Docker",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-plain.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-plain.svg",
      },
    ],
    date: "Agosto, 2026 - Dezembro, 2026",
    theme: "#475569",
    filters: ["Fullstack", "Web"],
    content: [
      {
        type: "heading",
        content: "O que é a Voltix?",
      },
      {
        type: "paragraph",
        content:
          "A Voltix é meu segundo projeto semestral em grupo na São Paulo Tech School, desenvolvido em uma equipe de 6 integrantes. O projeto é uma plataforma de monitoramento proativo dos recursos de hardware (CPU, memória, armazenamento e rede) dos servidores que hospedam o MDM (Meter Data Management), o sistema central das concessionárias de energia elétrica responsável por receber, validar e preparar para o faturamento as telemetrias dos medidores inteligentes.",
      },
      {
        type: "paragraph",
        content:
          "O projeto nasceu de um problema real do setor elétrico: os medidores inteligentes enviam telemetrias a cada 5 minutos, e em grandes distribuidoras a volumetria passa de 2 bilhões de leituras por dia. Essa carga ininterrupta sobrecarrega os servidores do MDM de forma silenciosa, e uma indisponibilidade gera faturas estimadas e incorretas, multas de órgãos como ANEEL, DECON e PROCON e danos à imagem da empresa. Em um cenário hipotético calculado na documentação, o prejuízo chegava a cerca de R$ 94 milhões. A Voltix atua antes da falha, dando visibilidade em tempo real e alertando a equipe de TI e o NOC.",
      },
      {
        type: "paragraph",
        content:
          "A arquitetura é distribuída em nuvem: um Data Collector em Python roda em cada servidor monitorado e envia as métricas para um data lake no AWS S3, organizado em camadas bronze, silver e gold e tratado por ETLs em AWS Lambda. O banco de dados MySQL roda em uma instância EC2 dedicada, e as aplicações rodam em containers Docker: o servidor web, o backend de observabilidade em Spring Boot e o serviço de envio de alertas em Java.",
      },
      {
        type: "image",
        content: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1796577713/technical-diagram-voltix_a8606v.svg",
      },
      {
        type: "caption",
        content: "Diagrama de solução técnica do projeto",
      },
      {
        type: "paragraph",
        content:
          "Para validar o fluxo completo, a equipe desenvolveu uma simulação do ambiente de uma concessionária, composta por duas aplicações: um servidor MDM em Java e um relógio inteligente em Python. O relógio inteligente simula os medidores enviando telemetrias continuamente, e o servidor MDM simula exatamente o que um MDM de verdade faz: recebe e processa essas leituras emitindo logs a cada etapa. Como consequência da própria execução, a simulação força o hardware da máquina, gerando picos reais de CPU, memória e disco que alimentam o monitoramento e os alertas da Voltix.",
      },
      {
        type: "paragraph",
        content:
          "A segurança foi uma preocupação desde o início. As senhas são armazenadas com hash BCrypt, os identificadores utilizam UUID no lugar de IDs sequenciais previsíveis, e a autenticação é feita com JWT armazenado em cookies HttpOnly, que não ficam acessíveis ao JavaScript do navegador e reduzem o risco de roubo de token em ataques de XSS.",
      },
      {
        type: "paragraph",
        content:
          "O sistema dispara alertas automáticos quando CPU, memória ou armazenamento ficam acima de 80% (alerta médio) ou 90% (alerta crítico) por 2 minutos contínuos, criando chamados no Jira e notificando via Slack. Os dados são exibidos em uma dashboard web responsiva, atualizada em intervalos de no máximo 15 minutos, com controle de acesso por níveis de permissão (RBAC) que vão do administrador da plataforma ao analista NOC. A solução também gera relatórios em PDF a partir dos alertas registrados.",
      },
      {
        type: "heading",
        content: "Dashboard de Observabilidade",
      },
      {
        type: "paragraph",
        content:
          "Além da parte em grupo, o projeto teve uma dashboard individual de cada integrante, cada uma explorando os dados coletados sob uma perspectiva diferente. A minha foi a de observabilidade, pensada para o perfil de uma engenheira de software que precisa de logs, métricas e eventos consolidados em um único painel para identificar a origem de problemas antes que afetem a operação.",
      },
      {
        type: "image",
        content: "https://res.cloudinary.com/dtvc1ejqk/image/upload/v1796578315/Captura_de_Tela_2026-12-06_a%CC%80s_14.30.54_rlxxwy.png",
      },
      {
        type: "caption",
        content: "Screenshot da Dashboard de Observabilidade",
      },
      {
        type: "paragraph",
        content:
          "Diferente das métricas de hardware, que alimentam as dashboards de todo o grupo, os logs seriam utilizados apenas pela minha dashboard. Por isso, fui responsável por todo o ciclo desse dado: a coleta dos logs emitidos pela simulação do MDM, o tratamento das informações, o backend que as expõe e o frontend que as apresenta.",
      },
      {
        type: "paragraph",
        content:
          "O frontend foi construído com Tailwind CSS e o backend em Java com Spring Boot, rodando em container Docker na infraestrutura da solução. No backend, estruturei o código com Domain-Driven Design, princípios SOLID e Clean Architecture, separando as regras de negócio do domínio das camadas de infraestrutura e de apresentação, o que mantém o código organizado, testável e preparado para evoluir.",
      },
      {
        type: "paragraph",
        content:
          "O diferencial da dashboard é a integração com a API do Google Gemini, que recebe os logs coletados e devolve um resumo em linguagem natural, reduzindo o tempo de triagem de quem precisaria ler grandes volumes de log manualmente.",
      },
      {
        type: "heading",
        content: "Liderança como Scrum Master",
      },
      {
        type: "paragraph",
        content:
          "Assim como no CompostEco, assumi o papel de Scrum Master, agora com mais bagagem e uma equipe com entregas mais complexas. Fui responsável por conduzir as dailies, sprint plannings, reviews e retrospectivas, registrar as atas das reuniões e acompanhar o progresso das sprints no Planner, organizado em Kanban com colunas de a fazer, em andamento, em revisão e concluído, além de espaços dedicados a dailies, reuniões e documentação.",
      },
      {
        type: "paragraph",
        content:
          "Esse foi o projeto em que mais exercitei a ideia de que Scrum Master não é chefe, e sim alguém que protege o ritmo da equipe e remove impedimentos. Na prática, isso significou manter todos alinhados sobre o que cada um estava entregando, identificar cedo quem estava travado e ajudar a destravar, e equilibrar a minha própria carga entre acompanhar a equipe e desenvolver a minha dashboard e as minhas tasks.",
      },
      {
        type: "heading",
        content: "Desafios",
      },
      {
        type: "paragraph",
        content:
          "O principal desafio foi conciliar a liderança da equipe com o desenvolvimento da minha parte técnica. Com seis pessoas, cada uma com uma dashboard individual, mas todas dependendo da mesma infraestrutura de coleta, data lake e banco de dados, era essencial manter a comunicação clara para que as entregas individuais convergissem em uma solução coesa.",
      },
      {
        type: "paragraph",
        content:
          "No lado técnico, o projeto me levou a trabalhar com Java e Spring Boot, aplicando no ecossistema Java os mesmos princípios de DDD, SOLID e Clean Architecture que uso no NestJS. A integração com o Gemini exigiu pensar em como tratar os logs e estruturar o prompt para que o resumo fosse realmente útil para quem faz a análise.",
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
    description:
      "O Short Summary permite ao usuário visualizar um resumo do vídeo sem precisar assisti-lo, utilizando inteligência artificial para extrair o texto e criar o resumo. Essa foi minha primeira experiência com Express, a qual me proporcionou muitos aprendizados sobre NodeJS.",
    link: "https://short-summary.onrender.com",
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
    ] as const,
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
