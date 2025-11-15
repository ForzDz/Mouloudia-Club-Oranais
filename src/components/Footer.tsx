import { Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-black/90 backdrop-blur-sm text-background py-8 sm:py-10 md:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Top Section */}
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-oswald font-bold mb-3 sm:mb-4">MCO</h2>
            <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mb-3 sm:mb-4"></div>
            <p className="text-base sm:text-lg md:text-xl font-oswald uppercase tracking-wider text-background/80 px-4">
              Rouge et Blanc pour toujours
            </p>
          </div>

          {/* Social Links Section */}
          <div className="mb-8 sm:mb-10 md:mb-12">
            <h4 className="text-2xl sm:text-3xl font-oswald font-bold text-white mb-6 sm:mb-8 text-center px-4">
              Rejoignez la Communauté
            </h4>
            <div className="flex justify-center gap-3 sm:gap-4 md:gap-6 flex-wrap px-4">
              <Button
                size="lg"
                variant="social"
                className="gap-2 sm:gap-3 font-semibold text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
                asChild
              >
                <a href="https://www.facebook.com/mcoranclub" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-6 h-6" />
                  Facebook
                </a>
              </Button>
              <Button
                size="lg"
                variant="social"
                className="gap-2 sm:gap-3 font-semibold text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
                asChild
              >
                <a href="https://www.instagram.com/mcoran.official" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-6 h-6" />
                  Instagram
                </a>
              </Button>
              <Button
                size="lg"
                variant="social"
                className="gap-2 sm:gap-3 font-semibold text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
                asChild
              >
                <a href="https://www.tiktok.com/@mcoran.official" target="_blank" rel="noopener noreferrer">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                  TikTok
                </a>
              </Button>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-background/20 pt-6 sm:pt-8 text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4 px-4">
              <p className="text-background/60 text-sm sm:text-base">
                © 2025 Mouloudia Club Oranais
              </p>
              <span className="hidden md:inline text-background/40">•</span>
              <p className="text-background/60 text-sm sm:text-base">
                Fondé en <span className="text-primary font-bold">1946</span>
              </p>
              <span className="hidden md:inline text-background/40">•</span>
              <p className="text-background/60 text-sm sm:text-base">
                Oran, Algérie
              </p>
            </div>
            <p className="text-xs sm:text-sm text-background/40 px-4">
              Site web non-officiel créé par un fan pour célébrer l'histoire et la passion du MCO
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
