"use client";

import { BookOpenText, BriefcaseBusiness, Contact, House, Mail } from "lucide-react";
import { Dock, DockIcon } from "../magicui/dock";
import Link from "next/link"; 
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";
import { Separator } from "../ui/separator";
import ContactDrawer from "./contact-drawer";
import logo from "@public/logos/logo-dark.svg";
import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const dockItems = { 
  home: {
    name: "Início",
    href: "/",
    icon: <House className="size-6 text-accent-foreground" />
  },
  about: {
    name: "Sobre mim",
    href: "/about",
    icon: <Contact className="size-6 text-accent-foreground" />,
  },
  project: {
    name: "Projetos",
    href: "/projects",
    icon: <BriefcaseBusiness className="size-6 text-accent-foreground" />
  },
  blog: {
    name: "Blog",
    href: "/blog",
    icon: <BookOpenText className="size-6 text-accent-foreground" />
  },
}

const NavMobile = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const hour = new Date().getHours();
  const greeting = hour ? hour < 12 ? "Bom dia! 🌅" : hour < 18 ? "Boa tarde! 🍂" : "Boa noite! 🌕" : "Olá! 👋";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: "spring", delay: 1.2, duration: 1.2 }}
    >
      <Dock className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 bg-background/40 lg:invisible mb-4 gap-0">
      { visible && 
        <motion.div 
          initial={{ opacity: 0, y: -10, filter: "blur(20px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 1.5, repeat: 1, repeatType: "reverse", repeatDelay: 0.77 }}
        >
          <span className="font-bold font-mono text-secondary-foreground select-none px-10.5">{greeting}</span>
        </motion.div>
      }
       { !visible && Object.entries(dockItems).map(([key, item]) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: -10, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7 }}
            >
            <DockIcon key={key}>
              <Link href={item.href} scroll={true} aria-label={item.name} className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-12 rounded-full")}>{item.icon}</Link>
            </DockIcon>
          </motion.div>
        ))}
        { !visible && 
          <motion.div
            initial={{ opacity: 0, y: -10, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-1 h-8"
          >
            <Separator orientation="vertical" className="bg-accent-foreground/30 h-full ml-1" />
            <DockIcon className="size-12 rounded-full hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 transition-colors  ">
              <ContactDrawer>
                <Mail className="size-6 text-accent-foreground" />
              </ContactDrawer>
            </DockIcon>
          </motion.div>
        }
      </Dock>
    </motion.div>
  )
}

export function TopIconMobile() {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: 1.2, duration: 1.2 }}
    >
      <Link href="/" className="lg:invisible">
        <Image
          src={logo}
          width={64}
          height={64}
          className="fixed top-2 left-3 z-50 backdrop-blur-xl rounded-lg size-16 p-2 bg-background/60"
          alt="Logo"
        />
      </Link>
    </motion.div>
  )
}

export default NavMobile;