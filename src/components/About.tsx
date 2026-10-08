import { motion } from "motion/react";
import { useState } from "react";

const milestones = [
  {
    year: "00年",
    title: "出生在河南",
    description: "一个千禧年的冬天，我出生在河南。这片中原大地给了我最初的根，也埋下了日后走向远方的种子。",
    dotLeft: 95,
  },
  {
    year: "2018",
    title: "音乐学之路启程",
    description: "考入大学音乐学专业，开启了系统学习音乐的旅程。四年的专业训练，不仅培养了审美感知力，更塑造了对节奏与结构的敏锐洞察。",
    dotLeft: 40,
  },
  {
    year: "2022",
    title: "跨专业考研",
    description: "本科毕业后，做了一个大胆的决定——跨专业考入社会工作专业研究生。从音符到人群，从旋律到社会关系，一次全新的探索开始了。",
    dotLeft: 170,
  },
  {
    year: "2025",
    title: "研究生毕业，步入职场",
    description: "7 月正式毕业，带着音乐学的人文积淀与社会工作的专业视角，加入中国建设银行。在多学科交织的底色之上，开启职业生涯的第一章。",
    dotLeft: 20,
  },
  {
    year: "2026.01",
    title: "勇敢转身",
    description: "经过半年的职场历练，更加清晰地意识到内心真正的热爱所在。毅然辞去稳定工作，决心追寻一条更契合自我的发展道路。",
    dotLeft: 170,
  },
  {
    year: "现在",
    title: "重新出发",
    description: "站在新的起点，整合过往的学识与经历，打造属于自己的个人品牌。不设边界，持续探索，用热爱连接更多的可能性。",
    dotLeft: 55,
  },
];

const glowYear =
  "0 0 8px rgba(251,191,36,0.6), 0 0 18px rgba(245,158,11,0.4), 0 0 36px rgba(249,115,22,0.2)";

const glowTitle =
  "0 0 14px rgba(251,191,36,0.5), 0 0 30px rgba(245,158,11,0.35), 0 0 60px rgba(249,115,22,0.15)";

const dotGlow =
  "0 0 0 5px rgba(245,158,11,0.2), 0 0 0 12px rgba(249,115,22,0.1), 0 0 0 20px rgba(234,88,12,0.04), 0 0 20px rgba(245,158,11,0.5), 0 0 44px rgba(249,115,22,0.25)";

const trans = { duration: 0.5, ease: [0.22, 1, 0.36, 1] };

function MilestoneItem({
  item,
  index,
}: {
  item: (typeof milestones)[number];
  index: number;
  key?: string | number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-start cursor-default"
    >
      <motion.div
        className="shrink-0 w-[208px] relative hidden md:block"
        animate={{ y: hovered ? -6 : 0 }}
        transition={trans}
      >
        <motion.div
          className="absolute rounded-full ring-4 ring-white/30 z-10"
          style={{ left: item.dotLeft, top: 6 }}
          animate={{
            backgroundColor: hovered ? "#f59e0b" : "#9ca3af",
            width: hovered ? 18 : 14,
            height: hovered ? 18 : 14,
            boxShadow: hovered ? dotGlow : "0 0 0 0 transparent",
          }}
          transition={trans}
        />
      </motion.div>

      <motion.div
        className="md:hidden shrink-0 w-[48px] relative"
        animate={{ y: hovered ? -6 : 0 }}
        transition={trans}
      >
        <motion.div
          className="absolute left-4 rounded-full ring-4 ring-white/30 z-10"
          style={{ top: 6 }}
          animate={{
            backgroundColor: hovered ? "#f59e0b" : "#9ca3af",
            width: hovered ? 18 : 14,
            height: hovered ? 18 : 14,
            boxShadow: hovered ? dotGlow : "0 0 0 0 transparent",
          }}
          transition={trans}
        />
      </motion.div>

      <motion.div
        animate={{
          y: hovered ? -8 : 0,
          scale: hovered ? 1.04 : 1,
        }}
        transition={trans}
        className="flex-1 min-w-0"
      >
        <motion.div
          className="bg-white/15 backdrop-blur-xl rounded-[1.5rem] p-6 md:p-8 border border-white/10"
          animate={{
            backgroundColor: hovered ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.12)",
            borderColor: hovered ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.08)",
            boxShadow: hovered
              ? "0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.1)"
              : "0 2px 8px rgba(0,0,0,0.1)",
          }}
          transition={trans}
        >
          <motion.span
            className="inline-block text-lg font-extrabold tracking-widest mb-2"
            animate={{
              color: hovered ? "#fbbf24" : "rgba(255,255,255,0.5)",
              textShadow: hovered ? glowYear : "0 0 0 transparent",
            }}
            transition={trans}
          >
            {item.year}
          </motion.span>

          <motion.h3
            className="text-4xl md:text-5xl font-bold tracking-tight mb-3"
            animate={{
              color: hovered ? "#fbbf24" : "#ffffff",
              textShadow: hovered ? glowTitle : "0 0 0 transparent",
            }}
            transition={trans}
          >
            {item.title}
          </motion.h3>

          <motion.p
            className="text-2xl leading-relaxed max-w-xl font-bold"
            animate={{
              color: hovered ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.7)",
            }}
            transition={trans}
          >
            {item.description}
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/bg-about.png')" }}
      />
      <div className="absolute inset-0 bg-black/10" />
      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <p className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4">
            My Journey
          </p>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-none">
            一路走来
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <svg
            className="absolute left-0 top-0 h-full pointer-events-none overflow-visible hidden md:block"
            width="208"
            viewBox="0 0 208 2700"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <linearGradient id="roadGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
                <stop offset="40%" stopColor="rgba(255,255,255,0.3)" />
                <stop offset="75%" stopColor="#f59e0b" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ea580c" stopOpacity="0.4" />
              </linearGradient>
            </defs>

            <path
              d="
                M 95,0
                C 95,180  180,500  170,700
                C 160,900  20,1100  20,1300
                C 20,1500  180,1700 170,1900
                C 160,2100 55,2300  55,2700
              "
              fill="none"
              stroke="rgba(245,158,11,0.08)"
              strokeWidth="18"
              strokeLinecap="round"
            />

            <path
              d="
                M 95,0
                C 95,180  180,500  170,700
                C 160,900  20,1100  20,1300
                C 20,1500  180,1700 170,1900
                C 160,2100 55,2300  55,2700
              "
              fill="none"
              stroke="url(#roadGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            <path
              d="
                M 95,0
                C 95,180  180,500  170,700
                C 160,900  20,1100  20,1300
                C 20,1500  180,1700 170,1900
                C 160,2100 55,2300  55,2700
              "
              fill="none"
              stroke="rgba(245,158,11,0.15)"
              strokeWidth="1"
              strokeLinecap="round"
              strokeDasharray="8 16"
            />
          </svg>

          <svg
            className="absolute left-0 top-0 h-full pointer-events-none overflow-visible md:hidden"
            width="48"
            viewBox="0 0 48 2700"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M 24,0 C 24,300 40,700 24,1100 C 8,1500 8,1800 24,2200 C 40,2500 24,2700 24,2700"
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 24,0 C 24,300 40,700 24,1100 C 8,1500 8,1800 24,2200 C 40,2500 24,2700 24,2700"
              fill="none"
              stroke="rgba(245,158,11,0.08)"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-32 md:space-y-48">
            {milestones.map((item, index) => (
              <MilestoneItem key={item.year} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
