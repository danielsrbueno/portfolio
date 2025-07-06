import Link from "next/link";
import EmailForm from "../form/email-form";
import { Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "../ui/drawer";
import { Github, Linkedin, MessageCircle } from "lucide-react";

export default function ContactDrawer({ children }: { children: React.ReactNode }) {
  return (
    <Drawer >
      <DrawerTrigger asChild>
        {children}
      </DrawerTrigger>
      <DrawerContent className="w-full max-w-2xl mx-auto">
        <DrawerTitle className="text-2xl font-bold w-full flex justify-center gap-4 py-6">
          <Link href="https://github.com/danielsrbueno" title="GitHub" target="_blank">
            <Github className="text-muted-foreground hover:text-accent-foreground cursor-pointer transition-all duration-150"/>
          </Link>
          <Link href="https://linkedin.com/in/danielsrbueno" title="LinkedIn" target="_blank">
            <Linkedin className="text-muted-foreground hover:text-blue-500 cursor-pointer transition-all duration-150"/>
          </Link>
          <Link href="https://api.whatsapp.com/send?phone=5511960538467" title="WhatsApp" target="_blank">
            <MessageCircle className="text-muted-foreground hover:text-lime-500 cursor-pointer transition-all duration-150"/>
          </Link>
        </DrawerTitle>
        <EmailForm />
      </DrawerContent>
    </Drawer>
  )
}