# 🐉 WoolRadar — 羊毛雷达

> Paste a giveaway post. Get a scored, filtered, calendar-ready action list.

WoolRadar is a mobile-first **Progressive Web App (PWA)** for people who enter
online giveaways （抽奖 / 薅羊毛）. Paste giveaway posts from Weibo, Xiaohongshu,
Bilibili, Douyin, or anywhere else, and WoolRadar extracts the prize, draw
time, and participation requirements, scores how useful each prize actually
is, filters out low-value fashion trinkets and hotel stays, and turns what is
left into a reminder checklist you can export to your calendar (`.ics`).

Built for the **Merry Shipmas** online hackathon (sponsored by OpenAI):
ship a real product, put it online, and find real users.

## Features

- 📋 **Paste-to-parse** — one post, or many posts separated by a line of `---`
- 🎯 **Usefulness score (0–100)** — electronics, cash, appliances, food, and
  daily necessities score high; vague prizes and follower-milestone draws are
  penalized
- 🚫 **Smart filters** — useless fashion trinkets (lip glaze, scarves,
  bracelets, fridge magnets, small plush toys, signed photos…) and hotel /
  lodging prizes are filtered out automatically
- 🗓 **Reminder checklist + `.ics` export** — calendar events with a
  1-hour-before alarm for every worthwhile draw
- 🤖 **Optional OpenAI enhancement** — bring your own API key for smarter
  extraction; without a key, built-in local rules keep the demo fully working
- 📱 **Installable PWA** — add to home screen, standalone app window,
  bottom navigation, works offline after first load
- 🔒 **Private by default** — text is processed in your browser; your API key
  stays in page memory and is never stored or committed

## Try the demo

Open the app and tap **一键示例演示** (one-tap demo). Seven sample posts are
scanned instantly: an iPad, cash, an air fryer, and a snack box rank at the
top, while lip glaze and a hotel stay are filtered out.

## Run locally

No build step, no dependencies. Any static server works:

```bash
cd merry-shipmas-woolradar
python3 -m http.server 8000
# open http://localhost:8000
```

> Note: service workers (offline / install) require `localhost` or HTTPS —
> opening `index.html` via `file://` still shows the UI and local parsing,
> but PWA install/offline will not register.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Choose the `main` branch and `/ (root)`, then save.
4. Your app is live at `https://<username>.github.io/<repo>/` — HTTPS included,
   so PWA install and offline mode work out of the box.

## Install as an app (PWA)

- **Android (Chrome):** open the deployed URL → menu (⋮) → **Install app /
  Add to Home screen**. Or tap the in-app **安装** button when it appears.
- **iPhone / iPad (Safari):** open the URL → **Share** → **Add to Home
  Screen**. It launches full-screen with its own icon.
- **Desktop (Chrome/Edge):** click the install icon in the address bar.

After the first visit, the app shell is cached by the service worker and the
local-rule scanner works fully offline. (OpenAI enhancement naturally needs
network + your key.)

## Optional: OpenAI enhancement

Tick **用 OpenAI 增强提取**, paste your own OpenAI API key, and pick a model
(default `gpt-4o-mini`). The browser calls the OpenAI Chat Completions API
directly and asks for structured JSON extraction. If the call fails for any
reason, WoolRadar silently falls back to local rules so the demo never breaks.

⚠️ Bring-your-own-key from the browser is fine for a hackathon demo and
personal use. For a public product, proxy requests through your own backend
so keys are never exposed to end users.

## Roadmap: native apps with Capacitor

The same static codebase can ship to the app stores via
[Capacitor](https://capacitorjs.com/):

```bash
npm init -y
npm install @capacitor/core @capacitor/cli
npx cap init WoolRadar com.example.woolradar --web-dir=.
npm install @capacitor/android @capacitor/ios
npx cap add android
npx cap add ios        # requires macOS + Xcode
npx cap sync
npx cap open android   # build / run in Android Studio
npx cap open ios       # build / run in Xcode
```

Future native-only upgrades: push notifications before draw time, share-sheet
import (“share this post to WoolRadar”), and background result checking.

## Project structure

```text
.
├── index.html          # App shell (Chinese UI, mobile-first)
├── styles.css          # Dragon-girl purple theme, bottom nav on mobile
├── app.js              # Local parser, scoring, filters, .ics, OpenAI, PWA
├── manifest.json       # PWA manifest
├── sw.js               # Service worker (offline cache)
└── icons/              # 192 / 512 / maskable / apple-touch icons
```

## Hackathon notes

- **Event:** Merry Shipmas (online, global; OpenAI among the sponsors)
- **Deadline:** Dec 19, 23:59 PT
- **Goal:** ship something real, get it online, find real users
- **Why this:** giveaway hunting is a daily habit for millions of users in
  China, but posts are unstructured, prizes are often useless, and draw
  times are easy to miss. WoolRadar turns noise into a plan in seconds.

## License

[MIT](LICENSE)
