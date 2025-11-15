import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import baydhImage from "@/assets/baydh.jpg";
import cscImage from "@/assets/csc.jpg";
import rouissatImage from "@/assets/rouissat.jpg";

const RecentMatches = () => {
  const { ref: ref1, isVisible: isVisible1 } = useScrollAnimation();
  const { ref: ref2, isVisible: isVisible2 } = useScrollAnimation();
  const { ref: ref3, isVisible: isVisible3 } = useScrollAnimation();

  const matches = [
    {
      id: 1,
      image: baydhImage,
      title: "نهاية المباراة 🔚",
      subtitle: "FULLTIME",
      homeTeam: "مولودية البيض",
      awayTeam: "مولودية وهران",
      homeScore: 0,
      awayScore: 2,
      goals: [
        { player: "عوجان", time: "35'" },
        { player: "كروم", time: "50'" }
      ],
      gameweek: "GAMEWEEK9"
    },
    {
      id: 2,
      image: cscImage,
      title: "نهاية المباراة 🔚",
      subtitle: "FULLTIME",
      homeTeam: "مولودية وهران",
      awayTeam: "النادي الرياضي القسنطيني",
      homeScore: 1,
      awayScore: 0,
      goals: [
        { player: "مولاي", time: "55'" }
      ],
      gameweek: "GAMEWEEK10"
    },
    {
      id: 3,
      image: rouissatImage,
      title: "نهاية المباراة 🔚",
      subtitle: "FULLTIME",
      homeTeam: "نجم الرويسات",
      awayTeam: "مولودية وهران",
      homeScore: 1,
      awayScore: 3,
      goals: [
        { player: "كروم", time: "25'" },
        { player: "عوجان", time: "40'" },
        { player: "مولاي", time: "75'" }
      ],
      gameweek: "GAMEWEEK11"
    }
  ];

  return (
    <section className="py-20 bg-transparent relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-oswald font-bold text-black mb-2">
            🏆 Recent Results
          </h2>
          <p className="text-2xl md:text-3xl font-cairo font-semibold text-primary">
            نتائج المباريات الأخيرة
          </p>
        </motion.div>

        {/* Match Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Match Card 1 */}
          <motion.div
            ref={ref1}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(227,6,19,0.4)] transition-all duration-500 hover:scale-[1.02]"
          >
            <div className="relative h-[500px] md:h-[600px]">
              {/* Background Image */}
              <img
                src={matches[0].image}
                alt="Match vs Mouloudia El Bayadh"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
              
              {/* Game Week Badge */}
              <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-white font-montserrat font-bold text-sm tracking-wider">
                  {matches[0].gameweek}
                </span>
              </div>

              {/* Match Info Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                {/* Score Display */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 text-right">
                      <p className="text-white font-cairo text-base md:text-lg leading-relaxed">
                        {matches[0].homeTeam}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-white font-oswald text-3xl md:text-4xl font-bold">
                        {matches[0].homeScore}
                      </span>
                      <span className="text-white/60 text-xl">-</span>
                      <span className="text-primary font-oswald text-3xl md:text-4xl font-bold drop-shadow-[0_0_10px_rgba(227,6,19,0.8)]">
                        {matches[0].awayScore}
                      </span>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-cairo text-base md:text-lg leading-relaxed">
                        {matches[0].awayTeam}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Goal Scorers */}
                <div className="space-y-2">
                  {matches[0].goals.map((goal, index) => (
                    <div key={index} className="flex items-center justify-center gap-2 text-white/90">
                      <span className="font-cairo text-base md:text-lg">{goal.player}</span>
                      <span className="text-primary text-xl">⚽️</span>
                      <span className="font-montserrat text-sm">{goal.time}</span>
                    </div>
                  ))}
                </div>

                {/* Hashtag */}
                <div className="mt-6 text-center">
                  <span className="text-white/60 font-montserrat text-sm tracking-wider">
                    #MOULOUDIA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Match Card 2 */}
          <motion.div
            ref={ref2}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible2 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(227,6,19,0.4)] transition-all duration-500 hover:scale-[1.02]"
          >
            <div className="relative h-[500px] md:h-[600px]">
              {/* Background Image */}
              <img
                src={matches[1].image}
                alt="Match vs CS Constantine"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
              
              {/* Game Week Badge */}
              <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-white font-montserrat font-bold text-sm tracking-wider">
                  {matches[1].gameweek}
                </span>
              </div>

              {/* Match Info Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                {/* Score Display */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 text-right">
                      <p className="text-white font-cairo text-base md:text-lg leading-relaxed">
                        {matches[1].homeTeam}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-primary font-oswald text-3xl md:text-4xl font-bold drop-shadow-[0_0_10px_rgba(227,6,19,0.8)]">
                        {matches[1].homeScore}
                      </span>
                      <span className="text-white/60 text-xl">-</span>
                      <span className="text-white font-oswald text-3xl md:text-4xl font-bold">
                        {matches[1].awayScore}
                      </span>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-cairo text-base md:text-lg leading-relaxed">
                        {matches[1].awayTeam}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Goal Scorers */}
                <div className="space-y-2">
                  {matches[1].goals.map((goal, index) => (
                    <div key={index} className="flex items-center justify-center gap-2 text-white/90">
                      <span className="font-cairo text-base md:text-lg">{goal.player}</span>
                      <span className="text-primary text-xl">⚽️</span>
                      <span className="font-montserrat text-sm">{goal.time}</span>
                    </div>
                  ))}
                </div>

                {/* Hashtag */}
                <div className="mt-6 text-center">
                  <span className="text-white/60 font-montserrat text-sm tracking-wider">
                    #MOULOUDIA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Match Card 3 */}
          <motion.div
            ref={ref3}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible3 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(227,6,19,0.4)] transition-all duration-500 hover:scale-[1.02]"
          >
            <div className="relative h-[500px] md:h-[600px]">
              {/* Background Image */}
              <img
                src={matches[2].image}
                alt="Match vs Rouissat"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
              
              {/* Game Week Badge */}
              <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-white font-montserrat font-bold text-sm tracking-wider">
                  {matches[2].gameweek}
                </span>
              </div>

              {/* Match Info Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                {/* Score Display */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 text-right">
                      <p className="text-white font-cairo text-base md:text-lg leading-relaxed">
                        {matches[2].homeTeam}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-white font-oswald text-3xl md:text-4xl font-bold">
                        {matches[2].homeScore}
                      </span>
                      <span className="text-white/60 text-xl">-</span>
                      <span className="text-primary font-oswald text-3xl md:text-4xl font-bold drop-shadow-[0_0_10px_rgba(227,6,19,0.8)]">
                        {matches[2].awayScore}
                      </span>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-white font-cairo text-base md:text-lg leading-relaxed">
                        {matches[2].awayTeam}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Goal Scorers */}
                <div className="space-y-2">
                  {matches[2].goals.map((goal, index) => (
                    <div key={index} className="flex items-center justify-center gap-2 text-white/90">
                      <span className="font-cairo text-base md:text-lg">{goal.player}</span>
                      <span className="text-primary text-xl">⚽️</span>
                      <span className="font-montserrat text-sm">{goal.time}</span>
                    </div>
                  ))}
                </div>

                {/* Hashtag */}
                <div className="mt-6 text-center">
                  <span className="text-white/60 font-montserrat text-sm tracking-wider">
                    #MOULOUDIA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RecentMatches;
