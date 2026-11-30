// 阿里云函数计算（Web 函数，Node.js）
// 提供 /api/likes 与 /api/visits，数据存在 OSS 的一个 JSON 对象里
//
// 需要的环境变量：
//   OSS_REGION=oss-cn-hangzhou
//   OSS_BUCKET=你的 bucket 名
//   OSS_ACCESS_KEY_ID=...
//   OSS_ACCESS_KEY_SECRET=...
//   OSS_INTERNAL=true                  （可选：函数与 Bucket 同地域时走内网，省流量）
//   OSS_ENDPOINT=oss-cn-hangzhou.aliyuncs.com （可选：手动指定 endpoint）
//   DATA_KEY=site-data/counters.json   （可选，默认就是这个）
//   ALLOW_ORIGIN=https://xiehongfei.me （可选，默认 *）

const http = require("http");
const OSS = require("ali-oss");

const PORT = Number(process.env.FC_SERVER_PORT || 9000);
const DATA_KEY = process.env.DATA_KEY || "site-data/counters.json";
const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN || "*";

const client = new OSS({
  region: process.env.OSS_REGION,
  accessKeyId: process.env.OSS_ACCESS_KEY_ID,
  accessKeySecret: process.env.OSS_ACCESS_KEY_SECRET,
  bucket: process.env.OSS_BUCKET,
  ...(process.env.OSS_ENDPOINT ? { endpoint: process.env.OSS_ENDPOINT } : {}),
  internal: process.env.OSS_INTERNAL === "true",
});

async function readCounters() {
  try {
    const res = await client.get(DATA_KEY);
    const parsed = JSON.parse(res.content.toString("utf8"));
    return { likes: Number(parsed.likes) || 0, visits: Number(parsed.visits) || 0 };
  } catch (error) {
    if (error.code === "NoSuchKey") return { likes: 0, visits: 0 };
    throw error;
  }
}

async function writeCounters(data) {
  await client.put(DATA_KEY, Buffer.from(JSON.stringify(data), "utf8"));
}

function send(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": ALLOW_ORIGIN,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => resolve(raw));
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  const path = url.pathname.replace(/\/+$/, "");

  if (req.method === "OPTIONS") {
    send(res, 204, {});
    return;
  }

  try {
    if (path === "/api/likes") {
      const counters = await readCounters();
      if (req.method === "POST") {
        const raw = await readBody(req);
        let amount = 1;
        try {
          amount = Number(JSON.parse(raw || "{}").amount) || 1;
        } catch {
          amount = 1;
        }
        amount = Math.max(1, Math.min(100, Math.floor(amount)));
        counters.likes += amount;
        await writeCounters(counters);
      }
      send(res, 200, { count: counters.likes });
      return;
    }

    if (path === "/api/visits") {
      const counters = await readCounters();
      counters.visits += 1;
      await writeCounters(counters);
      send(res, 200, { count: counters.visits });
      return;
    }

    send(res, 404, { error: "not-found" });
  } catch (error) {
    send(res, 503, { error: String((error && error.message) || error) });
  }
});

server.listen(PORT, () => {
  console.log(`counters api listening on ${PORT}`);
});
