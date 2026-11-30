import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Galaxy from "./Galaxy";
import TechText from "./TechText";

// 拼色：每个字一个亮色
const TITLE = "我是谢泓飞";
const TITLE_COLORS = ["#FFFFFF", "#FFFFFF", "#E5CB86", "#E5CB86", "#E5CB86"];

function TitleChar({
  text,
  color,
  fontSize,
  reveal,
}: {
  text: string;
  color: string;
  fontSize: number;
  reveal: "area" | "none";
}) {
  return (
    <TechText
      text={text}
      fontWeight={600}
      fontSize={fontSize}
      reveal={reveal}
      dashLength={4}
      dashGap={2}
      specks={0}
      intro="assemble"
      introDuration={1.4}
      clickKick
      guides={false}
      fontFamily=""
      letterSpacing={-0.05}
      accentColor={color}
      reach={270}
      softness={0.85}
      lineStyle="solid"
      strokeWidth={1.75}
      speed={1.1}
      bounce={0.55}
      selection
      labels={false}
      color={color}
      align="center"
      draggable={false}
      sweep
    />
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const [titleSize, setTitleSize] = useState(() =>
    Math.min(150, Math.max(56, Math.round(window.innerWidth * 0.16)))
  );

  useEffect(() => {
    const onResize = () =>
      setTitleSize(Math.min(150, Math.max(56, Math.round(window.innerWidth * 0.16))));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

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
        <Galaxy
          density={1.3}
          glowIntensity={0.32}
          flareIntensity={1.55}
          starSpeed={1.45}
          mouseRepulsion
          clickWarp
          starColors={["#ffffff", "#ffd9a3", "#a8c8ff"]}
          hueShift={140}
          saturation={0}
          starSize={1}
          twinkleIntensity={0.13}
          speed={1}
          rotationSpeed={0.06}
          layers={6}
          direction="forward"
          repulsionStrength={3.7}
          mouseInteraction
          intro
          lightMode={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/85" />
      </motion.div>

      <div className="relative z-10 w-full px-6 md:px-16 pt-48 md:pt-56 pb-20">
        <motion.div style={{ y, opacity }} className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ filter: "blur(8px)", opacity: 0, y: 40 }}
            animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="flex w-full items-center justify-center cursor-default select-none"
            style={{ height: titleSize * 1.3 }}
          >
            {TITLE.split("").map((ch, i) => (
              <div key={i} style={{ width: titleSize * 1.02, height: titleSize * 1.3 }}>
                <TitleChar
                  text={ch}
                  color={TITLE_COLORS[i]}
                  fontSize={titleSize}
                  reveal={i < 2 ? "none" : "area"}
                />
              </div>
            ))}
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
