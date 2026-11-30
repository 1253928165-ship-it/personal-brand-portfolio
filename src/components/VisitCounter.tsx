import { useEffect, useState } from "react";
import Counter from "./Counter";

// 免费公开计数服务（无需后端）。换命名空间即可隔离不同站点。
const NAMESPACE = "xiehongfei-me";
const KEY = "visits";

// 每次打开页面只请求一次；StrictMode 重复挂载时复用同一个 Promise，避免重复计数
let pending: Promise<number> | null = null;

async function fetchVisits(): Promise<number> {
  try {
    const res = await fetch(`https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${KEY}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    if (typeof data?.value === "number") return data.value;
    throw new Error("bad payload");
  } catch {
    // 外部服务不可用时退回本地计数，保证页面不会空着
    const local = Number(localStorage.getItem("local-visits") ?? "0") + 1;
    localStorage.setItem("local-visits", String(local));
    return local;
  }
}

export default function VisitCounter() {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    if (!pending) pending = fetchVisits();
    pending.then((value) => {
      if (alive) setVisits(value);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-3 mb-16">
      <p className="text-white/30 text-[10px] uppercase tracking-[0.35em] font-bold">
        Total Visits
      </p>
      <div className="flex items-baseline gap-3">
        {visits !== null && (
          <Counter
            value={visits}
            fontSize={56}
            fontWeight={600}
            direction="auto"
            duration={0.7}
            bounce={0.2}
            stagger={0.04}
            fade={0.3}
            gap={0}
            decimals={0}
            minDigits={1}
            motionBlur
            intro
            tabular
            textColor="#fbbf24"
          />
        )}
        <span className="text-white/40 text-sm tracking-[0.3em] font-bold">次访问</span>
      </div>
    </div>
  );
}
