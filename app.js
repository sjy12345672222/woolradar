"use strict";

const $ = (id) => document.getElementById(id);
const els = {
  input: $("inputText"), apiKey: $("apiKey"), model: $("model"), useAi: $("useAi"),
  status: $("status"), cards: $("cards"), checklist: $("checklist"), stats: $("stats"),
  copyBtn: $("copyBtn"), icsBtn: $("icsBtn"),
  agentExportBtn: $("agentExportBtn"), agentCopyBtn: $("agentCopyBtn"),
  agentStatus: $("agentStatus"), agentImport: $("agentImport"), agentImportList: $("agentImportList")
};

/* ---------------- i18n ---------------- */
const I18N = {
  zh: {
    pageTitle: "WoolRadar 羊毛雷达",
    metaDesc: "WoolRadar 羊毛雷达：把抽奖帖子变成可执行的提醒清单",
    brandAria: "WoolRadar 首页", brandSub: "羊毛雷达", navAria: "页面导航",
    navScan: "开始扫描", navResults: "结果", navHow: "怎么用", installApp: "安装 App",
    heroTitle: "把抽奖帖子，<br><span>变成行动清单。</span>",
    heroLead: "粘贴抽奖 / 薅羊毛帖子，WoolRadar 自动提取奖品、开奖时间与参与要求，按有用程度打分，过滤没用的时尚小玩意和酒店住宿，再生成提醒清单与日历文件。",
    demoBtn: "一键示例演示", pasteMine: "粘贴我的帖子",
    trust1: "✓ 无需注册", trust2: "✓ 无 Key 也能用", trust3: "✓ 本地规则兜底", trust4: "✓ 导出 .ics", trust5: "✓ 本地 Agent",
    previewAria: "扫描预览", catElectronics: "电子产品", score92: "92 分", cashRedPacket: "现金红包", score88: "88 分",
    miniFiltered: "唇釉 / 酒店住宿", filtered: "已过滤",
    inputTitle: "粘贴帖子文本",
    inputDesc: "多条帖子用单独一行的 <code>---</code> 分隔。文本只在你的浏览器里处理；填了 API Key 时才会发送给 OpenAI。",
    inputLabel: "抽奖帖子文本",
    inputPlaceholder: "例如：宠粉抽奖！关注+点赞+评论，抽 1 位送 iPad，12月20日 20:00 开奖……",
    apiKeyLabel: "OpenAI API Key（可选）", apiKeyPlaceholder: "sk-…（只保存在当前页面内存）",
    modelLabel: "模型", useAiLabel: "用 OpenAI 增强提取",
    analyzeBtn: "开始扫描", sampleBtn: "填入示例", clearBtn: "清空",
    resultsTitle: "扫描结果", copyBtn: "复制清单", icsBtn: "导出 .ics 日历",
    statPosts: "识别帖子", statGood: "值得参加", statTop: "最高分",
    emptyInitial: "还没有结果。点「一键示例演示」，3 秒看懂它怎么工作。",
    emptyNone: "没有识别到帖子，请检查文本。",
    checklistTitle: "提醒清单", checklistEmpty: "扫描后，这里会生成可勾选的行动清单。",
    checklistNone: "暂无值得参加的项目。",
    agentTitle: "导入 Agent，自己电脑自动排队抽",
    agentDesc: "把值得抽的清单变成任务文件，在你自己的电脑上运行本地 Agent：它逐个打开链接、打印要求和建议评论，你手动完成关注/点赞/评论后按回车，它再继续下一条。带随机停顿和每日上限，不绕验证码、不批量刷。",
    agentStep1Title: "导出任务",
    agentStep1: "先扫描帖子，再下载或复制 <code>agent-tasks.json</code>（含奖品、开奖时间、要求、建议评论、链接）。帖子里带链接会自动提取。",
    agentStep2Title: "下载脚本",
    agentStep2: "下载 <code>woolradar_agent.py</code>，和任务文件放同一文件夹。只需要 Python 3，不用装任何库。",
    agentStep3Title: "自己电脑运行",
    agentStep3: "终端运行 <code>python3 woolradar_agent.py</code>，它逐个打开抽奖页，你做完按回车。跑完生成的 <code>agent-results.json</code> 可导入回来查看状态。",
    agentExportBtn: "下载 agent-tasks.json", agentCopyBtn: "复制任务 JSON", agentDownloadScript: "下载 woolradar_agent.py",
    agentStatusDefault: "先扫描出值得参加的结果，这里就能导出。",
    agentImportLabel: "导入任务 / 结果 JSON 查看状态",
    agentImportEmpty: "还没有导入。运行完 Agent 后，把 agent-results.json 导进来，就能看到哪些已完成、哪些跳过。",
    how1Title: "粘贴", how1: "从微博、小红书、B站、抖音复制抽奖文案，多条用 --- 分隔。",
    how2Title: "打分过滤", how2: "电子、现金、家电、食品加分；小玩意、酒店住宿、无明确时间直接降权或过滤。",
    how3Title: "提醒", how3: "勾选完成项，导出 .ics 到手机/电脑日历，开奖前 1 小时提醒。",
    footerBrand: "🐉 WoolRadar 羊毛雷达", bottomNavAria: "App 底部导航",
    bottomPaste: "粘贴", bottomResults: "结果", bottomHow: "玩法", bottomInstall: "安装",
    scoreLabel: "有用分", drawTime: "开奖", category: "分类", unknownDate: "未写明",
    tagPriority: "优先参加", tagOk: "可以参加", tagMaybe: "再看看", reqUnknown: "要求未写明",
    filteredTag: "已过滤 · {reason}",
    checklistItem: "{date} 开奖", checklistReq: "先完成：{reqs}",
    cat_cash: "现金/券", cat_appliance: "家电", cat_food: "食品日用", cat_practical: "实用好物", cat_other: "其他",
    filter_trinkets: "时尚小玩意", filter_hotel: "酒店住宿",
    reasonUnclear: "奖品价值不明确", reasonMoney: "约 ¥{amount}", reasonHasDate: "有明确开奖时间",
    reasonNoDate: "没写明确开奖时间", reasonFollower: "涨粉达标才开", reasonFiltered: "已过滤：{reason}", reasonAi: "AI 提取",
    req_follow: "关注", req_like: "点赞", req_save: "收藏", req_comment: "评论", req_repost: "转发",
    req_coin: "投币", req_triple: "三连", req_tag: "@好友", req_idea: "发想法", req_answer: "写回答",
    req_quiz: "答题", req_code: "口令", req_checkin: "签到", req_share: "分享",
    statusNeedInput: "先粘贴帖子，或点一键示例演示。", statusScanning: "扫描中…",
    statusAiDone: "AI 增强提取完成。", statusLocalDone: "本地扫描完成，共 {n} 条。",
    statusFailed: "扫描失败：{msg}", statusSample: "示例已填入，点开始扫描。", statusCleared: "已清空。",
    statusCopied: "清单已复制。", statusCopyFail: "复制失败，请手动选择清单文本。",
    errNeedKey: "请先填写 OpenAI API Key，或取消勾选 AI 增强。",
    errOpenAi: "OpenAI 请求失败（{status}），已改用本地规则。",
    errAiEmpty: "AI 未返回可用结果，已改用本地规则。",
    unknownPrize: "未识别奖品",
    checklistLine: "□ {prize}｜{date} 开奖｜{reqs}｜{score}分",
    icsSummary: "抽奖开奖：{prize}", icsDesc: "参与要求：{reqs}；有用分：{score}", icsAlarm: "1小时后开奖：{prize}",
    agentReady: "已准备 {n} 条 Agent 任务，可下载或复制。",
    agentNone: "暂无值得参加的任务，先扫描帖子。",
    agentDownloaded: "已下载 {n} 条任务，和 woolradar_agent.py 放同一文件夹运行。",
    agentCopied: "任务 JSON 已复制，粘贴保存为 agent-tasks.json 即可。",
    agentCopyFail: "复制失败，请用下载按钮。",
    agentImported: "已导入 {name}。", agentImportFail: "导入失败：{msg}", errNoTasks: "JSON 里没有 tasks 数组。",
    agentSummary: "共 {total} 条 · 已完成 {done} · 已跳过 {skipped} · 待处理 {pending}",
    stDone: "✅ 已完成", stSkipped: "⏭ 已跳过", stPending: "⏳ 待处理",
    openLink: "打开链接", joiner: "、",
    installHelp: "安装方法：浏览器菜单 → 添加到主屏幕 / 安装应用。iPhone Safari：分享按钮 → 添加到主屏幕。"
  },
  en: {
    pageTitle: "WoolRadar — Giveaway Radar",
    metaDesc: "WoolRadar: turn giveaway posts into a scored, calendar-ready action list",
    brandAria: "WoolRadar home", brandSub: "GIVEAWAY RADAR", navAria: "Page navigation",
    navScan: "Scan", navResults: "Results", navHow: "How it works", installApp: "Install App",
    heroTitle: "Turn giveaway posts<br><span>into an action list.</span>",
    heroLead: "Paste giveaway posts and WoolRadar extracts the prize, draw time, and entry requirements, scores how useful each prize really is, filters out useless fashion trinkets and hotel stays, then builds a reminder checklist and calendar file.",
    demoBtn: "One-tap demo", pasteMine: "Paste my posts",
    trust1: "✓ No sign-up", trust2: "✓ Works without a key", trust3: "✓ Local-rule fallback", trust4: "✓ Export .ics", trust5: "✓ Local Agent",
    previewAria: "Scan preview", catElectronics: "Electronics", score92: "92 pts", cashRedPacket: "Cash prize", score88: "88 pts",
    miniFiltered: "Lip gloss / hotel stay", filtered: "Filtered",
    inputTitle: "Paste post text",
    inputDesc: "Separate multiple posts with a line containing only <code>---</code>. Text is processed in your browser; it is only sent to OpenAI if you provide an API key.",
    inputLabel: "Giveaway post text",
    inputPlaceholder: "e.g. GIVEAWAY! Follow + like + comment to win an iPad. Draw date: Dec 20 at 8:00 PM…",
    apiKeyLabel: "OpenAI API Key (optional)", apiKeyPlaceholder: "sk-… (kept in page memory only)",
    modelLabel: "Model", useAiLabel: "Enhance extraction with OpenAI",
    analyzeBtn: "Start scan", sampleBtn: "Fill sample", clearBtn: "Clear",
    resultsTitle: "Scan results", copyBtn: "Copy checklist", icsBtn: "Export .ics calendar",
    statPosts: "Posts found", statGood: "Worth entering", statTop: "Top score",
    emptyInitial: "No results yet. Tap “One-tap demo” to see how it works in 3 seconds.",
    emptyNone: "No posts recognized. Please check the text.",
    checklistTitle: "Reminder checklist", checklistEmpty: "After scanning, a checkable action list will appear here.",
    checklistNone: "Nothing worth entering yet.",
    agentTitle: "Import into an Agent — queue draws on your own computer",
    agentDesc: "Turn your worthwhile list into a task file and run the local Agent on your own computer: it opens each link, prints the requirements and a suggested comment, and moves to the next one after you finish the follow/like/comment yourself and press Enter. Random pauses and a daily cap included — no captcha bypass, no bulk automation.",
    agentStep1Title: "Export tasks",
    agentStep1: "Scan your posts first, then download or copy <code>agent-tasks.json</code> (prize, draw time, requirements, suggested comment, link). Links in the post text are extracted automatically.",
    agentStep2Title: "Download the script",
    agentStep2: "Download <code>woolradar_agent.py</code> and put it in the same folder as the task file. Python 3 only — nothing to install.",
    agentStep3Title: "Run it on your computer",
    agentStep3: "Run <code>python3 woolradar_agent.py</code> in a terminal. It opens each giveaway page; press Enter when done. Import the resulting <code>agent-results.json</code> back here to see the status.",
    agentExportBtn: "Download agent-tasks.json", agentCopyBtn: "Copy task JSON", agentDownloadScript: "Download woolradar_agent.py",
    agentStatusDefault: "Scan for worthwhile results first, then export them here.",
    agentImportLabel: "Import task / result JSON to view status",
    agentImportEmpty: "Nothing imported yet. After running the Agent, import agent-results.json to see what is done or skipped.",
    how1Title: "Paste", how1: "Copy giveaway text from X, Instagram, TikTok, Reddit — anywhere. Separate multiple posts with ---.",
    how2Title: "Score & filter", how2: "Electronics, cash, appliances, and food score high; trinkets, hotel stays, and posts with no clear draw date are down-ranked or filtered.",
    how3Title: "Get reminded", how3: "Check items off and export an .ics file to your phone/computer calendar, with an alarm 1 hour before each draw.",
    footerBrand: "🐉 WoolRadar", bottomNavAria: "App bottom navigation",
    bottomPaste: "Paste", bottomResults: "Results", bottomHow: "How", bottomInstall: "Install",
    scoreLabel: "Usefulness", drawTime: "Draw", category: "Category", unknownDate: "Not stated",
    tagPriority: "Enter first", tagOk: "Worth entering", tagMaybe: "Maybe", reqUnknown: "Requirements not stated",
    filteredTag: "Filtered · {reason}",
    checklistItem: "Draw: {date}", checklistReq: "First: {reqs}",
    cat_cash: "Cash / vouchers", cat_appliance: "Appliances", cat_food: "Food & daily goods", cat_practical: "Practical goods", cat_other: "Other",
    filter_trinkets: "Fashion trinkets", filter_hotel: "Hotel lodging",
    reasonUnclear: "Prize value unclear", reasonMoney: "About ${amount}", reasonHasDate: "Clear draw date",
    reasonNoDate: "No clear draw date", reasonFollower: "Draws only at a follower milestone", reasonFiltered: "Filtered: {reason}", reasonAi: "AI extraction",
    req_follow: "Follow", req_like: "Like", req_save: "Save", req_comment: "Comment", req_repost: "Repost",
    req_coin: "Coin", req_triple: "Like+coin+save", req_tag: "Tag a friend", req_idea: "Post an idea", req_answer: "Write an answer",
    req_quiz: "Answer quiz", req_code: "Code word", req_checkin: "Check in", req_share: "Share",
    statusNeedInput: "Paste a post first, or tap the one-tap demo.", statusScanning: "Scanning…",
    statusAiDone: "AI-enhanced extraction complete.", statusLocalDone: "Local scan complete: {n} post(s).",
    statusFailed: "Scan failed: {msg}", statusSample: "Sample filled in — tap Start scan.", statusCleared: "Cleared.",
    statusCopied: "Checklist copied.", statusCopyFail: "Copy failed — please select the checklist text manually.",
    errNeedKey: "Enter an OpenAI API key first, or untick AI enhancement.",
    errOpenAi: "OpenAI request failed ({status}); fell back to local rules.",
    errAiEmpty: "AI returned nothing usable; fell back to local rules.",
    unknownPrize: "Unrecognized prize",
    checklistLine: "□ {prize} | Draw: {date} | {reqs} | {score} pts",
    icsSummary: "Giveaway draw: {prize}", icsDesc: "Requirements: {reqs}; usefulness score: {score}", icsAlarm: "Draw in 1 hour: {prize}",
    agentReady: "{n} Agent task(s) ready to download or copy.",
    agentNone: "No worthwhile tasks yet — scan some posts first.",
    agentDownloaded: "Downloaded {n} task(s). Put the file next to woolradar_agent.py and run it.",
    agentCopied: "Task JSON copied — save it as agent-tasks.json.",
    agentCopyFail: "Copy failed — please use the download button.",
    agentImported: "Imported {name}.", agentImportFail: "Import failed: {msg}", errNoTasks: "No tasks array in the JSON.",
    agentSummary: "{total} total · {done} done · {skipped} skipped · {pending} pending",
    stDone: "✅ Done", stSkipped: "⏭ Skipped", stPending: "⏳ Pending",
    openLink: "Open link", joiner: ", ",
    installHelp: "To install: browser menu → Add to Home Screen / Install app. iPhone Safari: Share button → Add to Home Screen."
  }
};
let lang = "zh";
try { lang = localStorage.getItem("woolradar-lang") === "en" ? "en" : "zh"; } catch (e) { /* private mode */ }
function t(key, vars) {
  let s = (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || key;
  if (vars) for (const k in vars) s = s.split("{" + k + "}").join(String(vars[k]));
  return s;
}

const SAMPLE_ZH = `宠粉抽奖！关注 + 点赞 + 收藏 + 评论，抽 1 位送 iPad 11，12月20日 20:00 开奖，中奖私信通知。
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

const SAMPLE_EN = `GIVEAWAY! Follow + like + save + comment to win an iPad 11. Draw date: Dec 20 at 8:00 PM. Winner announced by DM.
---
Cash drop: follow and comment "good luck" to win $52 cash. 10 winners. Winner announced Dec 18, 2026 at 9:30 PM.
---
Winter kitchen upgrade: like + repost to win an air fryer. Draw date: December 22 at 6:00 PM. Free shipping.
---
New lip gloss swatches: follow + comment to win a lip gloss set. Draw date: Dec 19.
---
Weekend treat: follow + like to win a free one-night hotel stay. Draw date: Dec 25.
---
Snack box giveaway: follow, like, and comment to win a beef jerky and nuts gift box. 5 winners. Draw date: Dec 21 at 12:00 PM.
---
Mystery prize! Just follow to enter. We draw when we reach 10,000 followers.`;
function currentSample() { return lang === "en" ? SAMPLE_EN : SAMPLE_ZH; }

const FILTERS = [
  { key: "trinkets", words: ["唇釉","口红","羊毛围巾","围巾","水晶手串","手串","捕梦网","挂件","拍拍灯","冰箱贴","小玩偶","毛绒玩具","豆袋沙发","野雪板","雪板","亲签","签名照","美甲","发夹","耳环","项链","手链","盲盒摆件",
    "lip gloss","lipstick","scarf","bracelet","necklace","earrings","fridge magnet","plush toy","plushie","signed photo","keychain","hair clip","dreamcatcher","nail polish"] },
  { key: "hotel", words: ["酒店","民宿","住宿","入住","房券","客房","度假村","温泉酒店","一晚住宿",
    "hotel stay","hotel","resort stay","resort","lodging","free night","one-night stay","one night stay","airbnb"] }
];
const USEFUL = [
  { key: "electronics", score: 34, words: ["iphone","ipad","手机","平板","电脑","笔记本","耳机","键盘","鼠标","显示器","显卡","相机","拍立得","手表","手环","充电宝","音箱","游戏机","ps5","switch",
    "phone","tablet","laptop","headphones","earbuds","keyboard","mouse","monitor","camera","smartwatch","power bank","speaker","console","airpods"] },
  { key: "cash", score: 32, words: ["现金","红包","京东卡","礼品卡","代金券","购物卡","话费","会员","大会员",
    "cash","gift card","voucher","coupon","paypal","venmo","amazon card"] },
  { key: "appliance", score: 28, words: ["空气炸锅","电饭煲","吸尘器","洗衣机","冰箱","空调","吹风机","电风扇","净水器","咖啡机","微波炉","烤箱",
    "air fryer","rice cooker","vacuum","washing machine","refrigerator","fridge","air conditioner","hair dryer","coffee maker","microwave","oven","blender"] },
  { key: "food", score: 22, words: ["零食","牛肉","坚果","奶茶","蛋糕","水果","大米","食用油","纸巾","抽纸","洗衣液","礼盒","面包卡",
    "snack","beef jerky","nuts","bubble tea","cake","groceries","gift box","chocolate","coffee beans"] },
  { key: "practical", score: 18, words: ["行李箱","背包","水杯","保温杯","枕头","椅子","台灯","护眼灯","雨伞","鞋","衣服","羽绒服",
    "suitcase","backpack","water bottle","tumbler","pillow","chair","lamp","umbrella","shoes","jacket"] }
];
const REQUIREMENT_DEFS = [
  ["follow", ["关注","follow"]], ["like", ["点赞","like"]], ["save", ["收藏","save","bookmark"]],
  ["comment", ["评论","comment"]], ["repost", ["转发","repost","retweet"]], ["coin", ["投币"]],
  ["triple", ["三连"]], ["tag", ["@好友","艾特好友","tag a friend","tag 2 friends","tag your"]],
  ["idea", ["发想法"]], ["answer", ["写回答"]], ["quiz", ["答题"]], ["code", ["口令"]],
  ["checkin", ["签到","check in"]], ["share", ["分享","share"]]
];

let results = [];
let hasScanned = false;
let lastImported = null;

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function splitPosts(text) {
  return text.split(/\n\s*---\s*\n|\n\s*—{3,}\s*\n/).map(s => s.trim()).filter(Boolean);
}
const MONTHS = { jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,sept:8,oct:9,nov:10,dec:11,
  january:0,february:1,march:2,april:3,june:5,july:6,august:7,september:8,october:9,november:10,december:11 };
function parseTimeOfDay(text, fallbackHour) {
  const m = text.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i);
  if (m) {
    let h = +m[1] % 12;
    if (/pm/i.test(m[3])) h += 12;
    return [h, +(m[2] || 0)];
  }
  const m24 = text.match(/(?:^|\s)(\d{1,2})[:：](\d{2})(?!\d)/);
  if (m24) return [+m24[1], +m24[2]];
  return [fallbackHour, 0];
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
  // English: "Dec 15", "December 15, 2026", "15 Dec", optional time anywhere after
  m = text.match(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{1,2})(?!\d)(?:st|nd|rd|th)?(?:,?\s*(20\d{2}))?/i)
   || text.match(/\b(\d{1,2})(?!\d)(?:st|nd|rd|th)?\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?(?:,?\s*(20\d{2}))?/i);
  if (m) {
    const monthFirst = isNaN(+m[1]);
    const mon = MONTHS[(monthFirst ? m[1] : m[2]).toLowerCase().replace(".", "")];
    const day = +(monthFirst ? m[2] : m[1]);
    const [hh, mm] = parseTimeOfDay(text.slice(m.index), 20);
    let d = new Date(m[3] ? +m[3] : now.getFullYear(), mon, day, hh, mm);
    if (!m[3] && d < now - 864e5) d.setFullYear(d.getFullYear()+1);
    return d;
  }
  if (/明天|tomorrow/i.test(text)) { const d=new Date(now); d.setDate(d.getDate()+1); d.setHours(20,0,0,0); return d; }
  if (/今晚|今天|tonight|today/i.test(text)) { const d=new Date(now); d.setHours(20,0,0,0); return d; }
  return null;
}
function extractPrize(text) {
  const patterns = [
    /(?:奖品|礼品|奖项)\s*[:：]\s*([^，。；\n]{2,40})/,
    /(?:prize|gift)\s*[:：]\s*([^.,;\n]{2,48})/i,
    /\bwin\s+(?:an?|the|one|1)?\s*([^.,;\n]{2,48}?)(?=\s*(?:\.|,|;|draw date|winner|on\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)|\d{1,2}\s*(?:am|pm)|$))/i,
    /(?:送|赠送|赢取|获得)\s*(?:\d+\s*[位名份个台支套箱]?\s*)?([^，。；\n]{2,36}?)(?=\s*(?:，|,|。|；|;|\d{1,2}月|20\d{2}|开奖|抽奖|$))/,
    /抽(?!奖)\s*(?:\d+\s*[位名份个台支套箱]?\s*)?([^，。；\n]{2,36}?)(?=\s*(?:，|,|。|；|;|\d{1,2}月|20\d{2}|开奖|抽奖|$))/,
    /(?:免费|0元)\s*([^，。；\n]{2,30})/,
    /\bfree\s+([^.,;\n]{2,40})/i
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m && m[1].trim().length >= 2) {
      return m[1].trim().replace(/^(一位|1位|一位粉丝)/,"").replace(/\s+(?:for|to)\s+\d+\s+winners?$/i,"");
    }
  }
  const hit = USEFUL.flatMap(c => c.words).find(w => text.toLowerCase().includes(w.toLowerCase()));
  return hit ? hit : text.slice(0, 28) + (text.length > 28 ? "…" : "");
}
function extractUrl(text) {
  const m = String(text || "").match(/https?:\/\/[^\s，。；、）)】]+/);
  return m ? m[0].replace(/[.,;]+$/, "") : "";
}
function suggestedComment(prize, categoryKey) {
  const templates = lang === "en" ? [
    `The ${prize} would be so useful — hope I win, good luck everyone!`,
    `Entering for the ${prize}, please tag me when the winner is announced`,
    `I could really use the ${prize}. Fingers crossed!`,
    `Trying my luck for the ${prize}, thanks for the giveaway!`,
    `All steps done — hope this one is mine`
  ] : [
    `这个${prize}真的很实用，希望能抽中，祝大家好运`,
    `蹲一下${prize}，开奖记得踢我一下`,
    `${prize}正好用得上，参与一下，期待好消息`,
    `来试试运气，${prize}太香了`,
    `已完成要求，希望这次能轮到我`
  ];
  let h = 0;
  for (const ch of String(prize || categoryKey || "")) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return templates[h % templates.length];
}
function reqLabel(key) { return I18N[lang]["req_" + key] || key; }
function catLabel(key) { return key === "electronics" ? t("catElectronics") : t("cat_" + key); }
function reasonText(r) {
  return (r.reasonParts || []).map(p => {
    if (p.type === "cats") return p.keys.map(catLabel).join(" / ");
    if (p.type === "unclear") return t("reasonUnclear");
    if (p.type === "money") return t("reasonMoney", { amount: p.amount });
    if (p.type === "hasDate") return t("reasonHasDate");
    if (p.type === "noDate") return t("reasonNoDate");
    if (p.type === "follower") return t("reasonFollower");
    if (p.type === "filtered") return t("reasonFiltered", { reason: t("filter_" + p.key) });
    if (p.type === "raw") return p.text;
    return "";
  }).filter(Boolean).join(lang === "en" ? "; " : "；");
}

function analyzeLocal(text) {
  return splitPosts(text).map((raw) => {
    const lower = raw.toLowerCase();
    const filter = FILTERS.find(f => f.words.some(w => lower.includes(w.toLowerCase())));
    const cats = USEFUL.filter(c => c.words.some(w => lower.includes(w.toLowerCase())));
    const requirements = REQUIREMENT_DEFS.filter(([, words]) =>
      words.some(w => /[a-z]/i.test(w) ? new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(raw) : raw.includes(w))
    ).map(([key]) => key);
    const date = parseDate(raw);
    const money = raw.match(/(\d+(?:\.\d+)?)\s*元/) || raw.match(/\$\s*(\d+(?:\.\d+)?)/) || raw.match(/(\d+(?:\.\d+)?)\s*(?:dollars?|usd)\b/i);
    let score = 28;
    const reasonParts = [];
    if (cats.length) { score += Math.max(...cats.map(c => c.score)); reasonParts.push({ type: "cats", keys: cats.map(c => c.key) }); }
    else reasonParts.push({ type: "unclear" });
    if (money) { score += Math.min(18, Math.round(Math.log10(+money[1]+1) * 9)); reasonParts.push({ type: "money", amount: money[1] }); }
    if (date) { score += 14; reasonParts.push({ type: "hasDate" }); }
    else { score -= 16; reasonParts.push({ type: "noDate" }); }
    if (/满\s*\d+\s*[万千]?\s*粉|涨粉|粉丝数|reach(?:es|ing)?\s+[\d,]+\s*(?:k\s*)?followers|[\d,]+\s*(?:k\s*)?followers?\s+(?:milestone|goal)|follower milestone/i.test(raw)) {
      score -= 18; reasonParts.push({ type: "follower" });
    }
    score -= Math.max(0, requirements.length - 3) * 3;
    if (filter) { score = Math.min(score, 12); reasonParts.unshift({ type: "filtered", key: filter.key }); }
    score = Math.max(0, Math.min(100, Math.round(score)));
    return {
      prize: extractPrize(raw), date, requirements, score,
      categoryKey: cats[0]?.key || "other", filtered: Boolean(filter),
      filterKey: filter?.key || "", reasonParts, raw,
      url: extractUrl(raw)
    };
  }).sort((a,b) => b.score - a.score);
}

async function analyzeWithOpenAI(text) {
  const key = els.apiKey.value.trim();
  if (!key) throw new Error(t("errNeedKey"));
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
    body: JSON.stringify({
      model: els.model.value.trim() || "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "You extract giveaway posts (Chinese or English). Return JSON only: {\"items\":[{\"prize\":\"\",\"date\":\"ISO local datetime or empty\",\"requirements\":[\"follow|like|save|comment|repost|share|tag\"],\"category\":\"electronics|cash|appliance|food|practical|other\",\"score\":0,\"filtered\":false,\"filterReason\":\"trinkets|hotel or empty\",\"reason\":\"short reason in " + (lang === "en" ? "English" : "Chinese") + "\"}]}. Score usefulness 0-100. Filter useless fashion trinkets and hotel lodging. Prefer electronics, cash, appliances, food, daily necessities. Penalize no explicit draw date and follower-milestone draws." },
        { role: "user", content: text }
      ]
    })
  });
  if (!res.ok) throw new Error(t("errOpenAi", { status: res.status }));
  const data = await res.json();
  const parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
  if (!Array.isArray(parsed.items) || !parsed.items.length) throw new Error(t("errAiEmpty"));
  const validCats = ["electronics","cash","appliance","food","practical","other"];
  return parsed.items.map(x => ({
    prize: String(x.prize || t("unknownPrize")),
    date: x.date ? new Date(x.date) : null,
    requirements: Array.isArray(x.requirements) ? x.requirements.map(String) : [],
    score: Math.max(0, Math.min(100, Number(x.score) || 0)),
    categoryKey: validCats.includes(x.category) ? x.category : "other",
    filtered: Boolean(x.filtered),
    filterKey: ["trinkets","hotel"].includes(x.filterReason) ? x.filterReason : (x.filtered ? "trinkets" : ""),
    reasonParts: [{ type: "raw", text: String(x.reason || t("reasonAi")) }], raw: "",
    url: extractUrl(String(x.url || ""))
  })).sort((a,b)=>b.score-a.score);
}

function fmtDate(d) {
  if (!d || isNaN(d)) return t("unknownDate");
  return d.toLocaleString(lang === "en" ? "en-US" : "zh-CN",
    { month:"numeric", day:"numeric", weekday:"short", hour:"2-digit", minute:"2-digit", hour12: lang === "en" });
}
function render() {
  const good = results.filter(r => !r.filtered && r.score >= 45);
  const filtered = results.filter(r => r.filtered);
  els.stats.innerHTML = [
    [results.length, t("statPosts")], [good.length, t("statGood")], [filtered.length, t("filtered")],
    [results.length ? Math.max(...results.map(r=>r.score)) : "—", t("statTop")]
  ].map(([v,l])=>`<div><strong>${escapeHtml(v)}</strong><span>${escapeHtml(l)}</span></div>`).join("");

  els.cards.innerHTML = results.length ? results.map(r => `
    <article class="card ${r.filtered ? "filtered" : ""}">
      <div class="card-top"><div class="prize">${escapeHtml(r.prize)}</div>
      <div class="score"><b>${r.score}</b><span>${escapeHtml(t("scoreLabel"))}</span></div></div>
      <p class="meta">🗓 ${escapeHtml(t("drawTime"))}：${escapeHtml(fmtDate(r.date))}<br>🏷 ${escapeHtml(t("category"))}：${escapeHtml(catLabel(r.categoryKey))}</p>
      <div class="tags">
        ${r.filtered ? `<span class="tag bad">${escapeHtml(t("filteredTag", { reason: t("filter_" + r.filterKey) }))}</span>` : `<span class="tag">${escapeHtml(r.score>=70?t("tagPriority"):r.score>=45?t("tagOk"):t("tagMaybe"))}</span>`}
        ${r.requirements.length ? r.requirements.map(x=>`<span class="tag req">${escapeHtml(reqLabel(x))}</span>`).join("") : `<span class="tag">${escapeHtml(t("reqUnknown"))}</span>`}
      </div>
      <p class="reason">${escapeHtml(reasonText(r))}</p>
    </article>`).join("")
    : `<div class="empty">${escapeHtml(hasScanned ? t("emptyNone") : t("emptyInitial"))}</div>`;

  const todo = results.filter(r => !r.filtered && r.score >= 45);
  els.checklist.innerHTML = todo.length ? todo.map((r,i)=>`
    <li><input type="checkbox" id="todo-${i}"><label for="todo-${i}">
      <strong>${escapeHtml(r.prize)}</strong> · ${escapeHtml(t("checklistItem", { date: fmtDate(r.date) }))}
      ${r.requirements.length ? `· ${escapeHtml(t("checklistReq", { reqs: r.requirements.map(reqLabel).join(t("joiner")) }))}` : ""}
    </label></li>`).join("")
    : `<li class="empty-li">${escapeHtml(hasScanned ? t("checklistNone") : t("checklistEmpty"))}</li>`;
  els.checklist.querySelectorAll("input").forEach(cb =>
    cb.addEventListener("change", () => cb.closest("li").classList.toggle("done", cb.checked)));
  els.copyBtn.disabled = !todo.length;
  els.icsBtn.disabled = !todo.some(r => r.date && !isNaN(r.date));
  if (els.agentExportBtn) els.agentExportBtn.disabled = !todo.length;
  if (els.agentCopyBtn) els.agentCopyBtn.disabled = !todo.length;
  if (els.agentStatus) els.agentStatus.textContent = todo.length ? t("agentReady", { n: todo.length }) : t("agentStatusDefault");
}

async function analyze() {
  const text = els.input.value.trim();
  if (!text) { els.status.textContent = t("statusNeedInput"); return; }
  els.status.textContent = t("statusScanning");
  try {
    if (els.useAi.checked) {
      try { results = await analyzeWithOpenAI(text); els.status.textContent = t("statusAiDone"); }
      catch (e) { results = analyzeLocal(text); els.status.textContent = e.message; }
    } else {
      results = analyzeLocal(text);
      els.status.textContent = t("statusLocalDone", { n: results.length });
    }
    hasScanned = true;
    render();
    document.getElementById("results").scrollIntoView({ behavior:"smooth", block:"start" });
  } catch (e) {
    els.status.textContent = t("statusFailed", { msg: e.message });
  }
}

function checklistText() {
  return results.filter(r=>!r.filtered && r.score>=45)
    .map(r=>t("checklistLine", { prize: r.prize, date: fmtDate(r.date),
      reqs: r.requirements.map(reqLabel).join(t("joiner")) || t("reqUnknown"), score: r.score }))
    .join("\n");
}
function icsEscape(s){return String(s).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n");}
function icsDate(d){return d.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";}
function exportIcs() {
  const items = results.filter(r=>!r.filtered && r.score>=45 && r.date && !isNaN(r.date));
  const body = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//WoolRadar//Giveaway Radar//" + lang.toUpperCase(),"CALSCALE:GREGORIAN"];
  items.forEach((r,i)=>{
    const end = new Date(r.date.getTime()+30*60000);
    body.push("BEGIN:VEVENT",`UID:woolradar-${Date.now()}-${i}@local`,
      `DTSTAMP:${icsDate(new Date())}`,`DTSTART:${icsDate(r.date)}`,`DTEND:${icsDate(end)}`,
      `SUMMARY:${icsEscape(t("icsSummary", { prize: r.prize }))}`,
      `DESCRIPTION:${icsEscape(t("icsDesc", { reqs: r.requirements.map(reqLabel).join(t("joiner")) || t("unknownDate"), score: r.score }))}`,
      "BEGIN:VALARM","TRIGGER:-PT1H","ACTION:DISPLAY",`DESCRIPTION:${icsEscape(t("icsAlarm", { prize: r.prize }))}`,"END:VALARM","END:VEVENT");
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
    language: lang,
    generated_at: new Date().toISOString(),
    instructions: "Run woolradar_agent.py on your own computer. It opens each link and waits for you to finish manually. No captcha bypass, no bulk automation.",
    tasks: todo.map((r, i) => ({
      id: `task-${i + 1}`,
      prize: r.prize,
      draw_time: r.date && !isNaN(r.date) ? r.date.toISOString() : null,
      draw_time_text: fmtDate(r.date),
      requirements: r.requirements.map(reqLabel),
      suggested_comment: suggestedComment(r.prize, r.categoryKey),
      url: r.url || "",
      score: r.score,
      category: catLabel(r.categoryKey),
      status: "pending"
    }))
  };
}
function agentTasksJson() { return JSON.stringify(buildAgentTasks(), null, 2); }
function downloadAgentTasks() {
  const payload = buildAgentTasks();
  if (!payload.tasks.length) { els.agentStatus.textContent = t("agentNone"); return; }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }));
  a.download = "agent-tasks.json"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  els.agentStatus.textContent = t("agentDownloaded", { n: payload.tasks.length });
}
async function copyAgentTasks() {
  try {
    await navigator.clipboard.writeText(agentTasksJson());
    els.agentStatus.textContent = t("agentCopied");
  } catch { els.agentStatus.textContent = t("agentCopyFail"); }
}
function renderImportedAgent(data) {
  const tasks = Array.isArray(data) ? data : data?.tasks;
  if (!Array.isArray(tasks) || !tasks.length) throw new Error(t("errNoTasks"));
  lastImported = data;
  const counts = { done: 0, skipped: 0, pending: 0 };
  tasks.forEach(tk => { counts[tk.status === "done" ? "done" : tk.status === "skipped" ? "skipped" : "pending"]++; });
  const label = { done: t("stDone"), skipped: t("stSkipped"), pending: t("stPending") };
  els.agentImportList.innerHTML =
    `<p class="agent-summary">${escapeHtml(t("agentSummary", { total: tasks.length, done: counts.done, skipped: counts.skipped, pending: counts.pending }))}</p>` +
    tasks.map(tk => {
      const st = tk.status === "done" ? "done" : tk.status === "skipped" ? "skipped" : "pending";
      const url = extractUrl(String(tk.url || ""));
      return `<div class="agent-item ${st}"><span>${escapeHtml(label[st])}</span><strong>${escapeHtml(tk.prize || t("unknownPrize"))}</strong>` +
        `<small>${escapeHtml(tk.draw_time_text || tk.draw_time || t("unknownDate"))}` +
        `${Array.isArray(tk.requirements) && tk.requirements.length ? " · " + escapeHtml(tk.requirements.join(t("joiner"))) : ""}</small>` +
        `${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openLink"))}</a>` : ""}</div>`;
    }).join("");
}
async function importAgentFile(file) {
  if (!file) return;
  try {
    renderImportedAgent(JSON.parse(await file.text()));
    els.agentStatus.textContent = t("agentImported", { name: file.name });
  } catch (e) {
    els.agentStatus.textContent = t("agentImportFail", { msg: e.message });
  }
}

