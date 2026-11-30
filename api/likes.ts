// 全站共享点赞数：Vercel Serverless Function + Upstash Redis REST
// 环境变量（Vercel 里创建 Upstash/KV 存储后自动注入）：
//   KV_REST_API_URL / KV_REST_API_TOKEN
//   或 UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN

const KEY = "xiehongfei:likes";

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
    // 诊断用：/api/likes?debug=1 只返回环境变量是否存在，不泄露值
    if (req.method === "GET" && req.query?.debug) {
      res.status(200).json({
        hasUrl: Boolean(redisUrl()),
        hasToken: Boolean(redisToken()),
        vars: [
          "KV_REST_API_URL",
          "KV_REST_API_TOKEN",
          "UPSTASH_REDIS_REST_URL",
          "UPSTASH_REDIS_REST_TOKEN",
        ].filter((name) => Boolean(process.env[name])),
      });
      return;
    }

    if (req.method === "POST") {
      const raw = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {});
      let amount = 1;
      try {
        amount = Number(JSON.parse(raw || "{}").amount) || 1;
      } catch {
        amount = 1;
      }
      amount = Math.max(1, Math.min(100, Math.floor(amount)));
      const count = await call(["incrby", KEY, amount]);
      res.status(200).json({ count: Number(count) || 0 });
      return;
    }

    const count = await call(["get", KEY]);
    res.status(200).json({ count: Number(count) || 0 });
  } catch (error) {
    res.status(503).json({ error: String((error as Error).message || error) });
  }
}
