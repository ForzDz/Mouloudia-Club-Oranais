import { useEffect, useRef, useState } from "react";
import { Trophy, Users, Calendar, Award } from "lucide-react";

interface StatItemProps {
  icon: React.ElementType;
  value: number;
  label: string;
  delay?: number;
}

const StatItem = ({ icon: Icon, value, label, delay = 0 }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timeout = setTimeout(() => {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isVisible, value, delay]);

  const circumference = 2 * Math.PI * 60;
  const strokeDashoffset = circumference - (count / 100) * circumference;

  return (
    <div ref={itemRef} className="flex flex-col items-center gap-4 group">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-32 h-32 md:w-40 md:h-40">
          {/* Animated circle progress */}
          <svg className="w-full h-full -rotate-90 transform">
            {/* Background circle - noir */}
            <circle
              cx="50%"
              cy="50%"
              r="60"
              stroke="rgba(0, 0, 0, 0.3)"
              strokeWidth="6"
              fill="none"
            />
            {/* Progress circle - noir */}
            <circle
              cx="50%"
              cy="50%"
              r="60"
              stroke="black"
              strokeWidth="6"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-300 ease-out drop-shadow-[0_0_15px_rgba(0,0,0,0.6)]"
            />
          </svg>
          {/* Icon in center - noir */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon className="w-10 h-10 md:w-12 md:h-12 text-black drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]" strokeWidth={2.5} />
          </div>
        </div>
        <div className="text-center">
          <p className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-2 font-oswald drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
            {count}%
          </p>
          <p className="text-base md:text-lg font-medium text-black">
            {label}
          </p>
        </div>
      </div>
    </div>
  );
};

const Stats = () => {
  return (
    <section id="stats" className="py-20 md:py-32 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 font-oswald">
            MCO en Chiffres
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-6xl mx-auto">
          <StatItem icon={Trophy} value={78} label="Années d'Excellence" delay={0} />
          <StatItem icon={Award} value={4} label="Titres de Champion" delay={100} />
          <StatItem icon={Calendar} value={85} label="Matchs Mémorables" delay={200} />
          <StatItem icon={Users} value={90} label="Supporters Fidèles" delay={300} />
        </div>
      </div>
    </section>
  );
};

export default Stats;
