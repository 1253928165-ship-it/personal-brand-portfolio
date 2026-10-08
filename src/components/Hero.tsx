import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 80]);
  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-screen w-full flex items-start overflow-hidden bg-black"
    >
      <motion.div style={{ scale, opacity }} className="absolute inset-0">
        <img
          src="/bg-hero.png"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/85" />
      </motion.div>

      <div className="relative z-10 w-full px-6 md:px-16 pt-48 md:pt-56 pb-20">
        <motion.div style={{ y, opacity }} className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ filter: "blur(8px)", opacity: 0, y: 40 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            className="text-amber-400 text-8xl md:text-[11rem] font-semibold leading-[1.12] tracking-[-0.02em] cursor-default select-none"
            whileHover={{
              textShadow: [
                "0 0 7px rgba(251,191,36,0.5)",
                "0 0 14px rgba(245,158,11,0.6)",
                "0 0 28px rgba(245,158,11,0.5)",
                "0 0 50px rgba(249,115,22,0.35)",
                "0 0 80px rgba(249,115,22,0.2)",
                "0 0 100px rgba(234,88,12,0.12)",
              ].join(", "),
              scale: 1.02,
            }}
            transition={{
              default: { duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.35 },
              scale: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
              textShadow: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            我是谢泓飞
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{
              y: -6,
              textShadow: "0 0 12px rgba(255,255,255,0.85), 0 0 30px rgba(255,255,255,0.6), 0 0 60px rgba(255,255,255,0.35), 0 0 100px rgba(255,255,255,0.18)",
            }}
            transition={{
              default: { duration: 1.0, delay: 0.7, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              textShadow: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
            }}
            className="text-white/90 text-3xl md:text-5xl font-medium tracking-[0.15em] mt-6 cursor-default"
          >
            一名想要成为哲学家的创作者
          </motion.p>
        </motion.div>
      </div>

      <motion.p
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-16 left-0 right-0 z-10 text-center text-amber-100/40 text-xl md:text-2xl leading-relaxed tracking-wide px-6"
      >
        在这里，记录我的所行、所思、所悟
      </motion.p>
    </section>
  );
}
