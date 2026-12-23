#!/usr/bin/env python3
"""
追加ネイティブ音声MP3 一括生成スクリプト
- 英語 (en-US-AnaNeural):
    1. public/audio/learn/world/   (12か国・地域)
    2. public/audio/learn/words/   (いろ・かたち・はんたいことば・からだのパーツ 30語)
- 日本語 (ja-JP-NanamiNeural):
    3. public/audio/learn/counters/ (かぞえかた 6単位×1〜10 = 60語、「はっぴき」等の促音も正確)
"""
import asyncio
import os
import re
import edge_tts

VOICE_EN = "en-US-AnaNeural"
VOICE_JA = "ja-JP-NanamiNeural"
ROOT = os.getcwd()

WORLD_EN = [
    "United States", "Canada", "Japan", "Mongolia", "China", "Argentina",
    "United Kingdom", "Germany", "Morocco", "Tanzania", "Australia", "Antarctica",
]

WORDS_EN = [
    # Colors & Shapes
    "Red", "Blue", "Green", "Yellow", "Orange", "Purple",
    "Circle", "Triangle", "Square", "Star",
    # Opposites
    "Big", "Small", "Long", "Short", "Fast", "Slow",
    "Heavy", "Light", "Tall", "Low", "Hard", "Soft",
    # Body parts
    "Head", "Eye", "Tooth", "Neck", "Back", "Tail", "Foot", "Claw",
]

COUNTERS_JA = {
    "hiki": ["いっぴき", "にひき", "さんびき", "よんひき", "ごひき", "ろっぴき", "ななひき", "はっぴき", "きゅうひき", "じゅっぴき"],
    "tou":  ["いっとう", "にとう", "さんとう", "よんとう", "ごとう", "ろくとう", "ななとう", "はっとう", "きゅうとう", "じゅっとう"],
    "ko":   ["いっこ", "にこ", "さんこ", "よんこ", "ごこ", "ろっこ", "ななこ", "はっこ", "きゅうこ", "じゅっこ"],
    "mai":  ["いちまい", "にまい", "さんまい", "よんまい", "ごまい", "ろくまい", "ななまい", "はちまい", "きゅうまい", "じゅうまい"],
    "hon":  ["いっぽん", "にほん", "さんぼん", "よんほん", "ごほん", "ろっぽん", "ななほん", "はっぽん", "きゅうほん", "じゅっぽん"],
    "nin":  ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ろくにん", "ななにん", "はちにん", "きゅうにん", "じゅうにん"],
}

def slug(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")

async def gen_one(text: str, voice: str, out_path: str):
    if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
        return
    pitch = "+2Hz" if voice == VOICE_EN else "+0Hz"
    comm = edge_tts.Communicate(text, voice, rate="+0%", pitch=pitch)
    await comm.save(out_path)

async def main():
    world_dir = os.path.join(ROOT, "public/audio/learn/world")
    words_dir = os.path.join(ROOT, "public/audio/learn/words")
    cnt_dir = os.path.join(ROOT, "public/audio/learn/counters")
    for d in (world_dir, words_dir, cnt_dir):
        os.makedirs(d, exist_ok=True)

    jobs = []
    for w in WORLD_EN:
        jobs.append((f"{w}!", VOICE_EN, os.path.join(world_dir, f"{slug(w)}.mp3")))
    for w in WORDS_EN:
        jobs.append((f"{w}!", VOICE_EN, os.path.join(words_dir, f"{slug(w)}.mp3")))
    for unit_id, readings in COUNTERS_JA.items():
        for idx, read in enumerate(readings, start=1):
            jobs.append((read, VOICE_JA, os.path.join(cnt_dir, f"{unit_id}-{idx}.mp3")))

    print(f"Total audio jobs: {len(jobs)}")
    batch_size = 10
    for i in range(0, len(jobs), batch_size):
        batch = jobs[i : i + batch_size]
        await asyncio.gather(*(gen_one(t, v, p) for t, v, p in batch))
        done = min(i + batch_size, len(jobs))
        if done % 20 == 0 or done == len(jobs):
            print(f"Progress: {done}/{len(jobs)}")

    print("All extra audio files generated successfully!")

if __name__ == "__main__":
    asyncio.run(main())
