"use client";

import { BriefcaseBusiness, Contact, House, Mail } from "lucide-react";
import { Dock, DockIcon } from "../magicui/dock";
import Link from "next/link"; 
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";
import { Separator } from "../ui/separator";
import ContactDrawer from "./contact-drawer";
import logo from "@public/logos/logo-dark.svg";
import Image from "next/image";
import { motion } from "framer-motion";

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
}

const NavMobile = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: "spring", delay: 1.5, duration: 1.5 }}
    >
      <Dock className="fixed bottom-0 left-1/2 -translate-x-1/2 z-[9999] bg-background/40 md:invisible mb-4">
        {Object.entries(dockItems).map(([key, item]) => (
          <DockIcon key={key}>
            <Link href={item.href} aria-label={item.name} className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-12 rounded-full")}>{item.icon}</Link>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="bg-accent-foreground/30" />
        <DockIcon className="size-12 rounded-full hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 transition-colors  ">
          <ContactDrawer>
            <Mail className="size-6 text-accent-foreground" />
          </ContactDrawer>
        </DockIcon>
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
      <Link href="/" className="md:invisible">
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