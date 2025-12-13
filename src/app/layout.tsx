import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Navbar from "@/components/shared/navbar";
import SmoothProvider from "@/providers/smooth-provider";

export const metadata: Metadata = {
  title: "Daniel Bueno | Portfolio",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
        <body className={`w-full h-dvh antialiased selection:text-accent selection:bg-accent-foreground`}>
          <Navbar />
          <SmoothProvider>
            {children}
          </SmoothProvider>
          <Toaster richColors />
        </body>
    </html>
  );
}
