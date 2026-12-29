#!/usr/bin/env node
/**
 * 一键同步「最近更新日期」与统计数字。
 *
 * 单一数据源：data/materials.js 里的 meta.updated 以及课程/资料清单。
 * 站点首页（「关于这个资料库」）会在页面加载时直接读取这些数据；
 * README 的徽章与文字、GitHub 仓库简介里的数字与日期由本脚本统一改写。
 *
 * 用法：
 *   node scripts/sync-meta.mjs             # 以 data/materials.js 为准，同步 README / GitHub 简介
 *   node scripts/sync-meta.mjs 2026-12-30  # 顺手把 meta.updated 改成指定日期，再同步其余位置
 *
 * 同步 GitHub 仓库简介需要先设置令牌环境变量：
 *   GITHUB_TOKEN=... node scripts/sync-meta.mjs
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO = "ZJR-FZD/scut-cs-exam";
const DATA_FILE = path.join(ROOT, "data", "materials.js");
const README_FILE = path.join(ROOT, "README.md");

function fail(msg) {
  console.error("✗ " + msg);
  process.exit(1);
}

function replaceOnce(text, regex, replacement, label) {
  const m = text.match(regex);
  if (!m) {
    console.warn("⚠ 未在 README 找到 " + label + "，已跳过");
    return text;
  }
  return text.replace(regex, replacement);
}

// 1. 可选：先更新 data/materials.js 中的日期
const dateArg = process.argv[2];
let dataText = fs.readFileSync(DATA_FILE, "utf8");
if (dateArg) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateArg)) fail("日期格式应为 YYYY-MM-DD：" + dateArg);
  const dateRe = /("updated"\s*:\s*")\d{4}-\d{2}-\d{2}(")/;
  if (!dateRe.test(dataText)) fail("data/materials.js 中未找到 meta.updated 字段");
  dataText = dataText.replace(dateRe, `$1${dateArg}$2`);
  fs.writeFileSync(DATA_FILE, dataText, "utf8");
}

// 2. 读取数据并计算统计
const sandbox = { window: {} };
vm.runInNewContext(dataText, sandbox, { filename: "data/materials.js" });
const data = sandbox.window.SITE_DATA;
if (!data || !Array.isArray(data.courses)) fail("data/materials.js 结构异常");
const updated = String(data.meta && data.meta.updated || "");
if (!/^\d{4}-\d{2}-\d{2}$/.test(updated)) fail("meta.updated 缺失或格式不正确：" + updated);
let materials = 0;
let originals = 0;
for (const c of data.courses) {
  for (const m of c.materials || []) {
    materials += 1;
    originals += (m.originals || []).length;
  }
}
const courses = data.courses.length;
console.log(`数据源：${courses} 门课程 / ${materials} 份资料 / ${originals} 份原件 / 更新日期 ${updated}`);

// 3. 同步 README.md（保留原有换行风格）
let readme = fs.readFileSync(README_FILE, "utf8");
readme = replaceOnce(
  readme,
  /(%E8%AF%BE%E7%A8%8B-)\d+(%20%E9%97%A8-)/,
  `$1${courses}$2`,
  "课程徽章"
);
readme = replaceOnce(
  readme,
  /(%E8%B5%84%E6%96%99-)\d+(%20%E4%BB%BD-)/,
  `$1${materials}$2`,
  "资料徽章"
);
readme = replaceOnce(
  readme,
  /(%E5%8E%9F%E4%BB%B6-)\d+(%20%E4%BB%BD-)/,
  `$1${originals}$2`,
  "原件徽章"
);
readme = replaceOnce(
  readme,
  /(%E6%9C%80%E8%BF%91%E6%9B%B4%E6%96%B0-)\d{4}-\d{2}-\d{2}(-)/,
  `$1${updated}$2`,
  "最近更新徽章"
);
readme = replaceOnce(
  readme,
  /共 \*\*\d+\*\* 门课程、\*\*\d+\*\* 份资料/,
  `共 **${courses}** 门课程、**${materials}** 份资料`,
  "统计行"
);
readme = replaceOnce(
  readme,
  /(DOCX \/ DOC \/ PPTX，共 \*\*)\d+(\*\* 份)/,
  `$1${originals}$2`,
  "原件说明"
);
fs.writeFileSync(README_FILE, readme, "utf8");
console.log("✓ README 已同步");

// 4. 同步 GitHub 仓库简介（不可用变量，通过 API 改写）
async function syncDescription() {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (!token) {
    console.log("• 跳过 GitHub 仓库简介：未设置 GITHUB_TOKEN（需要时可单独授权后同步）");
    return;
  }
  const headers = {
    Authorization: "Bearer " + token,
    Accept: "application/vnd.github+json",
    "User-Agent": "scut-cs-exam-sync-meta"
  };
  const res = await fetch(`https://api.github.com/repos/${REPO}`, { headers });
  if (!res.ok) throw new Error(`读取仓库简介失败：HTTP ${res.status}`);
  const repo = await res.json();
  const oldDesc = repo.description || "";
  let newDesc = oldDesc
    .replace(/共 \d+ 门课程、\d+ 份资料/g, `共 ${courses} 门课程、${materials} 份资料`)
    .replace(/最近更新：\d{4}-\d{2}-\d{2}/g, `最近更新：${updated}`)
    .replace(/更新时间\s*\d{4}-\d{2}-\d{2}/g, `最近更新：${updated}`);
  if (newDesc === oldDesc) {
    console.log("• GitHub 仓库简介已是最新，无需改动");
    return;
  }
  const patch = await fetch(`https://api.github.com/repos/${REPO}`, {
    method: "PATCH",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ description: newDesc })
  });
  if (!patch.ok) throw new Error(`更新仓库简介失败：HTTP ${patch.status}`);
  console.log("✓ GitHub 仓库简介已同步：" + newDesc);
}

try {
  await syncDescription();
} catch (err) {
  fail(err && err.message ? err.message : String(err));
}
