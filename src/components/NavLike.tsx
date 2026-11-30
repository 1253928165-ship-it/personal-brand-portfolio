import { useEffect, useRef, useState, type MouseEvent } from "react";
import PulseHeart from "./PulseHeart";
import { apiUrl } from "../lib/api";

const KEY_LIKED = "nav-liked";
const KEY_COUNT = "nav-likes";

// 按住时长对应的连击数
const comboFor = (ms: number) => {
  if (ms >= 3000) return 50;
  if (ms >= 2000) return 30;
  if (ms >= 1200) return 20;
  if (ms >= 600) return 10;
  return 0;
};

type Burst = { id: number; amount: number; combo: boolean };

export default function NavLike({ scrolled }: { scrolled: boolean }) {
  const [liked, setLiked] = useState(() => localStorage.getItem(KEY_LIKED) === "1");
  const [count, setCount] = useState(0);
  const [burst, setBurst] = useState<Burst | null>(null);
  const [bumping, setBumping] = useState(false);
  const downAt = useRef(0);
  const burstTimer = useRef(0);
  const bumpTimer = useRef(0);

  useEffect(() => {
    let alive = true;
    fetch(apiUrl("/api/likes"))
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { count?: number }) => {
        if (!alive) return;
        if (typeof data.count === "number") {
          setCount(data.count);
          // 接口可用时以服务端为准，本地仅缓存展示
          localStorage.setItem(KEY_COUNT, String(data.count));
        } else {
          throw new Error("bad-payload");
        }
      })
      .catch(() => {
        if (alive) setCount(Number(localStorage.getItem(KEY_COUNT) ?? "0"));
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(burstTimer.current);
      window.clearTimeout(bumpTimer.current);
    },
    []
  );

  const add = (n: number, combo: boolean) => {
    localStorage.setItem(KEY_LIKED, "1");
    setLiked(true);
    setCount((prev) => {
      const next = prev + n;
      localStorage.setItem(KEY_COUNT, String(next));
      return next;
    });

    // 服务端累加，成功后以服务端总数校准
    fetch(apiUrl("/api/likes"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: n }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data: { count?: number }) => {
        if (typeof data.count === "number") {
          setCount(data.count);
          localStorage.setItem(KEY_COUNT, String(data.count));
        }
      })
      .catch(() => {
        // 接口不可用时保留本地累加结果
      });

    setBurst({ id: Date.now(), amount: n, combo });
    window.clearTimeout(burstTimer.current);
    burstTimer.current = window.setTimeout(() => setBurst(null), 1100);

    setBumping(true);
    window.clearTimeout(bumpTimer.current);
    bumpTimer.current = window.setTimeout(() => setBumping(false), 560);
  };

  const handleClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    // 全部由这里结算，避免组件自身再切一次点赞状态
    e.stopPropagation();

    const combo = comboFor(performance.now() - downAt.current);
    if (combo > 0) {
      add(combo, true);
      return;
    }
    // 单击始终 +1（永不减少，也不可取消）
    add(1, false);
  };

  return (
    <div
      className={`relative flex items-center ${bumping ? "is-bumping" : ""}`}
      onPointerDown={() => {
        downAt.current = performance.now();
      }}
      onClickCapture={handleClickCapture}
      onContextMenu={(e) => e.preventDefault()}
    >
      <PulseHeart
        liked={liked}
        count={count}
        onChange={() => {}}
        showCount
        icon="heart"
        size={26}
        corner={999}
        likedColor="#FF2D55"
        idleColor={scrolled ? "#9ca3af" : "rgba(255,255,255,0.75)"}
        pillColor="transparent"
        textColor={scrolled ? "#18181b" : "#f5f5f5"}
        duration={560}
        dotSize={0.3}
        overshoot={1.7}
        beat={3}
        rollDuration={350}
        disabled={false}
        label="点赞"
      />

      {burst && (
        <span key={burst.id} className={`like-burst${burst.combo ? " like-burst--combo" : ""}`}>
          <svg viewBox="0 0 24 24" className="like-burst__heart" aria-hidden="true">
            <path d="M12 20.5s-7.5-4.7-7.5-9.7a4.3 4.3 0 0 1 7.5-2.9 4.3 4.3 0 0 1 7.5 2.9c0 5-7.5 9.7-7.5 9.7z" />
          </svg>
          <span className="like-burst__num">+{burst.amount}</span>
          {burst.combo && <span className="like-burst__combo">{burst.amount} 连击</span>}
        </span>
      )}
    </div>
  );
}
