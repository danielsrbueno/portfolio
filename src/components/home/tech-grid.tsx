import { Techs } from "@/data/techs";
import Image from "next/image";
import AnimatedContent from "../reactbits/AnimatedContent";

export function TechCardGrid() {
  return (
    <div className="p-10 space-y-8">
      {Techs.map((group, idx) => (
        <AnimatedContent delay={0.4 + idx * 0.3} key={group.category}>
          <h2 className="text-xl text-center font-mono tracking-tighter font-bold mb-3">
            {group.category}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {group.items.map((tech, techIdx) => (
              <AnimatedContent
                key={tech.name}
                delay={0.6 + idx * 0.3 + techIdx * 0.05}
                direction="horizontal"
                ease="power3.out"
                disappearEase="power3.in"
                animateOpacity
                distance={120}
                duration={0.8}
              >
                <div className="flex items-center gap-1.5 bg-secondary/50 shadow px-3 py-2 rounded-xl border border-secondary hover:border-primary hover:scale-[103%] transition-all">
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                  <span className="text-foreground font-mono font-bold tracking-tighter">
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
