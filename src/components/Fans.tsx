import { Heart } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import fansStadium from "@/assets/fans-celebration.jpg";

const Fans = () => {
  return (
    <section id="fans" className="py-12 sm:py-16 md:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <AnimatedSection>
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-black mb-3 sm:mb-4 px-4">
                Les Hamraouas
              </h2>
              <div className="w-20 sm:w-24 h-1 bg-primary mx-auto"></div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center mb-8 sm:mb-10 md:mb-12">
            {/* Info */}
            <div className="space-y-4 sm:space-y-6">
              <AnimatedSection delay={0.2}>
                <div className="bg-black rounded-xl p-5 sm:p-6 md:p-8 shadow-card border border-white/10">
                  <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
                    <Heart className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-primary flex-shrink-0" />
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-bold text-white">
                      Notre 12ème Homme
                    </h3>
                  </div>
                  
                  <div className="space-y-4 sm:space-y-5">
                    <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed">
                      Les Hamraouas (Les Rouges) sont bien plus que des supporters - ils sont l'âme du MCO.
                      Leur passion inébranlable et leur fidélité sans faille font vibrer le Stade Ahmed Zabana
                      à chaque match.
                    </p>
                    
                    <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed">
                      Connus pour leur ambiance électrique et leurs chants légendaires, les Hamraouas
                      incarnent l'esprit combatif et la fierté oranaise. Ils suivent leur équipe dans
                      les bons comme dans les mauvais moments.
                    </p>
                  </div>

                  {/* Hashtags */}
                  <div className="flex flex-wrap gap-2 sm:gap-3 pt-4 sm:pt-5 md:pt-6">
                    {["#MCO", "#Oran", "#Hamraoua", "#1917", "#RougeEtBlanc"].map((tag) => (
                      <span
                        key={tag}
                        className="bg-primary/20 text-primary px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium border border-primary/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Image */}
            <AnimatedSection delay={0.3}>
              <div className="rounded-xl overflow-hidden shadow-card">
                <img
                  src={fansStadium}
                  alt="Les Hamraouas - Supporters du MCO au Stade"
                  className="w-full h-full object-cover hover:scale-105 transition-smooth"
                />
              </div>
            </AnimatedSection>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Fans;
