"use strict";

const $ = (id) => document.getElementById(id);
const els = {
  input: $("inputText"), apiKey: $("apiKey"), model: $("model"), useAi: $("useAi"),
  status: $("status"), cards: $("cards"), checklist: $("checklist"), stats: $("stats"),
  copyBtn: $("copyBtn"), icsBtn: $("icsBtn"),
  agentExportBtn: $("agentExportBtn"), agentCopyBtn: $("agentCopyBtn"),
  agentStatus: $("agentStatus"), agentImport: $("agentImport"), agentImportList: $("agentImportList")
};

const SAMPLE = `宠粉抽奖！关注 + 点赞 + 收藏 + 评论，抽 1 位送 iPad 11，12月20日 20:00 开奖，中奖私信通知。
---
现金红包来啦：关注并评论「好运」，抽 10 位每人 52 元现金，2026-12-18 21:30 开奖。
---
冬日好物：点赞 + 转发，送空气炸锅一台，12月22日 18:00 抽奖，包邮到家。
---
新品唇釉试色，关注+评论抽 3 支唇釉，12月19日开奖。
---
周末福利：关注+点赞，抽免费入住豪华酒店一晚，12月25日开奖。
---
零食大礼包：关注、点赞、评论，抽 5 份牛肉干+坚果礼盒，12月21日 12:00 开奖。
---
神秘福利，关注就抽，奖品保密，满 1 万粉开奖。`;

const FILTERS = [
  { label: "时尚小玩意", words: ["唇釉","口红","羊毛围巾","围巾","水晶手串","手串","捕梦网","挂件","拍拍灯","冰箱贴","小玩偶","毛绒玩具","豆袋沙发","野雪板","雪板","亲签","签名照","美甲","发夹","耳环","项链","手链","盲盒摆件"] },
  { label: "酒店住宿", words: ["酒店","民宿","住宿","入住","房券","客房","度假村","温泉酒店","一晚住宿"] }
];
const USEFUL = [
  { label: "电子产品", score: 34, words: ["iphone","ipad","手机","平板","电脑","笔记本","耳机","键盘","鼠标","显示器","显卡","相机","拍立得","手表","手环","充电宝","音箱","游戏机","ps5","switch"] },
  { label: "现金/券", score: 32, words: ["现金","红包","京东卡","礼品卡","代金券","购物卡","话费","会员","大会员"] },
  { label: "家电", score: 28, words: ["空气炸锅","电饭煲","吸尘器","洗衣机","冰箱","空调","吹风机","电风扇","净水器","咖啡机","微波炉","烤箱"] },
  { label: "食品日用", score: 22, words: ["零食","牛肉","坚果","奶茶","蛋糕","水果","大米","食用油","纸巾","抽纸","洗衣液","礼盒","面包卡"] },
  { label: "实用好物", score: 18, words: ["行李箱","背包","水杯","保温杯","枕头","椅子","台灯","护眼灯","雨伞","鞋","衣服","羽绒服"] }
];
const REQUIREMENTS = ["关注","点赞","收藏","评论","转发","投币","三连","@好友","艾特好友","发想法","写回答","答题","口令","签到","分享"];

