import { Newspaper, Calendar } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import sponsorImg from "@/assets/sponsor mco.jpeg";

const News = () => {
  const news = [
    {
      title: "Victoire Écrasante 3-0 au Derby",
      date: "15 Octobre 2025",
      excerpt: "Le MCO domine le derby oranais avec un hat-trick spectaculaire de Mohamed Amine Amoura.",
    },
    {
      title: "Nouveau Record d'Affluence",
      date: "8 Octobre 2025",
      excerpt: "Plus de 38,000 supporters ont rempli le Stade Ahmed Zabana pour encourager les Hamraoua.",
    },
    {
      title: "Qualification en Coupe d'Algérie",
      date: "1 Octobre 2025",
      excerpt: "Le MCO se qualifie brillamment pour les quarts de finale de la Coupe d'Algérie.",
    },
  ];

  return (
    <section id="news" className="py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-4 mb-4">
                <Newspaper className="w-10 h-10 text-primary" />
                <h2 className="text-5xl md:text-6xl font-oswald font-bold text-black">
                  Actualités
                </h2>
              </div>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
          </AnimatedSection>

          {/* Sponsor (Ooredoo) — moved here from About */}
          <AnimatedSection delay={0.2}>
            <div className="bg-black shadow-card rounded-xl p-6 sm:p-8 md:p-10 mb-8 border border-white/10">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-6">
                <div className="w-full md:w-1/3 lg:w-1/3 flex-shrink-0 flex items-center justify-center">
                  <div className="overflow-hidden border-2 border-red-600 rounded-md max-w-[420px] md:max-w-[520px]">
                    <img
                      src={sponsorImg}
                      alt="Ooredoo - Partenaire Officiel du MCO"
                      className="w-full h-[180px] md:h-[260px] object-contain"
                    />
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-oswald font-bold text-white mb-3">
                    Ooredoo, Partenaire Officiel du MCO
                  </h3>
                  <p className="text-white/90 mb-3 leading-relaxed">
                    Ooredoo s’impose comme un partenaire stratégique du Mouloudia Club d’Oran, accompagnant le club dans son développement sportif et institutionnel. Grâce à ce sponsoring, le MCO bénéficie d’un soutien majeur d’un leader des télécommunications en Algérie, renforçant l'ambition du club et contribuant à la modernisation de ses infrastructures.
                  </p>
                  <p className="text-white/70 leading-relaxed">
                    Ce partenariat met en avant une vision commune : promouvoir le football oranais et encourager les performances du MCO sur la scène nationale.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* News Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {news.map((item, index) => (
              <AnimatedSection key={index} delay={0.1 + index * 0.1}>
                <div className="bg-black shadow-card rounded-xl p-6 hover:shadow-red transition-smooth group cursor-pointer h-full border border-white/10">
                  <div className="flex items-center gap-2 text-white/70 mb-4">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{item.date}</span>
                  </div>
                  <h3 className="text-xl font-oswald font-bold text-white mb-3 group-hover:text-primary transition-smooth">
                    {item.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;
