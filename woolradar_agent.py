#!/usr/bin/env python3
"""WoolRadar local agent bridge.

Run this on your own computer with an ``agent-tasks.json`` exported from the
WoolRadar app. The script walks through the list one task at a time: it opens
the giveaway link in your default browser, prints the requirements and a
suggested comment, then waits for you to finish and press Enter.

Human-in-the-loop by design:
  * It does NOT log in for you, click, like, follow, or comment automatically.
  * It does NOT bypass captchas, risk controls, or platform limits.
  * It pauses a random amount of time between tasks and enforces a daily cap.

Standard library only. Usage:
    python3 woolradar_agent.py                 # reads ./agent-tasks.json
    python3 woolradar_agent.py my-tasks.json
    python3 woolradar_agent.py --limit 10      # at most 10 tasks today
    python3 woolradar_agent.py --dry-run       # preview without opening links
"""

import argparse
import json
import random
import sys
import time
import webbrowser
from datetime import date
from pathlib import Path

STATE_FILE = Path("woolradar-agent-state.json")
RESULTS_FILE = Path("agent-results.json")


def load_tasks(path):
    data = json.loads(Path(path).read_text(encoding="utf-8"))
    tasks = data.get("tasks") if isinstance(data, dict) else data
    if not isinstance(tasks, list):
        raise ValueError("任务文件格式不对：需要包含 tasks 数组的 JSON。")
    return [t for t in tasks if isinstance(t, dict)]


def load_state():
    if STATE_FILE.exists():
        try:
            state = json.loads(STATE_FILE.read_text(encoding="utf-8"))
            if isinstance(state, dict):
                return state
        except (ValueError, OSError):
            pass
    return {"date": "", "done_today": 0, "completed_ids": []}


def save_state(state):
    STATE_FILE.write_text(
        json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def save_results(tasks):
    payload = {
        "version": 1,
        "source": "woolradar-agent",
        "updated_at": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "tasks": tasks,
    }
    RESULTS_FILE.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8"
    )


def show_task(index, total, task):
    print("\n" + "=" * 56)
    print(f"[{index}/{total}] 奖品：{task.get('prize') or '未识别奖品'}")
    draw = task.get("draw_time_text") or task.get("draw_time") or "未写明"
    print(f"开奖时间：{draw}")
    reqs = task.get("requirements") or []
    print(f"参与要求：{'、'.join(reqs) if reqs else '未写明，请看原帖'}")
    comment = task.get("suggested_comment") or ""
    if comment:
        print(f"建议评论（复制后按你的语气改一下）：{comment}")
    url = (task.get("url") or "").strip()
    print(f"链接：{url if url else '（任务里没有链接，请手动打开原帖）'}")
    return url


def main():
    parser = argparse.ArgumentParser(description="WoolRadar 本地 Agent：逐个打开抽奖任务，你确认后再继续。")
    parser.add_argument("tasks", nargs="?", default="agent-tasks.json",
                        help="App 导出的任务文件（默认 agent-tasks.json）")
    parser.add_argument("--limit", type=int, default=20,
                        help="每日上限，默认 20，防止刷太快触发风控")
    parser.add_argument("--min-delay", type=float, default=20,
                        help="任务之间最短随机停顿秒数（默认 20）")
    parser.add_argument("--max-delay", type=float, default=60,
                        help="任务之间最长随机停顿秒数（默认 60）")
    parser.add_argument("--dry-run", action="store_true",
                        help="只预览清单，不打开浏览器、不记录完成")
    parser.add_argument("--no-open", action="store_true",
                        help="不自动打开链接，只打印任务")
    args = parser.parse_args()

    if args.limit < 1:
        print("每日上限至少为 1。")
        return 2
    if args.max_delay < args.min_delay:
        args.max_delay = args.min_delay

    try:
        tasks = load_tasks(args.tasks)
    except FileNotFoundError:
        print(f"找不到任务文件：{args.tasks}")
        print("先在 WoolRadar App 的 Agent 页导出 agent-tasks.json，放到本脚本同一文件夹。")
        return 2
    except (ValueError, OSError) as exc:
        print(f"读取任务文件失败：{exc}")
        return 2

    pending = [t for t in tasks if t.get("status") != "done"]
    print(f"🐉 WoolRadar Agent：共 {len(tasks)} 条任务，待处理 {len(pending)} 条。")
    print("人机协作模式：我负责排队、打开链接、提醒要求；关注/点赞/评论请你手动完成。")
    print("不会绕过验证码，不会批量刷。遇到平台提示操作频繁就停下，改天再来。")

    if args.dry_run:
        for i, task in enumerate(pending, 1):
            show_task(i, len(pending), task)
        print("\n预览结束（--dry-run，未打开任何链接）。")
        return 0

    state = load_state()
    today = date.today().isoformat()
    if state.get("date") != today:
        state = {"date": today, "done_today": 0,
                 "completed_ids": state.get("completed_ids", [])}
    completed_ids = set(state.get("completed_ids", []))
    pending = [t for t in pending if t.get("id") not in completed_ids]
    remaining = args.limit - int(state.get("done_today", 0))
    if remaining <= 0:
        print(f"今天已完成 {state['done_today']} 条，达到每日上限 {args.limit}，明天再来。")
        return 0
    queue = pending[:remaining]
    if len(pending) > len(queue):
        print(f"按每日上限，今天先做 {len(queue)} 条，剩下 {len(pending) - len(queue)} 条明天继续。")

    done_now = 0
    for i, task in enumerate(queue, 1):
        url = show_task(i, len(queue), task)
        if url.startswith(("http://", "https://")) and not args.no_open:
            webbrowser.open(url)
            print("已在浏览器打开链接。")
        try:
            answer = input("做完按回车继续；输入 s 跳过，q 退出：").strip().lower()
        except (EOFError, KeyboardInterrupt):
            print("\n已停止，进度已保存。")
            break
        if answer == "q":
            print("已退出，进度已保存。")
            break
        if answer == "s":
            task["status"] = "skipped"
            print("已跳过。")
        else:
            task["status"] = "done"
            done_now += 1
            state["done_today"] = int(state.get("done_today", 0)) + 1
            if task.get("id"):
                completed_ids.add(task["id"])
            state["completed_ids"] = sorted(completed_ids)
            print(f"✓ 已记录完成（今天 {state['done_today']}/{args.limit}）。")
        save_state(state)
        save_results(tasks)

        if i < len(queue):
            delay = random.uniform(args.min_delay, args.max_delay)
            print(f"随机停顿 {delay:.0f} 秒，模仿真人节奏……（Ctrl+C 可停止）")
            try:
                time.sleep(delay)
            except KeyboardInterrupt:
                print("\n已停止，进度已保存。")
                break

    save_state(state)
    save_results(tasks)
    print(f"\n本次完成 {done_now} 条。结果已写入 {RESULTS_FILE}，"
          "可导入 WoolRadar App 的 Agent 页查看状态。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
