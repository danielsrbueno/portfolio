import { InteractiveHoverButton } from "../magicui/interactive-hover-button";
import { SpinningText } from "../magicui/spinning-text";
import AnimatedContent from "../reactbits/AnimatedContent";
import Beams from "../reactbits/Beams";
import Magnet from "../ui/magnetic-button";
import ContactDrawer from "./contact-drawer";

export default function InviteCard({className}: {className?: string}) {
  return (
    <AnimatedContent delay={0.9} distance={100}>
      <section className={`py-20 rounded-2xl h-[40rem] max-w-6xl max-sm:h-[50rem] relative w-11/12 sm:w-10/12 mx-auto ${className}`}>
        <SpinningText duration={20} radius={7} className="w-8 font-mono translate-3.5 md:translate-4 md:w-10">Open to Work • Open to Work •</SpinningText>
        <div className="relative w-full h-full overflow-hidden rounded-2xl">
          <Beams
            beamWidth={4}
            beamHeight={25}
            beamNumber={10}
            lightColor="#fb7185"
            speed={2.3}
            scale={0.2}
            rotation={145}
          />
        </div>
        <div className="mx-auto h-min bg-black/20 backdrop-blur-md max-sm:w-[90%] max-lg:w-[80%] rounded-xl text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-6 lg:text-3xl">
            Entre em contato comigo!
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
            Quer que eu desenvolva um projeto para você ou sua empresa? Ou talvez queira apenas bater um papo sobre tecnologia e inovação? Fique à vontade para entrar em contato comigo. Gosto conhecer novas pessoas e discutir ideias interessantes!
          </p>
          <div className="flex items-center justify-center p-8">
            <Magnet magnetStrength={3}>
              <ContactDrawer>
                <InteractiveHoverButton>Vamos conversar</InteractiveHoverButton>
              </ContactDrawer>
            </Magnet>
          </div>
        </div>
      </section>
    </AnimatedContent>
  );
}