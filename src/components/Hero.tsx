import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroStadium from "@/assets/hero-stadium.jpg";

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroStadium}
          alt="Stade Ahmed Zabana - Home of MCO"
          className="w-full h-full object-cover"
          style={{
            objectPosition: "25% 85%"
          }}
        />
        {/* Slightly lighter overlay so content remains readable but visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-30 text-center px-4 sm:px-6 md:px-4 max-w-6xl mx-auto pt-20 sm:pt-24 md:pt-20">
        <motion.div
          className="group transform transition-all duration-300"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.8, 0.25, 1] }}
        >
          {/* MCO Logo/Title */}
          <div className="mb-6 md:mb-8">
            <motion.h1
              className="font-oswald font-bold text-white mb-3 md:mb-4 tracking-tight drop-shadow-[0_12px_30px_rgba(0,0,0,0.85)]"
              style={{ textShadow: "0 6px 40px rgba(0,0,0,0.95), 0 2px 18px rgba(220, 38, 38, 0.45)", lineHeight: 0.85 }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.25, 0.8, 0.25, 1] }}
            >
              <span className="block text-[68px] sm:text-[88px] md:text-[120px] lg:text-[150px]">MCO</span>
            </motion.h1>

            <motion.div
              className="mx-auto mb-4 md:mb-6"
              initial={{ width: 0 }}
              animate={{ width: "45%" }}
              transition={{ duration: 0.9, delay: 0.4 }}
            >
              <div className="h-1 bg-red-600 rounded-full mx-auto w-full max-w-[420px]" />
            </motion.div>

            <motion.p
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-oswald text-white/90 uppercase tracking-wider px-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Mouloudia Club Oranais
            </motion.p>
          </div>

          {/* Motto */}
          <motion.p 
            className="text-base sm:text-lg md:text-2xl text-white/80 mb-8 md:mb-12 font-medium max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            L'âme d'Oran - Rouge et Blanc pour toujours
          </motion.p>

          {/* CTA - restored as requested */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="px-4 flex justify-center"
          >
            <Button
              size="lg"
              onClick={scrollToAbout}
              className="text-base sm:text-lg font-oswald uppercase tracking-wider w-auto mx-auto transform transition duration-200 ease-out hover:scale-105 hover:shadow-2xl active:scale-98 active:shadow-lg"
            >
              Découvrir le Club
            </Button>
          </motion.div>
        </motion.div>
      </div>
          {/* Year Badge - Bottom Left */}
          <motion.div
            className="absolute bottom-8 left-4 sm:bottom-12 sm:left-6 md:bottom-16 md:left-8 z-20"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="px-2 py-1 sm:px-3 sm:py-2">
              <p className="text-white text-lg sm:text-xl md:text-2xl font-oswald font-bold drop-shadow-lg">1917</p>
            </div>
          </motion.div>
      </section>
  );
};

export default Hero;
