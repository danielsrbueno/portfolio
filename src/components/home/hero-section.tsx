"use client"

import { AuroraText } from "../magicui/aurora-text";
import { InteractiveHoverButton } from "../magicui/interactive-hover-button";
import AnimatedContent from "../reactbits/AnimatedContent";
import Particles from "../reactbits/Particles";
import ShinyText from "../reactbits/ShinyText";
import ContactDrawer from "../shared/contact-drawer";
import CopyButton from "./copy-button";

export default function HeroSection () {
  const now = new Date()
  let yearsOld = now.getFullYear() - 2007
  
  if (now.getMonth() < 7)
    yearsOld--

  return (
    <section className="w-full h-dvh relative flex flex-col justify-center items-center z-10 max-w-6xl max-sm:px-4 max-xl:px-2 2xl:max-w-7xl mx-auto max-md:max-w-dvw">
      <div className="absolute inset-0 min-w-full min-h-full -z-0">
        <Particles
          className="min-w-full h-screen"
          speed={0.05}
          particleHoverFactor={0.2}
          particleCount={300}
          cameraDistance={80}
          particleSpread={15}
          alphaParticles
          moveParticlesOnHover
        />
      </div>
      <div className="w-full flex flex-1 flex-col justify-center items-center overflow-x-hidden">
        <AnimatedContent delay={0.5} className="flex flex-col justify-center items-center">
          <ShinyText speed={3} text="Seu próximo desenvolvedor" className="w-full text-4xl text-center font-bold overflow-x-hidden select-none sm:text-hero overflow-y-hidden" />
          <AuroraText speed={1.8} className="w-fit text-5xl text-center font-serif font-extrabold italic -mt-1 select-none sm:text-8xl sm:-mt-6">
            FullStack
          </AuroraText>
        </AnimatedContent>
        <AnimatedContent delay={0.7}>
          <p className="w-full text-center text-muted-foreground text-lg font-medium mt-4 select-none sm:text-xl">
            Olá! Sou o Daniel Bueno, tenho {yearsOld} anos, sou desenvolvedor Fullstack
          </p>
        </AnimatedContent>
        <AnimatedContent delay={1.1}>
          <div className="w-full flex justify-center items-center mt-8 gap-2 flex-col sm:gap-8 sm:flex-row">
            <ContactDrawer>
              <InteractiveHoverButton>Vamos conversar</InteractiveHoverButton>
            </ContactDrawer>
            <CopyButton text="contato@danbueno.com" />
          </div>
        </AnimatedContent>
      </div>
    </section>
  )
}