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
  { href: "/", label: "Início", width: 56.234375, left: 20 },
  { href: "/about", label: "Sobre mim", width: 97.15625, left: 88 },
  { href: "/projects", label: "Projetos", width: 77.890625, left: 197  },
  { href: "/blog", label: "Blog", width: 49.75, left: 287  },
];

export default function NavbarDesktop() {
  const [position, setPosition] = useState({ 
    left: 0,
    width: 0,
  });

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const hour = new Date().getHours();
  const greeting = hour ? hour < 12 ? "Bom dia! 🌅" : hour < 18 ? "Boa tarde! 🍂" : "Boa noite! 🌕" : "Olá! 👋";

  const [currentLink, setCurrentLink] = useState(navLinks[0]);
  const pathname = usePathname();
  const firstPath = "/" + pathname.split("/").filter(Boolean)[0];

  useEffect(() => {
    setCurrentLink(navLinks.find(link => link.href === firstPath) ?? navLinks[0]);
    setPosition({ left: currentLink?.left || 0, width: currentLink?.width || 0 });
  }, [currentLink?.left, currentLink?.width, firstPath]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.7 }}
      className="w-full h-20 fixed z-50 mx-auto inset-x-0 flex items-center justify-around px-40 text-foreground bg-linear-to-t from-transparent to-background/70 max-md:invisible"
    >
      <GradualBlur
        style={{ zIndex: -100 }}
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
      {visible && 
        <motion.div 
          initial={{ opacity: 0, y: -10, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 1.3, repeat: 1, repeatType: "reverse", repeatDelay: 0.77 }}
        >
          <span className="text-lg font-bold font-mono text-secondary-foreground select-none">{greeting}</span>
        </motion.div>
      }
      { !visible &&
        <motion.div 
          initial={{ opacity: 0, y: -10, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7 }}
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
        </motion.div>
      }
      <div>
        <ContactDrawer>
          <button className="bg-accent-foreground/80 text-accent/90 rounded-full px-5 py-2 cursor-pointer hover:bg-accent-foreground hover:text-accent duration-200 transition-all max-lg:text-sm">Contato</button>
        </ContactDrawer>
      </div>
    </motion.nav>
  )
}

const Tab = ({ children, href, setPosition }: { children: React.ReactNode; href: string; setPosition: React.Dispatch<React.SetStateAction<{ left: number; width: number }>> }) => {
  const ref = useRef(null);
  return (
    <Link 
      scroll={true}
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
      className="relative z-10 block text-accent-foreground/80 hover:text-accent-foreground transition-all duration-200 ease-in-out px-2 max-lg:text-sm" 
      href={href}
    >{children}</Link>
  )
};

const Cursor = ({ position }: { position: { left: number; width: number } }) => {
  return (
    <motion.span 
      className="absolute z-0 h-9 rounded-full bg-accent-foreground/50" 
      animate={position}
    />
  )
}