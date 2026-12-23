#!/usr/bin/env python3
"""
恐竜ABC 英語音声MP3 生成スクリプト（タイプ1: 明るくて元気なキッズ・おねえさん風）
Voice: en-US-AnaNeural (Microsoft Edge Neural TTS)
出力先: public/audio/learn/abc/{letter}.mp3 および word-{letter}.mp3
"""
import asyncio
import os
import edge_tts

VOICE = "en-US-AnaNeural"
OUT_DIR = os.path.join(os.getcwd(), "public/audio/learn/abc")

ABC_WORDS = [
    ("a", "Ankylosaurus"),
    ("b", "Brachiosaurus"),
    ("c", "Carnotaurus"),
    ("d", "Diplodocus"),
    ("e", "Edmontosaurus"),
    ("f", "Fukuiraptor"),
    ("g", "Giganotosaurus"),
    ("h", "Herrerasaurus"),
    ("i", "Iguanodon"),
    ("j", "Jobaria"),
    ("k", "Kamuysaurus"),
    ("l", "Lambeosaurus"),
    ("m", "Maiasaura"),
    ("n", "Nigersaurus"),
    ("o", "Oviraptor"),
    ("p", "Parasaurolophus"),
    ("q", "Quetzalcoatlus"),
    ("r", "Regaliceratops"),
    ("s", "Stegosaurus"),
    ("t", "Tyrannosaurus"),
    ("u", "Utahraptor"),
    ("v", "Velociraptor"),
    ("w", "Wuerhosaurus"),
    ("x", "Xenoceratops"),
    ("y", "Yutyrannus"),
    ("z", "Zuul"),
]

async def gen_one(text: str, out_path: str):
    comm = edge_tts.Communicate(text, VOICE, rate="+0%", pitch="+2Hz")
    await comm.save(out_path)

async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    tasks = []
    for letter, word in ABC_WORDS:
        upper = letter.upper()
        # Letter + Word (e.g. "A! Ankylosaurus!")
        tasks.append(gen_one(f"{upper}! {word}!", os.path.join(OUT_DIR, f"{letter}.mp3")))
        # Word only (for initial-letter quiz hint)
        tasks.append(gen_one(f"{word}!", os.path.join(OUT_DIR, f"word-{letter}.mp3")))

    # Run in small batches to be polite to the TTS endpoint
    batch_size = 6
    for i in range(0, len(tasks), batch_size):
        await asyncio.gather(*tasks[i : i + batch_size])
        print(f"Generated {min(i + batch_size, len(tasks))}/{len(tasks)} audio files...")

    total_bytes = sum(
        os.path.getsize(os.path.join(OUT_DIR, f))
        for f in os.listdir(OUT_DIR)
        if f.endswith(".mp3")
    )
    print(f"Done! {len(tasks)} MP3 files generated in {OUT_DIR} ({total_bytes / 1024:.1f} KB total)")

if __name__ == "__main__":
    asyncio.run(main())
