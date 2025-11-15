import { Users, Calendar, MapPin } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import zabanaImg from "@/assets/zabana.jpg";
import miloudHadefiImg from "@/assets/miloud hadefi.jpg";

const Stadium = () => {
  return (
    <section id="stadium" className="py-12 sm:py-16 md:py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <AnimatedSection>
            <div className="text-center mb-10 sm:mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-black mb-3 sm:mb-4 px-4">
                Nos Stades
              </h2>
              <div className="w-20 sm:w-24 h-1 bg-primary mx-auto"></div>
            </div>
          </AnimatedSection>

          {/* Two stadium cards */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Ahmed Zabana */}
            <AnimatedSection delay={0.2}>
              <div className="rounded-xl overflow-hidden shadow-card bg-gradient-to-b from-black/80 to-black/70 border border-white/5">
                <div className="grid md:grid-cols-2 lg:grid-cols-1 items-stretch">
                  <figure className="order-1 md:order-1 overflow-hidden relative group">
                    <img
                      src={zabanaImg}
                      alt="Stade Ahmed Zabana"
                      className="w-full h-56 md:h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 rounded-md lg:rounded-none"
                    />
                    <figcaption className="sr-only">Stade Ahmed Zabana, Oran</figcaption>

                    {/* Hover overlay visible only on large screens */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6 opacity-0 pointer-events-none lg:group-hover:opacity-100 lg:pointer-events-auto transition-opacity duration-500 ease-out flex flex-col justify-center">
                      <div className="transform translate-y-0 transition-transform duration-700 ease-out lg:group-hover:translate-y-8">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-bold text-white mb-2 leading-tight">
                          Stade Ahmed Zabana
                        </h3>
                        <div className="w-16 h-1 bg-primary rounded-sm mb-3" />
                        <p className="text-white/90 text-sm sm:text-base md:text-base leading-relaxed mb-4 max-w-prose">
                          Temple historique du football oranais, le Stade Ahmed Zabana est la maison légendaire du MCO depuis près d’un siècle. Inauguré en 1936, il a accueilli des générations de supporters, des derbies enflammés et des soirées inoubliables où vibrait tout Oran.
                        </p>
                        <div className="grid sm:grid-cols-3 gap-3 mt-2">
                        <div className="flex items-center gap-3 bg-black/70 p-3 rounded-lg border border-white/8">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-white/70">Capacité</p>
                            <p className="text-base font-oswald font-bold text-white">40 000</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-black/70 p-3 rounded-lg border border-white/8">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-white/70">Inauguré</p>
                            <p className="text-base font-oswald font-bold text-white">1936</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-black/70 p-3 rounded-lg border border-white/8">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-white/70">Localisation</p>
                            <p className="text-base font-oswald font-bold text-white">Mdina Jedida, Oran</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    </div>
                  </figure>

                  <div className="p-6 md:p-8 order-2 md:order-2 flex flex-col justify-center lg:hidden">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-bold text-white mb-2 leading-tight">
                      Stade Ahmed Zabana
                    </h3>
                    <div className="w-16 h-1 bg-primary rounded-sm mb-4" />
                    <p className="text-white/90 text-sm sm:text-base md:text-base leading-relaxed mb-4 max-w-prose">
                      Temple historique du football oranais, le Stade Ahmed Zabana est la maison légendaire du MCO depuis près d’un siècle. Inauguré en 1936, il a accueilli des générations de supporters, des derbies enflammés et des soirées inoubliables où vibrait tout Oran. Avec sa capacité d’environ 40 000 places, il reste un symbole majeur du patrimoine sportif oranais. Chaque match au Zabana, c’est l’écho d’une histoire profonde, d’une passion rouge et blanche qui ne s’éteint jamais.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-3 mt-2">
                      <div className="flex items-center gap-3 bg-black/80 p-3 rounded-lg border border-white/8">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-white/70">Capacité</p>
                          <p className="text-base font-oswald font-bold text-white">40 000</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 bg-black/80 p-3 rounded-lg border border-white/8">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-white/70">Inauguré</p>
                          <p className="text-base font-oswald font-bold text-white">1936</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 bg-black/80 p-3 rounded-lg border border-white/8">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-white/70">Localisation</p>
                          <p className="text-base font-oswald font-bold text-white">Mdina Jedida, Oran</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Miloud Hadefi */}
            <AnimatedSection delay={0.25}>
              <div className="rounded-xl overflow-hidden shadow-card bg-gradient-to-b from-black/80 to-black/70 border border-white/5">
                <div className="grid md:grid-cols-2 lg:grid-cols-1 items-stretch">
                  <figure className="order-1 md:order-1 overflow-hidden relative group">
                    <img
                      src={miloudHadefiImg}
                      alt="Stade Miloud Hadefi"
                      className="w-full h-56 md:h-full object-cover object-center transition-transform duration-700 group-hover:scale-110 rounded-md lg:rounded-none"
                    />
                    <figcaption className="sr-only">Stade Miloud Hadefi, Oran</figcaption>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6 opacity-0 pointer-events-none lg:group-hover:opacity-100 lg:pointer-events-auto transition-opacity duration-500 ease-out flex flex-col justify-center">
                      <div className="transform translate-y-0 transition-transform duration-700 ease-out lg:group-hover:translate-y-8">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-bold text-white mb-2 leading-tight">
                          Stade Miloud Hadefi
                        </h3>
                        <div className="w-16 h-1 bg-primary rounded-sm mb-3" />
                        <p className="text-white/90 text-sm sm:text-base md:text-base leading-relaxed mb-4 max-w-prose">
                          Écrin moderne du football algérien, le Stade Miloud Hadefi est l’une des plus belles infrastructures du pays. Inauguré récemment, il se distingue par son immense toit circulaire, son architecture futuriste et une ambiance exceptionnelle lors des grands matchs du MCO.
                        </p>
                        <div className="grid sm:grid-cols-3 gap-3 mt-2">
                        <div className="flex items-center gap-3 bg-black/70 p-3 rounded-lg border border-white/8">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <Users className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-white/70">Capacité</p>
                            <p className="text-base font-oswald font-bold text-white">40 143</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-black/70 p-3 rounded-lg border border-white/8">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-white/70">Inauguré</p>
                            <p className="text-base font-oswald font-bold text-white">2022</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 bg-black/70 p-3 rounded-lg border border-white/8">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-xs text-white/70">Localisation</p>
                            <p className="text-base font-oswald font-bold text-white">Bir El Djir, Oran</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    </div>
                  </figure>

                  <div className="p-6 md:p-8 order-2 md:order-2 flex flex-col justify-center lg:hidden">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-bold text-white mb-2 leading-tight">
                      Stade Miloud Hadefi
                    </h3>
                    <div className="w-16 h-1 bg-primary rounded-sm mb-4" />
                    <p className="text-white/90 text-sm sm:text-base md:text-base leading-relaxed mb-4 max-w-prose">
                      Écrin moderne du football algérien, le Stade Miloud Hadefi est l’une des plus belles infrastructures du pays. Inauguré récemment, il se distingue par son immense toit circulaire, son architecture futuriste et une ambiance exceptionnelle lors des grands matchs du MCO. Avec ses 40 143 places, il offre un confort et une acoustique impressionnante, transformant chaque rencontre en spectacle total. Ce stade est devenu un véritable nouveau foyer pour les supporters oranais, un lieu où se construit l’avenir du club.
                    </p>

                    <div className="grid sm:grid-cols-3 gap-3 mt-2">
                      <div className="flex items-center gap-3 bg-black/80 p-3 rounded-lg border border-white/8">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-white/70">Capacité</p>
                          <p className="text-base font-oswald font-bold text-white">40 143</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 bg-black/80 p-3 rounded-lg border border-white/8">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-white/70">Inauguré</p>
                          <p className="text-base font-oswald font-bold text-white">2022</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 bg-black/80 p-3 rounded-lg border border-white/8">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="text-xs text-white/70">Localisation</p>
                          <p className="text-base font-oswald font-bold text-white">Bir El Djir, Oran</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stadium;
