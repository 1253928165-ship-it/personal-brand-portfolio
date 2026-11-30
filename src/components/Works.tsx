import { motion } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ShapeGrid from "./ShapeGrid";

const lifeMoments = [
  { title: "这一刻", image: "/life-1.jpg" },
  { title: "在路上", image: "/life-2.jpg" },
  { title: "微光", image: "/life-3.jpg" },
  { title: "日常", image: "/life-5.jpg" },
  { title: "远方", image: "/life-6.jpg" },
  { title: "定格", image: "/life-7.jpg" },
  { title: "当下", image: "/life-8.jpg" },
  { title: "足迹", image: "/life-9.jpg" },
  { title: "生活", image: "/life-10.jpg" },
];

function LifeCard({
  item,
  index,
}: {
  item: (typeof lifeMoments)[number];
  index: number;
  key?: string | number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="shrink-0 w-[260px] md:w-[340px] snap-start cursor-pointer"
    >
      <motion.div
        whileHover={{ scale: 1.03, y: -4 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
          style={{ transform: hovered ? "scale(1.08)" : "scale(1.03)", transition: "transform 1.2s cubic-bezier(0.22,1,0.36,1)" }}
          loading="lazy"
        />
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 45%)",
            opacity: hovered ? 1 : 0.7,
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h3
            className="text-white text-xl md:text-2xl font-bold tracking-tight transition-all duration-400"
            style={{
              transform: hovered ? "translateY(-4px)" : "translateY(0)",
              textShadow: hovered
                ? "0 0 16px rgba(255,255,255,0.25), 0 0 32px rgba(255,255,255,0.08)"
                : "0 0 0 transparent",
            }}
          >
            {item.title}
          </h3>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Works() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
    return () => el.removeEventListener("scroll", updateScroll);
  }, []);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -400 : 400, behavior: "smooth" });
  };

  return (
    <section id="works" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <ShapeGrid shape="dot" cellSize={64} />
      </div>
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <p className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4">My Life</p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between space-y-6 lg:space-y-0">
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white leading-none">
              我的生活
            </h2>
            <p className="max-w-md text-white/50 text-lg leading-relaxed">
              旅途、音乐、日常——每一个真实的瞬间，组成了现在的我。
            </p>
          </div>
        </motion.div>

        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-none pb-2 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {lifeMoments.map((item, index) => (
              <LifeCard key={item.title} item={item} index={index} />
            ))}
          </div>

          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center transition-all duration-300 hover:shadow-xl hover:scale-105 disabled:opacity-0 disabled:pointer-events-none -translate-x-4"
            disabled={!canScrollLeft}
          >
            <ChevronLeft size={20} className="text-white" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center transition-all duration-300 hover:shadow-xl hover:scale-105 disabled:opacity-0 disabled:pointer-events-none translate-x-4"
            disabled={!canScrollRight}
          >
            <ChevronRight size={20} className="text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}
