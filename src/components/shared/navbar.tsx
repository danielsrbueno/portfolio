import Link from "next/link";
import Image from "next/image";
import logo from "@public/logos/logo-dark.svg";
import ContactDrawer from "./contact-drawer";

export default function Navbar() {
  return (
    <nav className="w-full h-20 fixed z-50 mx-auto inset-x-0 flex items-center justify-around bg-linear-to-t from-transparent to-background/70 px-40 text-foreground">
      <div className="">
        <Link href="/">
          <Image 
            src={logo}
            width={64} 
            height={64} 
            className="opacity-85 drop-shadow-lg drop-shadow-accent-foreground/20 hover:scale-[1.02] hover:opacity-100 hover:drop-shadow-accent-foreground/40 transition-all duration-300 ease-in-out"
            alt="" 
          />
        </Link>
      </div>
      <div className="flex items-center gap-5 px-5 py-2 rounded-full bg-accent/25 border-[1px] border-foreground/20 backdrop-blur-sm *:aria-selected:text-accent-foreground *:aria-selected:bg-accent-foreground/10 *:aria-selected:rounded-full *:aria-selected:px-5 *:aria-selected:py-2 *:duration-200 *:transition-all">
        <Link className="text-accent-foreground/80 hover:text-accent-foreground" aria-selected href="/">Início</Link>
        <Link className="text-accent-foreground/80 hover:text-accent-foreground" href="/about">Sobre mim</Link>
        <Link className="text-accent-foreground/80 hover:text-accent-foreground" href="/projects">Projetos</Link>
        <ContactDrawer>
          <Link className="bg-accent-foreground/80 text-accent/90 rounded-full px-5 py-2 hover:bg-accent-foreground hover:text-accent" href="/">Contato</Link>
        </ContactDrawer>
      </div>
    </nav>
  );
}