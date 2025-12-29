import { Techs } from "@/data/techs";
import Image from "next/image";
import AnimatedContent from "../reactbits/AnimatedContent";

export function TechCardGrid() {
  return (
    <div className="p-4 py-7 space-y-8 w-full sm:p-10">
      {Techs.map((group, idx) => (
        <AnimatedContent delay={0.4 + idx * 0.2} key={group.category}>
          <h2 className="text-xl text-center font-mono tracking-tighter font-bold mb-3">
            {group.category}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {group.items.map((tech) => (
              <AnimatedContent
                key={tech.name}
                delay={0.6 + idx * 0.2}
                direction="horizontal"
                ease="power3.out"
                disappearEase="power3.in"
                animateOpacity
                distance={120}
                duration={0.8}
              >
                <div className="flex items-center gap-1.5 bg-secondary/50 shadow px-2 py-1.5 rounded-lg border border-secondary hover:border-primary hover:scale-[103%] transition-all sm:rounded-xl sm:py-2 sm:px-3">
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    width={20}
                    height={20}
                    className="w-4 h-4 sm:w-5 sm:h-5"
                  />
                  <span className="text-foreground font-mono font-bold tracking-tighter text-sm sm:text-base">
                    {tech.name}
                  </span>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </AnimatedContent>
      ))}
    </div>
  );
}
