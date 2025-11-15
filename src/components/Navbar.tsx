import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import mcoLogo from "@/assets/mco-logo.png";
import { Menu, X } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false); // Close mobile menu after clicking
  };

  // Scroll to section after navigation from another page
  useEffect(() => {
    if (pendingScrollId && isHomePage) {
      // Attendre que le DOM soit complètement chargé
      const timer = setTimeout(() => {
        scrollToSection(pendingScrollId);
        setPendingScrollId(null);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [pendingScrollId, isHomePage]);

  // Scroll to section after navigation with hash
  useEffect(() => {
    if (location.hash && isHomePage) {
      const id = location.hash.substring(1);
      // Attendre que le DOM soit complètement chargé
      const timer = setTimeout(() => {
        scrollToSection(id);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash, isHomePage]);

  const handleSectionClick = (id: string) => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      // Si on est déjà sur la page d'accueil, on scroll directement
      scrollToSection(id);
    } else {
      // Si on est sur une autre page, on redirige vers la page d'accueil
      setPendingScrollId(id);
      navigate("/");
    }
  };

  const navItems = [
    { label: "Histoire", id: "about" },
    { label: "Notre Stade", id: "stadium" },
    { label: "Équipe", id: "team" },
    { label: "Les Hamraouas", id: "fans" },
    { label: "Actualités", id: "news" },
    { label: "Galerie", id: "gallery" },
    { label: "Palmarès", id: "palmares", route: true, url: "/palmares" },
    { label: "Classement", id: "classement", external: true, url: "https://www.footmercato.net/algerie/ligue-1/classement" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/60 backdrop-blur-lg shadow-lg border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 hover:opacity-80 transition-smooth group"
          >
            <img 
              src={mcoLogo} 
              alt="MCO Logo" 
              className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain"
            />
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              if (item.external) {
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative text-white/90 hover:text-white px-3 lg:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-white/10 text-sm lg:text-base group"
                  >
                    <span className="relative z-10">{item.label}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </a>
                );
              }
              
              if (item.route) {
                return (
                  <Link
                    key={item.id}
                    to={item.url!}
                    className="relative text-white/90 hover:text-white px-3 lg:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-white/10 text-sm lg:text-base group"
                  >
                    <span className="relative z-10">{item.label}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                  </Link>
                );
              }
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleSectionClick(item.id)}
                  className="relative text-white/90 hover:text-white px-3 lg:px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:bg-white/10 text-sm lg:text-base group"
                >
                  <span className="relative z-10">{item.label}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                </button>
              );
            })}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={isMobileMenuOpen}
                className="md:hidden text-white p-3 hover:bg-white/10 rounded-lg transition-smooth"
              >
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="w-[280px] sm:w-[300px] bg-black/95 backdrop-blur-xl border-l border-white/10"
            >
              <SheetHeader className="relative border-b border-white/10 pb-3 sm:pb-4">
                <SheetTitle className="flex items-center gap-2 sm:gap-3">
                  <img 
                    src={mcoLogo} 
                    alt="MCO Logo" 
                    className="h-10 sm:h-12 w-auto object-contain"
                  />
                  <span className="text-white font-oswald text-lg sm:text-xl">MCO</span>
                </SheetTitle>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Fermer le menu"
                  className="absolute top-3 right-3 text-white p-2 rounded-md hover:bg-white/10 md:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </SheetHeader>
              
              <nav className="flex flex-col gap-1 sm:gap-2 mt-6 sm:mt-8">
                {navItems.map((item) => {
                  if (item.external) {
                    return (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-white/90 hover:text-white hover:bg-white/10 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg font-medium transition-smooth text-sm sm:text-base"
                      >
                        {item.label}
                      </a>
                    );
                  }
                  
                  if (item.route) {
                    return (
                      <Link
                        key={item.id}
                        to={item.url!}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-white/90 hover:text-white hover:bg-white/10 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg font-medium transition-smooth text-sm sm:text-base"
                      >
                        {item.label}
                      </Link>
                    );
                  }
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSectionClick(item.id)}
                      className="text-left text-white/90 hover:text-white hover:bg-white/10 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg font-medium transition-smooth text-sm sm:text-base"
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
