import { Shield, MapPin, Flag } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import sponsorImg from "@/assets/sponsor mco.jpeg";

const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <AnimatedSection>
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-black mb-3 sm:mb-4 px-4">
                L'Histoire du MCO
              </h2>
              <div className="w-20 sm:w-24 h-1 bg-primary mx-auto"></div>
            </div>
          </AnimatedSection>

          {/* Sponsor removed (moved to Actualités) */}

          {/* Content Grid */}
          <div className="grid md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-12 md:mb-16">
            {/* History Card */}
            <AnimatedSection delay={0.1}>
              <div className="bg-black shadow-card rounded-xl p-5 sm:p-6 md:p-8 hover:shadow-red transition-smooth h-full border border-white/10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                  <Shield className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-oswald font-bold text-white mb-3 sm:mb-4">
                  Notre Histoire
                </h3>
                <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                  Fondé le 14 mai 1946 à Oran, le Mouloudia Club Oranais est l'un des clubs historiques
                  du football algérien. Avec 4 titres de champion national et de multiples coupes, le MCO
                  incarne la passion et la fierté de l'Ouest algérien depuis près de 80 ans.
                </p>
              </div>
            </AnimatedSection>

            {/* Location Card */}
            <AnimatedSection delay={0.2}>
              <div className="bg-black shadow-card rounded-xl p-5 sm:p-6 md:p-8 hover:shadow-red transition-smooth h-full border border-white/10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                  <MapPin className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-oswald font-bold text-white mb-3 sm:mb-4">
                  Oran, Notre Ville
                </h3>
                <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                  Enraciné dans la ville portuaire d'Oran, le MCO représente la fierté de l'Ouest algérien.
                  Le club symbolise l'identité et la passion sportive de toute une région.
                </p>
              </div>
            </AnimatedSection>

            {/* Colors Card */}
            <AnimatedSection delay={0.3}>
              <div className="bg-black shadow-card rounded-xl p-5 sm:p-6 md:p-8 hover:shadow-red transition-smooth h-full border border-white/10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                  <Flag className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                </div>
                <h3 className="text-xl sm:text-2xl font-oswald font-bold text-white mb-3 sm:mb-4">
                  Rouge et Blanc
                </h3>
                <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                  Les couleurs emblématiques du MCO. Le rouge symbolise la passion et le courage,
                  tandis que le blanc représente la pureté et l'honneur du club.
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Logo Symbolism */}
          <AnimatedSection delay={0.4}>
            <div className="bg-black rounded-xl p-6 sm:p-8 md:p-12 text-center border border-white/10">
              <h3 className="text-2xl sm:text-3xl font-oswald font-bold text-white mb-4 sm:mb-6 px-4">
                Des Légendes Immortelles
              </h3>
              <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4">
                Le MCO a vu naître des légendes du football algérien : Abdelhafid Tasfaout, Abdelkader Fréha,
                Tahar Chérif El-Ouazzani, Ali Meçabih et Moulay Haddou ont marqué l'histoire du club.
                Leur talent et leur dévouement ont porté les couleurs rouge et blanc vers les sommets.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