/* ---------------- language switching ---------------- */
function applyLanguage(next, save) {
  const prevSample = lang === "en" ? SAMPLE_EN : SAMPLE_ZH;
  lang = next === "en" ? "en" : "zh";
  if (save !== false) { try { localStorage.setItem("woolradar-lang", lang); } catch (e) { /* ignore */ } }
  document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  document.title = t("pageTitle");
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("metaDesc"));
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll("[data-lang]").forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  const mobileLabel = $("langToggleMobileLabel");
  if (mobileLabel) mobileLabel.textContent = lang === "en" ? "中文" : "EN";
  // If the textarea still holds the other language's sample, swap it too.
  if (els.input.value.trim() === prevSample.trim()) els.input.value = currentSample();
  els.status.textContent = "";
  render();
  if (lastImported) { try { renderImportedAgent(lastImported); } catch (e) { /* keep list */ } }
  else if (els.agentImportList) els.agentImportList.innerHTML = `<p class="empty-li">${escapeHtml(t("agentImportEmpty"))}</p>`;
}
document.querySelectorAll("[data-lang]").forEach(btn =>
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang)));
const langToggleMobile = $("langToggleMobile");
if (langToggleMobile) langToggleMobile.addEventListener("click", () => applyLanguage(lang === "en" ? "zh" : "en"));

$("analyzeBtn").addEventListener("click", analyze);
$("sampleBtn").addEventListener("click", ()=>{ els.input.value = currentSample(); els.status.textContent = t("statusSample"); });
$("demoBtn").addEventListener("click", ()=>{ els.input.value = currentSample(); analyze(); });
$("clearBtn").addEventListener("click", ()=>{ els.input.value=""; results=[]; hasScanned=false; render(); els.status.textContent = t("statusCleared"); });
els.copyBtn.addEventListener("click", async ()=>{
  try { await navigator.clipboard.writeText(checklistText()); els.status.textContent = t("statusCopied"); }
  catch { els.status.textContent = t("statusCopyFail"); }
});
els.icsBtn.addEventListener("click", exportIcs);
if (els.agentExportBtn) els.agentExportBtn.addEventListener("click", downloadAgentTasks);
if (els.agentCopyBtn) els.agentCopyBtn.addEventListener("click", copyAgentTasks);
if (els.agentImport) els.agentImport.addEventListener("change", () => importAgentFile(els.agentImport.files[0]));
applyLanguage(lang, false);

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
  else alert(t("installHelp"));
}));
