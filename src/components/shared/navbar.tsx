import logo from "@public/logos/logo-dark.svg";
import NavMobile from "./nav-mobile";
import Link from "next/link";
import Image from "next/image";
import NavbarDesktop from "./nav-desktop";

export default function Navbar() {
  return (
      <>
        <NavbarDesktop />
        <Link href="/" className="md:invisible">
          <Image 
            src={logo}
            width={64} 
            height={64} 
            className="fixed top-2 left-3 z-50 backdrop-blur-xl rounded-lg size-16 p-2 bg-background/60"
            alt="Logo" 
          />
        </Link>
        <NavMobile />
      </>
    );
}
