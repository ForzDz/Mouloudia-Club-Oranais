import { useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const RecentVideos = () => {
  const { ref, isVisible } = useScrollAnimation();

  const videos = [
    {
      id: 1,
      url: "https://www.youtube.com/embed/AEQfs4c8HwY",
      title: "المدرب الجديد غاريدو"
    },
    {
      id: 2,
      url: "https://www.youtube.com/embed/_fiIOFweQEk",
      title: "ظل مواجهة أولمبيك أقبو"
    },
    {
      id: 3,
      url: "https://www.youtube.com/embed/hV1jnKWJlTQ",
      title: "ظل مواجهة أولمبيك أقبو"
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
            Recent Videos
          </h2>
        </motion.div>

        {/* Videos Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
        >
          {videos.map((video, index) => (
            <VideoCard key={video.id} video={video} index={index} isVisible={isVisible} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const VideoCard = ({ video, index, isVisible }: { video: { id: number; url: string; title: string }, index: number, isVisible: boolean }) => {
  const [playing, setPlaying] = useState(false);

  // extract YouTube id from embed url or full url
  const getId = (url: string) => {
    const m = url.match(/embed\/([a-zA-Z0-9_-]+)/) || url.match(/v=([a-zA-Z0-9_-]+)/);
    return m ? m[1] : null;
  };

  const id = getId(video.url);
  const thumb = id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: 0.1 * index }}
      className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-[0_20px_60px_-15px_rgba(227,6,19,0.4)] transition-all duration-500 hover:scale-[1.02]"
    >
      <div className="relative aspect-video bg-black">
        {!playing && thumb ? (
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/50"
            aria-label={`Play ${video.title}`}
          >
            <img src={thumb} alt={video.title} className="w-full h-full object-cover" />
            <div className="absolute z-10 flex items-center justify-center">
              <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </div>
            </div>
          </button>
        ) : (
          <iframe
            src={video.url + (video.url.includes('?') ? '&' : '?') + 'autoplay=1'}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        )}
      </div>
    </motion.div>
  );
};

export default RecentVideos;
