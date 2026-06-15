import { Github, Heart, Linkedin, MessageCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logo from "@public/logos/logo-dark.svg";
import { Button } from "../ui/button";
import ContactDrawer from "./contact-drawer";

export default function Footer() {
  const techs = [
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg", 
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-plain.svg", 
    "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  ];
  return (
    <footer className="w-full flex flex-col bg-black/35 pt-4 border-t border-t-accent/20 text-center text-sm text-muted-foreground gap-4 max-md:pb-20" style={{zIndex: 1000}}>
      <div className="w-full flex py-4 justify-evenly items-center md:px-4 lg:px-16 xl:px-20 2xl:px-56 mx-auto border-b border-b-accent/20">
        <div className="w-1/2 flex flex-col px-8 gap-2">
          <Link href={"/"}>
            <Image src={logo} alt="Logo" width={60} height={60} className="opacity-85 drop-shadow-lg drop-shadow-accent-foreground/20 hover:scale-[1.02] hover:opacity-100 hover:drop-shadow-accent-foreground/40 transition-all duration-300 ease-in-out" />
          </Link>
        <p className="flex items-center whitespace-nowrap flex-wrap w-fit max-sm:pb-5">
          Feito com muito
          <Heart color="red" className="mx-1 w-5 h-5" />
          por mim com
          {techs.map((tech, index) => (
            <span key={index} className="flex items-center">
              <Image
                src={tech}
                alt="Tech Icon"
                width={20}
                height={20}
                className="mx-1 inline-block"
              />
              {index !== 2 && index !== 3 ? ", " : index < techs.length - 1 ? " e " : ""}
            </span>
          ))}
          .
        </p>
          <ContactDrawer>
            <Button className="cursor-pointer rounded-full w-40 hover:bg-background hover:text-accent-foreground transition-all hover:ring-2 hover:ring-neutral-800 flex items-center justify-center gap-3">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"/>
                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
              </span>
              Let&apos;s talk!
            </Button>
          </ContactDrawer>
        </div>
        <div className="w-1/4 flex flex-col items-center gap-2 font-mono">
          <h3 className="font-semibold text-sm uppercase font-mono text-secondary-foreground/50">Páginas</h3>
          <div className="flex flex-col gap-1">
            <Link href={"/"} scroll className="hover:text-accent-foreground transition-all duration-150">Início</Link>
            <Link href={"/about"} scroll className="hover:text-accent-foreground transition-all duration-150">Sobre Mim</Link>
            <Link href={"/projects"} scroll className="hover:text-accent-foreground transition-all duration-150">Projetos</Link>
            <Link href={"/blog"} scroll className="hover:text-accent-foreground transition-all duration-150">Blog</Link>
          </div>
        </div>
      </div>
      <div className="py-3 flex justify-evenly items-center">
        <p className="text-xs sm:text-sm">
          &copy; {new Date().getFullYear()} <Link href={"/"} className="text-accent-foreground font-semibold">Daniel Bueno.</Link> Todos os direitos reservados.
        </p>
        <div className="font-bold flex gap-2 px-5 sm:gap-4">
          <Link href="https://github.com/danielsrbueno" title="GitHub" target="_blank">
            <Github className="text-muted-foreground hover:text-accent-foreground cursor-pointer transition-all duration-150 max-sm:size-5"/>
          </Link>
          <Link href="https://linkedin.com/in/danielsrbueno" title="LinkedIn" target="_blank">
            <Linkedin className="text-muted-foreground hover:text-blue-500 cursor-pointer transition-all duration-150 max-sm:size-5"/>
          </Link>
          <Link href="https://api.whatsapp.com/send?phone=5511960538467" title="WhatsApp" target="_blank">
            <MessageCircle className="text-muted-foreground hover:text-lime-500 cursor-pointer transition-all duration-150 max-sm:size-5"/>
          </Link>
        </div>
      </div>
    </footer>
  );
}