let results = [];

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function splitPosts(text) {
  return text.split(/\n\s*---\s*\n|\n\s*—{3,}\s*\n/).map(s => s.trim()).filter(Boolean);
}
function parseDate(text) {
  const now = new Date();
  let m = text.match(/(20\d{2})[-/年](\d{1,2})[-/月](\d{1,2})日?\s*(?:(\d{1,2})[:：](\d{2}))?/);
  if (m) return new Date(+m[1], +m[2]-1, +m[3], +(m[4]||20), +(m[5]||0));
  m = text.match(/(\d{1,2})月(\d{1,2})日\s*(?:(\d{1,2})[:：](\d{2}))?/);
  if (m) {
    let d = new Date(now.getFullYear(), +m[1]-1, +m[2], +(m[3]||20), +(m[4]||0));
    if (d < now - 864e5) d.setFullYear(d.getFullYear()+1);
    return d;
  }
  if (/明天/.test(text)) { const d=new Date(now); d.setDate(d.getDate()+1); d.setHours(20,0,0,0); return d; }
  if (/今晚|今天/.test(text)) { const d=new Date(now); d.setHours(20,0,0,0); return d; }
  return null;
}
function extractPrize(text) {
  const patterns = [
    /(?:奖品|礼品|奖项)\s*[:：]\s*([^，。；\n]{2,40})/,
    /(?:送|赠送|赢取|获得)\s*(?:\d+\s*[位名份个台支套箱]?\s*)?([^，。；\n]{2,36}?)(?=\s*(?:，|,|。|；|;|\d{1,2}月|20\d{2}|开奖|抽奖|$))/,
    /抽(?!奖)\s*(?:\d+\s*[位名份个台支套箱]?\s*)?([^，。；\n]{2,36}?)(?=\s*(?:，|,|。|；|;|\d{1,2}月|20\d{2}|开奖|抽奖|$))/,
    /(?:免费|0元)\s*([^，。；\n]{2,30})/
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m && m[1].trim().length >= 2) return m[1].trim().replace(/^(一位|1位|一位粉丝)/,"");
  }
  const hit = USEFUL.flatMap(c => c.words).find(w => text.toLowerCase().includes(w.toLowerCase()));
  return hit ? hit : text.slice(0, 28) + (text.length > 28 ? "…" : "");
}
function extractUrl(text) {
  const m = String(text || "").match(/https?:\/\/[^\s，。；、）)】]+/);
  return m ? m[0].replace(/[.,;]+$/, "") : "";
}
function suggestedComment(prize, category) {
  const templates = [
    `这个${prize}真的很实用，希望能抽中，祝大家好运`,
    `蹲一下${prize}，开奖记得踢我一下`,
    `${prize}正好用得上，参与一下，期待好消息`,
    `来试试运气，${prize}太香了`,
    `已完成要求，希望这次能轮到我`
  ];
  let h = 0;
  for (const ch of String(prize || category || "")) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return templates[h % templates.length];
}

function analyzeLocal(text) {
  return splitPosts(text).map((raw) => {
    const lower = raw.toLowerCase();
    const filter = FILTERS.find(f => f.words.some(w => lower.includes(w.toLowerCase())));
    const cats = USEFUL.filter(c => c.words.some(w => lower.includes(w.toLowerCase())));
    const requirements = REQUIREMENTS.filter(r => raw.includes(r));
    const date = parseDate(raw);
    const money = raw.match(/(\d+(?:\.\d+)?)\s*元/);
    let score = 28;
    const reasons = [];
    if (cats.length) { score += Math.max(...cats.map(c => c.score)); reasons.push(cats.map(c=>c.label).join(" / ")); }
    else reasons.push("奖品价值不明确");
    if (money) { score += Math.min(18, Math.round(Math.log10(+money[1]+1) * 9)); reasons.push(`约 ¥${money[1]}`); }
    if (date) { score += 14; reasons.push("有明确开奖时间"); }
    else { score -= 16; reasons.push("没写明确开奖时间"); }
    if (/满\s*\d+\s*[万千]?\s*粉|涨粉|粉丝数/.test(raw)) { score -= 18; reasons.push("涨粉达标才开"); }
    score -= Math.max(0, requirements.length - 3) * 3;
    if (filter) { score = Math.min(score, 12); reasons.unshift(`已过滤：${filter.label}`); }
    score = Math.max(0, Math.min(100, Math.round(score)));
    return {
      prize: extractPrize(raw), date, requirements, score,
      category: cats[0]?.label || "其他", filtered: Boolean(filter),
      filterReason: filter?.label || "", reason: reasons.join("；"), raw,
      url: extractUrl(raw)
    };
  }).sort((a,b) => b.score - a.score);
}

