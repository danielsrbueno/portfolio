import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/shared/navbar";
import SmoothProvider from "@/providers/smooth-provider";
import { Inter, JetBrains_Mono, Noto_Serif_Display } from "next/font/google";

export const metadata: Metadata = {
  title: "Daniel Bueno | Portfolio",
  description: "",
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
          <SmoothProvider>
            {children}
          </SmoothProvider>
          <Toaster richColors />
        </body>
    </html>
  );
}
