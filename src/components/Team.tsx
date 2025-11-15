import { Trophy, Users } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import teamCelebration from "@/assets/équipe.jpg";
import teamHistoric from "@/assets/team-historic.jpg";
import coachPhoto from "@/assets/players/coach.png";
import leonardPhoto from "@/assets/players/leonard.png";
import bezzazPhoto from "@/assets/players/bezzaz.jpg";
import koudriPhoto from "@/assets/players/koudri.jpg";
import bedranePhoto from "@/assets/players/bedrane.jpg";
import draouiPhoto from "@/assets/players/draoui.jpg";
import belkheiterPhoto from "@/assets/players/BELKHEITER.png";
import aoudjanePhoto from "@/assets/players/AOUDJANE.png";
import kerroumPhoto from "@/assets/players/KERROUM.png";
import jubaPhoto from "@/assets/players/JUBA.png";
import alianePhoto from "@/assets/players/AlIANE.png";
import hamraPhoto from "@/assets/players/HAMRA.png";
import moulieyPhoto from "@/assets/players/MOULIEY.png";
import hachoudPhoto from "@/assets/players/HACHOUD.png";
import boukholdaPhoto from "@/assets/players/BOUKHOLDA.png";
import hamidiPhoto from "@/assets/players/hamidi.jpg";
import amouraPhoto from "@/assets/players/amoura.jpg";
import embarakPhoto from "@/assets/players/EMBARAK.png";
import yahiaPhoto from "@/assets/players/yahia.jpg";
import mezianePhoto from "@/assets/players/meziane.jpg";

const Team = () => {
  const players = [
    { name: "Yacine Bezzaz", position: "Gardien", number: "1", photo: bezzazPhoto },
    { name: "Hamza Koudri", position: "Défenseur", number: "4", photo: koudriPhoto },
    { name: "Abdelkader Bedrane", position: "Défenseur", number: "5", photo: bedranePhoto },
    { name: "Zakaria Draoui", position: "Milieu", number: "8", photo: draouiPhoto },
    { name: "Belaid Hamidi", position: "Milieu", number: "10", photo: hamidiPhoto },
    { name: "Mohamed Amine Amoura", position: "Attaquant", number: "9", photo: amouraPhoto },
    { name: "Sidi Ali Yahia", position: "Attaquant", number: "11", photo: yahiaPhoto },
    { name: "Abderrahmane Meziane", position: "Milieu", number: "7", photo: mezianePhoto },
  ];

  const startingXI = [
    { name: "LEONARD", position: "GARDIEN", number: "1", photo: leonardPhoto },
    { name: "HAMRA", position: "DÉFENSEUR", number: "23", photo: hamraPhoto },
    { name: "KERROUM", position: "DÉFENSEUR", number: "24", photo: kerroumPhoto, captain: true },
    { name: "BELKHEITER", position: "DÉFENSEUR", number: "20", photo: belkheiterPhoto },
    { name: "HACHOUD", position: "DÉFENSEUR", number: "10", photo: hachoudPhoto },
    { name: "EMBARAK", position: "MILIEU", number: "6", photo: embarakPhoto },
    { name: "JUBA", position: "MILIEU", number: "8", photo: jubaPhoto },
    { name: "BOUKHOLDA", position: "MILIEU", number: "10", photo: boukholdaPhoto },
    { name: "AlIANE", position: "ATTAQUANT", number: "7", photo: alianePhoto },
    { name: "AOUDJANE", position: "ATTAQUANT", number: "17", photo: aoudjanePhoto },
    { name: "MOULIEY", position: "ATTAQUANT", number: "20", photo: moulieyPhoto },
  ];

  return (
    <section id="team" className="py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <AnimatedSection>
              <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-oswald font-bold text-black mb-4">
                Notre Équipe
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
          </AnimatedSection>

          {/* Team Images */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <AnimatedSection delay={0.2}>
              <div className="rounded-xl overflow-hidden shadow-card hover:shadow-red transition-smooth group relative">
                <img
                  src={teamHistoric}
                  alt="Équipe MCO - 1989"
                  className="w-full h-[300px] object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute left-4 bottom-4 bg-black/60 backdrop-blur-sm rounded-md px-3 py-2 max-w-[88%]">
                  <p className="text-xs text-primary font-oswald font-bold">1989</p>
                  <p className="text-sm text-white/90">Équipe historique de 1989 — une génération qui a forgé l'identité du club, symbole de fierté et de solidarité pour Oran.</p>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="rounded-xl overflow-hidden shadow-card hover:shadow-red transition-smooth group relative">
                <img
                  src={teamCelebration}
                  alt="Équipe MCO - 2025"
                  className="w-full h-[300px] object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute left-4 bottom-4 bg-black/60 backdrop-blur-sm rounded-md px-3 py-2 max-w-[88%]">
                  <p className="text-xs text-primary font-oswald font-bold">2025</p>
                  <p className="text-sm text-white/90">Équipe 2025 — modernité et passion réunies : les Hamraouas d'aujourd'hui, prêts à écrire de nouvelles pages glorieuses.</p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Coach */}
          <AnimatedSection delay={0.4}>
            <div className="bg-black/90 backdrop-blur-sm shadow-card rounded-xl p-8 mb-12">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 overflow-hidden flex items-center justify-center">
                    <Avatar className="w-20 h-20">
                    <AvatarImage src={coachPhoto} alt="Juan Carlos Garrido" className="object-cover object-center" />
                    <AvatarFallback className="bg-primary text-white font-oswald text-xl">JC</AvatarFallback>
                  </Avatar>
                </div>
                <div>
                  <p className="text-sm text-white/70 uppercase tracking-wider mb-1">
                    Entraîneur Principal
                  </p>
                  <h3 className="text-3xl font-oswald font-bold text-white">
                    Juan Carlos Garrido
                  </h3>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Starting XI Grid */}
          <div className="mb-12">
            <AnimatedSection delay={0.5}>
              <div className="flex items-center gap-4 mb-8">
                <Users className="w-8 h-8 text-primary" />
                <h3 className="text-3xl font-oswald font-bold text-white">XI TITULAIRE</h3>
              </div>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {startingXI.map((player, index) => (
                <AnimatedSection key={index} delay={0.6 + index * 0.05}>
                  <div className="bg-black/90 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-primary/50 transition-all group h-full">
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar className="w-20 h-20 group-hover:scale-110 transition-smooth">
                        <AvatarImage src={player.photo} alt={player.name} className="object-cover object-center" />
                        <AvatarFallback className="bg-primary/10 text-white font-oswald text-xl">
                          {player.number}
                        </AvatarFallback>
                      </Avatar>
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-white text-xl font-oswald font-bold">
                          {player.number}
                        </span>
                      </div>
                    </div>
                    <h4 className="font-oswald font-bold text-lg text-white flex items-center gap-2">
                      {player.name}
                      {player.captain && <span className="text-primary text-sm">(C)</span>}
                    </h4>
                    <p className="text-white/70 text-sm uppercase tracking-wide">
                      {player.position}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