async function analyzeWithOpenAI(text) {
  const key = els.apiKey.value.trim();
  if (!key) throw new Error("请先填写 OpenAI API Key，或取消勾选 AI 增强。");
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
    body: JSON.stringify({
      model: els.model.value.trim() || "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You extract giveaway posts. Return JSON only: {\"items\":[{\"prize\":\"\",\"date\":\"ISO local datetime or empty\",\"requirements\":[\"\"],\"category\":\"\",\"score\":0,\"filtered\":false,\"filterReason\":\"\",\"reason\":\"\"}]}. Score usefulness 0-100. Filter useless fashion trinkets and hotel lodging. Prefer electronics, cash, appliances, food, daily necessities. Penalize no explicit draw date and follower-milestone draws." },
        { role: "user", content: text }
      ]
    })
  });
  if (!res.ok) throw new Error(`OpenAI 请求失败（${res.status}），已改用本地规则。`);
  const data = await res.json();
  const parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
  if (!Array.isArray(parsed.items) || !parsed.items.length) throw new Error("AI 未返回可用结果，已改用本地规则。");
  return parsed.items.map(x => ({
    prize: String(x.prize || "未识别奖品"),
    date: x.date ? new Date(x.date) : null,
    requirements: Array.isArray(x.requirements) ? x.requirements.map(String) : [],
    score: Math.max(0, Math.min(100, Number(x.score) || 0)),
    category: String(x.category || "其他"), filtered: Boolean(x.filtered),
    filterReason: String(x.filterReason || ""), reason: String(x.reason || "AI 提取"), raw: "",
    url: extractUrl(String(x.url || ""))
  })).sort((a,b)=>b.score-a.score);
}

function fmtDate(d) {
  if (!d || isNaN(d)) return "未写明";
  return d.toLocaleString("zh-CN", { month:"numeric", day:"numeric", weekday:"short", hour:"2-digit", minute:"2-digit", hour12:false });
}
function render() {
  const good = results.filter(r => !r.filtered && r.score >= 45);
  const filtered = results.filter(r => r.filtered);
  els.stats.innerHTML = [
    [results.length,"识别帖子"],[good.length,"值得参加"],[filtered.length,"已过滤"],
    [results.length ? Math.max(...results.map(r=>r.score)) : "—","最高分"]
  ].map(([v,l])=>`<div><strong>${escapeHtml(v)}</strong><span>${l}</span></div>`).join("");

  els.cards.innerHTML = results.length ? results.map(r => `
    <article class="card ${r.filtered ? "filtered" : ""}">
      <div class="card-top"><div class="prize">${escapeHtml(r.prize)}</div>
      <div class="score"><b>${r.score}</b><span>有用分</span></div></div>
      <p class="meta">🗓 开奖：${escapeHtml(fmtDate(r.date))}<br>🏷 分类：${escapeHtml(r.category)}</p>
      <div class="tags">
        ${r.filtered ? `<span class="tag bad">已过滤 · ${escapeHtml(r.filterReason)}</span>` : `<span class="tag">${r.score>=70?"优先参加":r.score>=45?"可以参加":"再看看"}</span>`}
        ${r.requirements.length ? r.requirements.map(x=>`<span class="tag req">${escapeHtml(x)}</span>`).join("") : `<span class="tag">要求未写明</span>`}
      </div>
      <p class="reason">${escapeHtml(r.reason)}</p>
    </article>`).join("")
    : `<div class="empty">没有识别到帖子，请检查文本。</div>`;

  const todo = results.filter(r => !r.filtered && r.score >= 45);
  els.checklist.innerHTML = todo.length ? todo.map((r,i)=>`
    <li><input type="checkbox" id="todo-${i}"><label for="todo-${i}">
      <strong>${escapeHtml(r.prize)}</strong> · ${escapeHtml(fmtDate(r.date))} 开奖
      ${r.requirements.length ? `· 先完成：${escapeHtml(r.requirements.join("、"))}` : ""}
    </label></li>`).join("")
    : `<li class="empty-li">暂无值得参加的项目。</li>`;
  els.checklist.querySelectorAll("input").forEach(cb =>
    cb.addEventListener("change", () => cb.closest("li").classList.toggle("done", cb.checked)));
  els.copyBtn.disabled = !todo.length;
  els.icsBtn.disabled = !todo.some(r => r.date && !isNaN(r.date));
  if (els.agentExportBtn) els.agentExportBtn.disabled = !todo.length;
  if (els.agentCopyBtn) els.agentCopyBtn.disabled = !todo.length;
  if (els.agentStatus && todo.length) els.agentStatus.textContent = `已准备 ${todo.length} 条 Agent 任务，可下载或复制。`;
}

