import { Trophy, Medal, Award, Star, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Palmares = () => {
  const championnats = [
    { year: "1970-71", details: "Premier titre de champion d'Algérie" },
    { year: "1974-75", details: "Domination du championnat national" },
    { year: "1978-79", details: "Troisième titre national" },
    { year: "1995-96", details: "Retour au sommet, l'ère dorée" },
  ];

  const coupes = [
    { year: "1975", details: "Première Coupe d'Algérie" },
    { year: "1979", details: "Doublé Championnat-Coupe" },
    { year: "1985", details: "Triomphe en finale" },
    { year: "1996", details: "Coupe d'Algérie historique" },
  ];

  const autresTitres = [
    { title: "Coupe de la Ligue", years: ["2000"], icon: Award },
    { title: "Coupe Régionale Ouest", years: ["1968", "1970", "1974"], icon: Medal },
    { title: "Participations Coupe d'Afrique", years: ["1972", "1976", "1980", "1997"], icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Modern Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-black" />
        
        {/* Animated Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
        </div>
        
        {/* Pattern Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] [background-size:40px_40px]" />
        
        <div className="container mx-auto px-4 relative z-10 pt-20 sm:pt-24">
          <AnimatedSection>
            <Link 
              to="/"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-8 sm:mb-12 transition-smooth group font-medium text-sm sm:text-base"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
              <span className="hover:underline">Retour à l'accueil</span>
            </Link>
            
            <div className="text-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/50 rounded-full blur-xl animate-pulse" />
                  <Trophy className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-white relative z-10 drop-shadow-2xl" />
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-8xl lg:text-9xl font-oswald font-bold text-white drop-shadow-2xl tracking-tight">
                  Palmarès
                </h1>
              </div>
              
              <p className="text-base sm:text-lg md:text-2xl lg:text-3xl text-white/95 font-light mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
                Plus d'un siècle de gloire et de victoires
              </p>
              
              <div className="flex items-center justify-center gap-2 sm:gap-4 mb-4">
                <div className="w-12 sm:w-16 h-1 bg-white/80 rounded-full"></div>
                <div className="w-16 sm:w-24 h-1 bg-primary rounded-full"></div>
                <div className="w-12 sm:w-16 h-1 bg-white/80 rounded-full"></div>
              </div>
            </div>
          </AnimatedSection>
        </div>
        
        {/* Bottom Wave Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 md:py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16 md:space-y-24">
            
            {/* Championnats d'Algérie */}
            <AnimatedSection>
              <div className="text-center mb-8 sm:mb-12">
                <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 bg-black border-2 border-primary px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6">
                  <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  <h2 className="text-2xl sm:text-3xl md:text-5xl font-oswald font-bold text-white text-center">
                    Championnats Nationaux
                  </h2>
                </div>
                <p className="text-white text-base sm:text-lg">4 Titres de Champion d'Algérie</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                {championnats.map((titre, index) => (
                  <AnimatedSection key={index} delay={0.1 + index * 0.1}>
                    <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-black border-2 border-primary/50 p-4 sm:p-6 md:p-8 hover:border-primary transition-smooth hover:shadow-glow">
                      <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-smooth" />
                      
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                          <div className="bg-primary/20 p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl">
                            <Trophy className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                          </div>
                          <div>
                            <div className="text-3xl sm:text-4xl md:text-5xl font-oswald font-bold text-white">
                              {titre.year}
                            </div>
                          </div>
                        </div>
                        <p className="text-white text-sm sm:text-base md:text-lg font-medium">
                          {titre.details}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* Coupes d'Algérie */}
            <AnimatedSection delay={0.2}>
              <div className="text-center mb-8 sm:mb-12">
                <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 bg-black border-2 border-primary px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6">
                  <Award className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  <h2 className="text-2xl sm:text-3xl md:text-5xl font-oswald font-bold text-white text-center">
                    Coupes d'Algérie
                  </h2>
                </div>
                <p className="text-white text-base sm:text-lg">4 Victoires en Coupe Nationale</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                {coupes.map((coupe, index) => (
                  <AnimatedSection key={index} delay={0.1 + index * 0.1}>
                    <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-black border-2 border-primary/50 p-4 sm:p-6 md:p-8 hover:border-primary transition-smooth hover:shadow-glow">
                      <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-smooth" />
                      
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                          <div className="bg-white/10 p-2 sm:p-3 md:p-4 rounded-lg sm:rounded-xl">
                            <Award className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary" />
                          </div>
                          <div>
                            <div className="text-3xl sm:text-4xl md:text-5xl font-oswald font-bold text-white">
                              {coupe.year}
                            </div>
                          </div>
                        </div>
                        <p className="text-white text-sm sm:text-base md:text-lg font-medium">
                          {coupe.details}
                        </p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </AnimatedSection>

            {/* Autres Titres */}
            <AnimatedSection delay={0.3}>
              <div className="text-center mb-8 sm:mb-12">
                <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-3 bg-black border-2 border-primary px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-4 sm:mb-6">
                  <Medal className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  <h2 className="text-2xl sm:text-3xl md:text-5xl font-oswald font-bold text-white text-center">
                    Autres Distinctions
                  </h2>
                </div>
                <p className="text-white text-base sm:text-lg px-4">Compétitions Régionales & Internationales</p>
              </div>

              <div className="space-y-4 sm:space-y-6">
                {autresTitres.map((titre, index) => {
                  const Icon = titre.icon;
                  return (
                    <AnimatedSection key={index} delay={0.1 + index * 0.1}>
                      <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-black border-2 border-primary/40 p-4 sm:p-6 md:p-8 hover:border-primary transition-smooth hover:shadow-glow">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 sm:gap-6">
                          <div className="bg-primary/20 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl">
                            <Icon className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 text-primary" />
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-oswald font-bold text-white mb-2 sm:mb-3">
                              {titre.title}
                            </h3>
                            <div className="flex flex-wrap gap-2 sm:gap-3">
                              {titre.years.map((year, idx) => (
                                <span 
                                  key={idx}
                                  className="inline-block bg-primary/20 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-sm sm:text-base md:text-lg font-medium border border-primary/30"
                                >
                                  {year}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </AnimatedSection>
                  );
                })}
              </div>
            </AnimatedSection>

            {/* Stats Summary */}
            <AnimatedSection delay={0.4}>
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-black border-2 border-primary p-6 sm:p-8 md:p-12">
                <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-primary/10 rounded-full blur-3xl" />
                
                <div className="relative z-10 text-center">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-bold text-white mb-6 sm:mb-8">
                    Bilan Total
                  </h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                    <div className="space-y-1 sm:space-y-2">
                      <div className="text-4xl sm:text-5xl md:text-6xl font-oswald font-bold text-primary">8</div>
                      <div className="text-white text-sm sm:text-base font-medium">Titres Majeurs</div>
                    </div>
                    <div className="space-y-1 sm:space-y-2">
                      <div className="text-4xl sm:text-5xl md:text-6xl font-oswald font-bold text-primary">4</div>
                      <div className="text-white text-sm sm:text-base font-medium">Championnats</div>
                    </div>
                    <div className="space-y-1 sm:space-y-2">
                      <div className="text-4xl sm:text-5xl md:text-6xl font-oswald font-bold text-primary">4</div>
                      <div className="text-white text-sm sm:text-base font-medium">Coupes</div>
                    </div>
                    <div className="space-y-1 sm:space-y-2">
                      <div className="text-4xl sm:text-5xl md:text-6xl font-oswald font-bold text-primary">78</div>
                      <div className="text-white text-sm sm:text-base font-medium">Années d'Histoire</div>
                    </div>
                  </div>
                  
                  <p className="text-base sm:text-lg md:text-xl text-white mt-6 sm:mt-8 italic px-4">
                    "La gloire du Mouloudia est éternelle"
                  </p>
                </div>
              </div>
            </AnimatedSection>

          </div>
        </div>
      </section>

            {/* Sponsors removed from this page (moved to About section) */}

      <Footer />
    </div>
  );
};

export default Palmares;
