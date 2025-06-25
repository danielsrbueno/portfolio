import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full h-20 fixed z-50 mx-auto inset-x-0 flex items-center justify-around bg-linear-to-t from-transparent to-background/25 px-40 text-foreground">
      <div className="">
        <Link href="/">
          <Image 
            src="https://placehold.co/64x64.png" 
            width={64} 
            height={64} 
            className="rounded-xl"
            alt="" 
          />
        </Link>
      </div>
      <div className="flex items-center gap-4 px-6 py-4 rounded-3xl bg-background/25 shadow-md shadow-foreground/40 border-[1px] border-foreground/40 backdrop-blur-md">
        <ul>Navegacao</ul>
        <Link href="/">Projetos</Link>
        <ul>Contato</ul>
      </div>
    </nav>
  );
}