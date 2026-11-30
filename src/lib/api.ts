// 接口地址：默认同域（Vercel / 本地开发），阿里云部署时通过 VITE_API_BASE 指向函数计算域名
const RAW_BASE = import.meta.env.VITE_API_BASE ?? "";

export const API_BASE = String(RAW_BASE).replace(/\/+$/, "");

export const apiUrl = (path: string) => `${API_BASE}${path}`;
