import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/shared/navbar";
import { Inter, JetBrains_Mono, Noto_Serif_Display } from "next/font/google";

export const metadata: Metadata = {
  title: {
    default: "Portfólio | Daniel Bueno",
    template: "%s | Daniel Bueno"
  },
  authors: {
    name: "Daniel Bueno",
    url: "danbueno.com"
  },
  description: "Bem-vindo ao meu portfólio! Aqui você encontrará uma seleção dos meus melhores trabalhos e projetos, demonstrando minhas habilidades em desenvolvimento. Sinta-se à vontade para explorar e entrar em contato! - Daniel Bueno, Desevolvedor Full-Stack",
};

const inter = Inter({ subsets: ["latin"] });
const jetBrainsMono = JetBrains_Mono({ subsets: ["latin"] });
const notoSerifDisplay = Noto_Serif_Display({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" className={`${inter.className} ${jetBrainsMono.className} ${notoSerifDisplay.className}`}>
        <body className={`w-full min-h-dvh antialiased selection:text-accent selection:bg-accent-foreground`}>
          <Navbar />
            {children}
          <Toaster richColors />
        </body>
    </html>
  );
}
