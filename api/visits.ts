// 全站访问计数：Vercel Serverless Function + Upstash Redis REST
// 环境变量：KV_REST_API_URL / KV_REST_API_TOKEN（或 UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN）

const KEY = "xiehongfei:visits";

const redisUrl = () =>
  (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "").replace(/\/+$/, "");
const redisToken = () =>
  process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";

async function call(command: (string | number)[]) {
  const url = redisUrl();
  const token = redisToken();
  if (!url) throw new Error("missing-KV_REST_API_URL");
  if (!token) throw new Error("missing-KV_REST_API_TOKEN");

  const res = await fetch(`${url}/${command.map((c) => encodeURIComponent(String(c))).join("/")}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`redis-${res.status}: ${text.slice(0, 180)}`);
  }
  const data = (await res.json()) as { result: number | string | null };
  return data.result;
}

export default async function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");

  try {
    // GET：访问一次 +1，并返回最新总数
    const count = await call(["incr", KEY]);
    res.status(200).json({ count: Number(count) || 0 });
  } catch (error) {
    res.status(503).json({ error: String((error as Error).message || error) });
  }
}