async function analyze() {
  const text = els.input.value.trim();
  if (!text) { els.status.textContent = "先粘贴帖子，或点一键示例演示。"; return; }
  els.status.textContent = "扫描中…";
  try {
    if (els.useAi.checked) {
      try { results = await analyzeWithOpenAI(text); els.status.textContent = "AI 增强提取完成。"; }
      catch (e) { results = analyzeLocal(text); els.status.textContent = e.message; }
    } else {
      results = analyzeLocal(text);
      els.status.textContent = `本地扫描完成，共 ${results.length} 条。`;
    }
    render();
    document.getElementById("results").scrollIntoView({ behavior:"smooth", block:"start" });
  } catch (e) {
    els.status.textContent = "扫描失败：" + e.message;
  }
}

function checklistText() {
  return results.filter(r=>!r.filtered && r.score>=45)
    .map(r=>`□ ${r.prize}｜${fmtDate(r.date)} 开奖｜${r.requirements.join("、") || "要求未写明"}｜${r.score}分`)
    .join("\n");
}
function icsEscape(s){return String(s).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");}
function icsDate(d){return d.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";}
function exportIcs() {
  const items = results.filter(r=>!r.filtered && r.score>=45 && r.date && !isNaN(r.date));
  const body = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//WoolRadar//Giveaway Radar//ZH","CALSCALE:GREGORIAN"];
  items.forEach((r,i)=>{
    const end = new Date(r.date.getTime()+30*60000);
    body.push("BEGIN:VEVENT",`UID:woolradar-${Date.now()}-${i}@local`,
      `DTSTAMP:${icsDate(new Date())}`,`DTSTART:${icsDate(r.date)}`,`DTEND:${icsDate(end)}`,
      `SUMMARY:${icsEscape("抽奖开奖：" + r.prize)}`,
      `DESCRIPTION:${icsEscape("参与要求：" + (r.requirements.join("、")||"未写明") + "；有用分：" + r.score)}`,
      "BEGIN:VALARM","TRIGGER:-PT1H","ACTION:DISPLAY",`DESCRIPTION:${icsEscape("1小时后开奖：" + r.prize)}`,"END:VALARM","END:VEVENT");
  });
  body.push("END:VCALENDAR");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([body.join("\r\n")], {type:"text/calendar;charset=utf-8"}));
  a.download = "woolradar-reminders.ics"; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
}


function buildAgentTasks() {
  const todo = results.filter(r => !r.filtered && r.score >= 45);
  return {
    version: 1,
    source: "woolradar",
    generated_at: new Date().toISOString(),
    instructions: "Run woolradar_agent.py on your own computer. It opens each link and waits for you to finish manually. No captcha bypass, no bulk automation.",
    tasks: todo.map((r, i) => ({
      id: `task-${i + 1}`,
      prize: r.prize,
      draw_time: r.date && !isNaN(r.date) ? r.date.toISOString() : null,
      draw_time_text: fmtDate(r.date),
      requirements: r.requirements,
      suggested_comment: suggestedComment(r.prize, r.category),
      url: r.url || "",
      score: r.score,
      category: r.category,
      status: "pending"
    }))
  };
}
function agentTasksJson() { return JSON.stringify(buildAgentTasks(), null, 2); }
function downloadAgentTasks() {
  const payload = buildAgentTasks();
  if (!payload.tasks.length) { els.agentStatus.textContent = "暂无值得参加的任务，先扫描帖子。"; return; }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }));
  a.download = "agent-tasks.json"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  els.agentStatus.textContent = `已下载 ${payload.tasks.length} 条任务，和 woolradar_agent.py 放同一文件夹运行。`;
}
async function copyAgentTasks() {
  try {
    await navigator.clipboard.writeText(agentTasksJson());
    els.agentStatus.textContent = "任务 JSON 已复制，粘贴保存为 agent-tasks.json 即可。";
  } catch { els.agentStatus.textContent = "复制失败，请用下载按钮。"; }
}
function renderImportedAgent(data) {
  const tasks = Array.isArray(data) ? data : data?.tasks;
  if (!Array.isArray(tasks) || !tasks.length) throw new Error("JSON 里没有 tasks 数组。");
  const counts = { done: 0, skipped: 0, pending: 0 };
  tasks.forEach(t => { counts[t.status === "done" ? "done" : t.status === "skipped" ? "skipped" : "pending"]++; });
  const label = { done: "✅ 已完成", skipped: "⏭ 已跳过", pending: "⏳ 待处理" };
  els.agentImportList.innerHTML =
    `<p class="agent-summary">共 ${tasks.length} 条 · 已完成 ${counts.done} · 已跳过 ${counts.skipped} · 待处理 ${counts.pending}</p>` +
    tasks.map(t => {
      const st = t.status === "done" ? "done" : t.status === "skipped" ? "skipped" : "pending";
      const url = extractUrl(String(t.url || ""));
      return `<div class="agent-item ${st}"><span>${label[st]}</span><strong>${escapeHtml(t.prize || "未识别奖品")}</strong>` +
        `<small>${escapeHtml(t.draw_time_text || t.draw_time || "开奖时间未写明")}` +
        `${Array.isArray(t.requirements) && t.requirements.length ? " · " + escapeHtml(t.requirements.join("、")) : ""}</small>` +
        `${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">打开链接</a>` : ""}</div>`;
    }).join("");
}
async function importAgentFile(file) {
  if (!file) return;
  try {
    renderImportedAgent(JSON.parse(await file.text()));
    els.agentStatus.textContent = `已导入 ${file.name}。`;
  } catch (e) {
    els.agentStatus.textContent = "导入失败：" + e.message;
  }
}

$("analyzeBtn").addEventListener("click", analyze);
$("sampleBtn").addEventListener("click", ()=>{ els.input.value = SAMPLE; els.status.textContent="示例已填入，点开始扫描。"; });
$("demoBtn").addEventListener("click", ()=>{ els.input.value = SAMPLE; analyze(); });
$("clearBtn").addEventListener("click", ()=>{ els.input.value=""; results=[]; render(); els.status.textContent="已清空。"; });
els.copyBtn.addEventListener("click", async ()=>{
  try { await navigator.clipboard.writeText(checklistText()); els.status.textContent="清单已复制。"; }
  catch { els.status.textContent="复制失败，请手动选择清单文本。"; }
});
els.icsBtn.addEventListener("click", exportIcs);
if (els.agentExportBtn) els.agentExportBtn.addEventListener("click", downloadAgentTasks);
if (els.agentCopyBtn) els.agentCopyBtn.addEventListener("click", copyAgentTasks);
if (els.agentImport) els.agentImport.addEventListener("change", () => importAgentFile(els.agentImport.files[0]));
render();

/* PWA: service worker + install prompt */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault(); deferredInstall = e;
  document.querySelectorAll("[data-install]").forEach(b => b.hidden = false);
});
document.querySelectorAll("[data-install]").forEach(btn => btn.addEventListener("click", async () => {
  if (deferredInstall) { deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; }
  else alert("安装方法：浏览器菜单 → 添加到主屏幕 / 安装应用。iPhone Safari：分享按钮 → 添加到主屏幕。");
}));
