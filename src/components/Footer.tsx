import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { useState, type ReactNode } from "react";
import ShapeGrid from "./ShapeGrid";
import VisitCounter from "./VisitCounter";

function DouyinIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M17.2 5.3A4.6 4.6 0 0 1 14 2h-2.7v13.1a2.8 2.8 0 0 1-2.8 2.6 2.8 2.8 0 0 1-2.8-2.8 2.8 2.8 0 0 1 2.8-2.8c.3 0 .6 0 .8.1V9.5c-.3 0-.5-.1-.8-.1a4.8 4.8 0 1 0 4.8 4.8V7.8a7.3 7.3 0 0 0 4.6 1.5V6.6a4.3 4.3 0 0 1-2.7-1.3Z"
        fill="#fff"
      />
    </svg>
  );
}

function ContactCard({
  icon,
  label,
  value,
  qrCode,
  link,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  qrCode?: string;
  link?: string;
}) {
  const [hovered, setHovered] = useState(false);

  const content = (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="bg-gray-800/50 rounded-[2rem] p-8 text-center cursor-pointer flex flex-col items-center gap-5 border border-white/5 hover:border-white/15 transition-colors duration-500"
    >
      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
        {icon}
      </div>

      <div>
        <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">
          {label}
        </p>
        <motion.p
          className="text-white font-bold text-lg"
          animate={{
            textShadow: hovered
              ? "0 0 12px rgba(255,255,255,0.3), 0 0 28px rgba(255,255,255,0.12)"
              : "0 0 0 transparent",
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {value}
        </motion.p>
      </div>

      {qrCode && (
        <div className="w-36 h-36 rounded-2xl overflow-hidden ring-1 ring-white/10">
          <img
            src={qrCode}
            alt={label}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )}
    </motion.div>
  );

  if (link) {
    return <a href={link} target="_blank" rel="noopener noreferrer">{content}</a>;
  }

  return content;
}

export default function Footer() {
  return (
    <footer id="contact" className="relative py-28 text-white overflow-hidden">
      <div className="absolute inset-0">
        <ShapeGrid shape="dot" cellSize={64} />
      </div>
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 text-center"
        >
          <p className="text-white/30 uppercase tracking-widest text-xs font-bold mb-4">
            Get In Touch
          </p>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-6">
            联系我
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto leading-relaxed">
            欢迎通过以下方式与我交流，期待与你相遇。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-20">
          <ContactCard
            icon={<img src="/icon-wechat.png" alt="微信" className="w-7 h-7 object-contain" />}
            label="微信公众号"
            value="一泓清明"
            qrCode="/qrcode-wechat.jpg"
            link="https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzIwODUxMTY0NQ==&action=getalbum&album_id=3984767810412101641#wechat_redirect"
          />

          <ContactCard
            icon={<DouyinIcon size={24} />}
            label="抖音"
            value="扫码关注"
            qrCode="/qrcode-douyin.jpg"
          />

          <ContactCard
            icon={<Mail size={24} className="text-white/80" />}
            label="邮箱"
            value="1253928165@qq.com"
          />
        </div>

        <VisitCounter />

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/20 text-[10px] uppercase tracking-widest font-bold">
            © 2026 个人品牌. All rights reserved.
          </p>
          <p className="text-white/20 text-[10px] uppercase tracking-widest font-bold">
            Designed with Love.
          </p>
        </div>
      </div>
    </footer>
  );
}
