"use client";

import Link from "next/link";
import Image from "next/image";
import logo from "@public/logos/logo-dark.svg";
import ContactDrawer from "./contact-drawer";
import GradualBlur from "../reactbits/GradualBlur/GradualBlur";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Início", width: 54.25, left: 20 },
  { href: "/about", label: "Sobre mim", width: 93.35, left: 86 },
  { href: "/projects", label: "Projetos", width: 74.70, left: 192  },
  { href: "/blog", label: "Blog", width: 48.03, left: 278  },
];

export default function Navbar() {
  const [position, setPosition] = useState({ 
    left: 0,
    width: 0,
  });

  const [currentLink, setCurrentLink] = useState(navLinks[0]);
  const pathname = usePathname();

  useEffect(() => {
    setCurrentLink(navLinks.find(link => link.href === pathname) ?? navLinks[0]);
    setPosition({ left: currentLink?.left || 0, width: currentLink?.width || 0 });
  }, [currentLink?.left, currentLink?.width, pathname])

  
  return (
    <nav className="w-full h-20 fixed z-50 mx-auto inset-x-0 flex items-center justify-around px-40 text-foreground bg-linear-to-t from-transparent to-background/70">
      <GradualBlur
        style={{zIndex: -100}}
        className=""
        target="parent"
        position="top"
        height="5.2rem"
        strength={2}
        divCount={5}
        curve="bezier"
        exponential={true}
        opacity={1}
      />
      <div className="">
        <Link href="/">
          <Image 
            src={logo}
            width={64} 
            height={64} 
            className="opacity-85 drop-shadow-lg drop-shadow-accent-foreground/20 hover:scale-[1.02] hover:opacity-100 hover:drop-shadow-accent-foreground/40 transition-all duration-300 ease-in-out"
            alt="Logo" 
          />
        </Link>
      </div>
      <div 
        className="relative flex items-center gap-3 px-5 py-2"
        onMouseLeave={() => {
          setPosition({ left: currentLink?.left || 0, width: currentLink?.width || 0});
        }}
      >
        {navLinks.map((link) => (
          <Tab key={link.href} href={link.href} setPosition={setPosition}>
            {link.label}
          </Tab>
        ))}

        <Cursor position={position} />
      </div>
      <div>
        <ContactDrawer>
          <Link className="bg-accent-foreground/80 text-accent/90 rounded-full px-5 py-2 hover:bg-accent-foreground hover:text-accent duration-200 transition-all" href="/">Contato</Link>
        </ContactDrawer>
      </div>
    </nav>
  );
}

const Tab = ({ children, href, setPosition }: { children: React.ReactNode; href: string; setPosition: React.Dispatch<React.SetStateAction<{ left: number; width: number }>> }) => {
  const ref = useRef(null);
  return (
    <Link 
      ref={ref}
      onMouseEnter={() => {
        if (!ref.current) return;
        const { width } = (ref.current as HTMLElement).getBoundingClientRect();

        setPosition({ 
          left: (ref.current as HTMLElement).offsetLeft,
          width: width,
        });
        console.log(width, (ref.current as HTMLElement).offsetLeft);

      }}
      className="relative z-10 block text-accent-foreground/80 hover:text-accent-foreground transition-all duration-200 ease-in-out px-2" 
      href={href}
    >{children}</Link>
  )
};

const Cursor = ({ position }: { position: { left: number; width: number } }) => {
  return (
    <motion.span 
      className="absolute z-0 h-8 rounded-full bg-accent-foreground/50" 
      animate={position}
    />
  )
}