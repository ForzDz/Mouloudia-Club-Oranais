import { ImageIcon } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import ultrasForza from "@/assets/ultras-forza-mouloudia.jpg";
import leonesRey from "@/assets/leones-rey-oran.jpg";
import redCastle from "@/assets/red-castle.jpg";

const Gallery = () => {
  const images = [
    { 
      src: ultrasForza, 
      title: "Ultras Forza Mouloudia",
      subtitle: "Curva Nord – Depuis 2014",
      description: "Premier groupe ultra du MCO, symbole de la force, de la fidélité et de la passion oranaise. Toujours présents dans les moments difficiles, ils font vibrer le Zabana avec leurs chants et tifos puissants."
    },
    { 
      src: leonesRey, 
      title: "Leones Rey Oran",
      subtitle: "Curva Sud – Depuis 2009",
      description: "Inspirés du style italien, les Leones Rey Oran incarnent la fierté du lion oranais. Leur slogan « Curva vivrà della nostra passione » symbolise une passion éternelle pour le Mouloudia."
    },
    { 
      src: redCastle, 
      title: "Red Castle",
      subtitle: "Curva Ouest – depuis 2011",
      description: "Fondé en 2011, le Red Castle représente la nouvelle vague des supporters. Connus pour leurs fumigènes rouges et leur ambiance spectaculaire, ils sont la forteresse du MCO."
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-4 mb-4">
                <ImageIcon className="w-10 h-10 text-primary" />
                <h2 className="text-5xl md:text-6xl font-oswald font-bold text-black">
                  Galerie
                </h2>
              </div>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
          </AnimatedSection>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <AnimatedSection key={index} delay={0.1 + index * 0.1}>
                <div className="group relative overflow-hidden rounded-xl shadow-card hover:shadow-glow transition-smooth cursor-pointer">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-smooth"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-smooth">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="inline-block bg-primary text-white px-3 py-1 rounded-full text-sm font-medium mb-2">
                        {image.subtitle}
                      </span>
                      <h3 className="text-white font-oswald text-2xl font-bold mb-2">{image.title}</h3>
                      <p className="text-white/90 text-sm leading-relaxed">{image.description}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Additional Info */}
          <AnimatedSection delay={0.4}>
            <div className="mt-12 text-center">
              <p className="text-white/90 text-lg">
                Plus d'un siècle d'histoire, de passion et de victoires immortalisées en images
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
