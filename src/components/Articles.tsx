import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import ShapeGrid from "./ShapeGrid";

const articles = [
  {
    title: "登上武功山！（附攻略）",
    link: "https://mp.weixin.qq.com/s/iichUcQDTZg2pbFILDw66w",
    image: "/article-1.png",
  },
  {
    title: "用AI下载AI：Claude Code 安装全攻略",
    link: "https://mp.weixin.qq.com/s/-oXopo2H-EcmEohVvKYeaA",
    image: "/article-2.png",
  },
  {
    title: "我悟了！永远都是积极思维才是上岸",
    link: "https://mp.weixin.qq.com/s/07ajRpAIte8ozp2d6ZmemA",
    image: "/article-3.jpg",
  },
  {
    title: "《人生只有一件事》——觉悟",
    link: "https://mp.weixin.qq.com/s/D8q6avu0Craz_LjdB0baXA",
    image: "/article-4.jpg",
  },
  {
    title: "长沙再见！",
    link: "https://mp.weixin.qq.com/s/y-MFRXYRYElHKZMb8YRrhA",
    image: "/article-5.jpg",
  },
  {
    title: "回到初中教室后，看到了从前的我",
    link: "https://mp.weixin.qq.com/s/KFrswtnFmPrbDnbEjlyLjg",
    image: "/article-6.jpg",
  },
];

const titleGlowActive =
  "0 0 10px rgba(245,158,11,0.45), 0 0 25px rgba(249,115,22,0.25), 0 0 50px rgba(234,88,12,0.1)";

function ArticleCard({
  article,
  index,
}: {
  article: (typeof articles)[number];
  index: number;
  key?: string | number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={article.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{
        default: { duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="block rounded-3xl overflow-visible"
    >
      <div
        className={`rounded-3xl transition-shadow duration-500 ease-out ${
          hovered
            ? "shadow-[0_25px_60px_-12px_rgba(245,158,11,0.15)]"
            : "shadow-none"
        }`}
      >
        <div className="relative aspect-video rounded-3xl overflow-hidden mb-5">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out"
            style={{ transform: hovered ? "scale(1.12)" : "scale(1)" }}
            loading="lazy"
          />
          <div
            className="absolute inset-0 rounded-3xl transition-colors duration-500"
            style={{ backgroundColor: hovered ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0)" }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 p-6 transition-transform duration-500 ease-out"
            style={{ transform: hovered ? "translateY(0)" : "translateY(100%)" }}
          >
            <span className="inline-flex items-center gap-1 text-white text-sm font-bold bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
              阅读全文
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>

        <motion.h3
          className="text-xl font-bold leading-snug line-clamp-2 px-1 pb-1"
          animate={{
            color: hovered ? "#fbbf24" : "#ffffff",
            textShadow: hovered ? titleGlowActive : "0 0 0 transparent",
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {article.title}
        </motion.h3>
      </div>
    </motion.a>
  );
}

export default function Articles() {
  return (
    <section id="articles" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <ShapeGrid shape="dot" cellSize={64} />
      </div>
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4"
        >
          <div>
            <p className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4">Latest Insights</p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white leading-none">
              我的文章
            </h2>
          </div>
          <a
            href="https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzIwODUxMTY0NQ==&action=getalbum&album_id=3984767810412101641#wechat_redirect"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start text-lg font-bold tracking-widest flex items-center space-x-2 pb-2 border-b-2 border-white/60 group cursor-pointer"
          >
            <motion.span
              whileHover={{
                y: -4,
                fontWeight: 900,
                color: "#ffffff",
                textShadow: "0 0 10px rgba(255,255,255,0.5), 0 0 25px rgba(255,255,255,0.35), 0 0 50px rgba(255,255,255,0.2), 0 0 80px rgba(255,255,255,0.1)",
              }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-white font-bold"
            >
              公众号：一泓清泉
            </motion.span>
            <ArrowUpRight size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <ArticleCard key={article.title} article={article} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
