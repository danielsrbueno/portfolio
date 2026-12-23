import Image from "next/image";
import { DraggableCardBody, DraggableCardContainer } from "@/components/ui/draggable-card";
import { hobbies } from "@/data/hobbies";
// import { AuroraBackground } from "@/components/ui/aurora-background";
import InviteCard from "@/components/shared/invite-card";
import Footer from "@/components/shared/footer";
import { Timeline } from "@/components/ui/timeline";
import { timelineItems } from "@/data/timeline";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre mim"
}

export default function AboutPage() {
  return (
    <section className="h-full w-full relative">
      {/* <div className=" w-fit h-fit max-w-dvw mx-auto -z-10">
        <AuroraBackground className="bg-background absolute left-0 flex h-full w-full -z-10 opacity-60 contrast-110 saturate-130"><span /></AuroraBackground>
      </div> */}
      <section className="flex flex-col z-10 p-10 pt-32 max-w-6xl max-xl:px-2 2xl:max-w-7xl mx-auto">
        <AnimatedContent>
          <h2 className="text-4xl font-black font-serif italic sm:text-5xl">Minha trajetória</h2>
        </AnimatedContent>
        <Timeline data={timelineItems} />
      </section>
      <AnimatedContent distance={100} className="overflow-x-hidden max-w-dvw">
        <h1 className="text-4xl font-black font-serif italic py-12 text-center mt-4 px-4">Interesses além da tecnologia...</h1>
      </AnimatedContent>
      <AnimatedContent distance={200} delay={0.3}>
        <div className="w-fit max-w-dvw h-[50dvh] md:h-[70dvh] mx-auto max-md:-mt-16 max-md:-pl-32">
          <DraggableCardContainer className="absolute left-0 flex h-full w-full max-w-dvw overflow-hidden">
            {hobbies.map((item) => (
            <DraggableCardBody key={item.title} className={item.className + " scale-60 sm:scale-75 md:scale-90 lg:scale-100 w-56"}>
              <Image
                src={item.image}
                alt={item.title}
                width={320}
                height={320}
                className="pointer-events-none relative z-10 object-cover rounded"
              />
              <h3 className="mt-4 text-center text-2xl font-bold text-neutral-700 dark:text-neutral-300">
                {item.title}
              </h3>
            </DraggableCardBody>
          ))}
          </DraggableCardContainer>
        </div>
      </AnimatedContent>
      <InviteCard className="max-sm:mt-10" />
      <Footer  />
    </section>
  );
}