"use client";

import { TopIconMobile } from "./nav-mobile";
import NavbarDesktop from "./nav-desktop";
import dynamic from "next/dynamic";

const NavMobile = dynamic(() => import("./nav-mobile"), {
  ssr: false,
});

export default function Navbar() {
  return (
      <>
        <NavbarDesktop />
        <TopIconMobile />
        <NavMobile />
      </>
    );
}
