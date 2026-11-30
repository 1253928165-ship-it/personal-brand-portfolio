import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import "./FoldText.css";

type SplitBy = "char" | "word";
type Hinge = "left" | "right" | "top" | "bottom";
type StaggerFrom = "start" | "center" | "end" | "random";

interface FoldTextProps {
  text: string;
  foldStyle?: "flip" | "unfold";
  splitBy?: SplitBy;
  hinge?: Hinge;
  trigger?: "mount" | "hover" | "view";
  foldAngle?: number;
  duration?: number;
  stagger?: number;
  staggerFrom?: StaggerFrom;
  ease?: string;
  loopDelay?: number;
  hoverRefold?: boolean;
  refoldRadius?: number;
  refoldAngle?: number;
  perspective?: number;
  creaseShading?: number;
  fontSize?: number | string;
  fontWeight?: CSSProperties["fontWeight"];
  textColor?: string;
  className?: string;
  style?: CSSProperties;
}

// GSAP 风格的缓动名映射到 CSS cubic-bezier
const EASES: Record<string, string> = {
  "back.out(1.2)": "cubic-bezier(0.34, 1.56, 0.64, 1)",
  "back.out(1.7)": "cubic-bezier(0.34, 1.9, 0.64, 1)",
  "back.out(2)": "cubic-bezier(0.34, 2.2, 0.64, 1)",
  "power2.out": "cubic-bezier(0.22, 1, 0.36, 1)",
  "power3.out": "cubic-bezier(0.16, 1, 0.3, 1)",
  "expo.out": "cubic-bezier(0.16, 1, 0.3, 1)",
  "none": "linear",
};

export default function FoldText({
  text,
  foldStyle = "flip",
  splitBy = "char",
  hinge = "left",
  trigger = "mount",
  foldAngle = 90,
  duration = 0.8,
  stagger = 0.06,
  staggerFrom = "start",
  ease = "back.out(1.2)",
  loopDelay = 0,
  hoverRefold = false,
  refoldRadius = 120,
  refoldAngle = 80,
  perspective = 1000,
  creaseShading = 0.7,
  fontSize = 96,
  fontWeight = 700,
  textColor = "inherit",
  className = "",
  style,
}: FoldTextProps) {
  const items = splitBy === "word" ? text.split(/(\s+)/) : Array.from(text);
  const count = items.length;
  const easeCss = EASES[ease] ?? "cubic-bezier(0.22, 1, 0.36, 1)";

  const rootRef = useRef<HTMLSpanElement>(null);
  const cellRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rafRef = useRef(0);

  const [folded, setFolded] = useState(trigger === "mount");
  const [refold, setRefold] = useState<number[]>(() => items.map(() => 0));
  const [hovering, setHovering] = useState(false);

  // 只有 mount 触发才做入场展开；hover 触发时保持静止，交给鼠标交互
  useEffect(() => {
    if (trigger !== "mount") return;
    let timer = 0;
    const raf = requestAnimationFrame(() => setFolded(false));
    if (loopDelay > 0) {
      const period = (duration + loopDelay) * 1000;
      const id = window.setInterval(() => {
        setFolded(true);
        timer = window.setTimeout(() => setFolded(false), duration * 1000 * 0.7);
      }, period);
      return () => {
        cancelAnimationFrame(raf);
        clearInterval(id);
        clearTimeout(timer);
      };
    }
    return () => cancelAnimationFrame(raf);
  }, [trigger, loopDelay, duration]);

  // 鼠标靠近时局部翻折
  const handleMove = (event: MouseEvent<HTMLSpanElement>) => {
    if (!hoverRefold) return;
    if (!hovering) setHovering(true);
    const px = event.clientX;
    const py = event.clientY;
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const next = cellRefs.current.map((el) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        const dx = px - (rect.left + rect.width / 2);
        const dy = py - (rect.top + rect.height / 2);
        const d = Math.hypot(dx, dy);
        return d >= refoldRadius ? 0 : refoldAngle * (1 - d / refoldRadius);
      });
      setRefold((prev) => (prev.every((v, i) => Math.abs(v - next[i]) < 0.5) ? prev : next));
    });
  };

  const handleLeave = () => {
    if (!hoverRefold) return;
    setHovering(false);
    setRefold(items.map(() => 0));
  };

  const delayOf = (index: number) => {
    if (staggerFrom === "end") return (count - 1 - index) * stagger;
    if (staggerFrom === "center") return Math.abs(index - (count - 1) / 2) * stagger;
    if (staggerFrom === "random") return Math.random() * stagger * count;
    return index * stagger;
  };

  return (
    <span
      ref={rootRef}
      className={`fold-text fold-text--${foldStyle} ${hovering ? "is-hovering" : ""} ${className}`.trim()}
      style={
        {
          "--ft-perspective": `${perspective}px`,
          "--ft-duration": `${duration}s`,
          "--ft-ease": easeCss,
          "--ft-shade": creaseShading,
          fontSize,
          fontWeight,
          color: textColor,
          ...style,
        } as CSSProperties
      }
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      {items.map((item, index) => {
        if (/^\s+$/.test(item)) {
          return (
            <span key={`space-${index}`} className="fold-text__space">
              {item}
            </span>
          );
        }
        const angle = folded ? foldAngle : Math.max(refold[index] ?? 0, 0);
        return (
          <span
            key={`${item}-${index}`}
            ref={(el) => {
              cellRefs.current[index] = el;
            }}
            className="fold-text__cell"
            data-hinge={hinge}
            style={
              {
                "--ft-angle": `${angle}deg`,
                "--ft-shade-on": Math.min(1, angle / Math.max(foldAngle, 1)),
                transitionDelay: `${delayOf(index)}s`,
              } as CSSProperties
            }
          >
            <span className="fold-text__char">{item}</span>
          </span>
        );
      })}
    </span>
  );
}
