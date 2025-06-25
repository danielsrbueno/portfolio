import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dan Bueno | Portfolio",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={`w-full h-dvh antialiased`}>
        {children}
      </body>
    </html>
  );
}
