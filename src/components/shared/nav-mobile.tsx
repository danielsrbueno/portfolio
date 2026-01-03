import { BriefcaseBusiness, Contact, House, Mail } from "lucide-react";
import { Dock, DockIcon } from "../magicui/dock";
import Link from "next/link"; 
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";
import { Separator } from "../ui/separator";
import ContactDrawer from "./contact-drawer";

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

export default function NavMobile() {
  return (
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
  )
}