#!/usr/bin/env python3
"""
親子でまなぶ恐竜ラボ 英語音声MP3 一括生成スクリプト
Voice: en-US-AnaNeural（恐竜ABCと同じ、明るく元気なネイティブ英語音声）
対象:
  1. public/audio/learn/days/     (7つの曜日: sunday.mp3 〜 saturday.mp3)
  2. public/audio/learn/numbers/  (かずと桁: 0.mp3 〜 100.mp3)
  3. public/audio/learn/clock/    (とけい5分きざみ: 1-00.mp3 〜 12-55.mp3)
"""
import asyncio
import os
import edge_tts

VOICE = "en-US-AnaNeural"
ROOT = os.getcwd()

DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

EN_ONES = [
    "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen",
]
EN_TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]

def num_to_en(n: int) -> str:
    if n == 100:
        return "One hundred"
    if n < 20:
        return EN_ONES[n]
    t, o = divmod(n, 10)
    return EN_TENS[t] if o == 0 else f"{EN_TENS[t]}-{EN_ONES[o].lower()}"

def clock_to_en(h: int, m: int) -> str:
    h_word = EN_ONES[h]
    if m == 0:
        return f"It is {h_word} o'clock."
    if m < 10:
        return f"It is {h_word} oh {EN_ONES[m].lower()}."
    return f"It is {h_word} {num_to_en(m).lower()}."

async def gen_one(text: str, out_path: str):
    if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
        return
    comm = edge_tts.Communicate(text, VOICE, rate="+0%", pitch="+2Hz")
    await comm.save(out_path)

async def main():
    days_dir = os.path.join(ROOT, "public/audio/learn/days")
    nums_dir = os.path.join(ROOT, "public/audio/learn/numbers")
    clk_dir = os.path.join(ROOT, "public/audio/learn/clock")
    for d in (days_dir, nums_dir, clk_dir):
        os.makedirs(d, exist_ok=True)

    jobs = []
    # 1. Days (7)
    for day in DAYS:
        jobs.append((f"{day}!", os.path.join(days_dir, f"{day.lower()}.mp3")))

    # 2. Numbers 0-100 (101)
    for n in range(0, 101):
        jobs.append((f"{num_to_en(n)}!", os.path.join(nums_dir, f"{n}.mp3")))

    # 3. Clock 5-min steps 1:00..12:55 (144)
    for h in range(1, 13):
        for m in range(0, 60, 5):
            fname = f"{h}-{m:02d}.mp3"
            jobs.append((clock_to_en(h, m), os.path.join(clk_dir, fname)))

    print(f"Total audio jobs: {len(jobs)}")
    batch_size = 10
    for i in range(0, len(jobs), batch_size):
        batch = jobs[i : i + batch_size]
        await asyncio.gather(*(gen_one(t, p) for t, p in batch))
        done = min(i + batch_size, len(jobs))
        if done % 30 == 0 or done == len(jobs):
            print(f"Progress: {done}/{len(jobs)}")

    print("All audio files generated successfully!")

if __name__ == "__main__":
    asyncio.run(main())
