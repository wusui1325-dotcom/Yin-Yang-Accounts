#!/usr/bin/env python3
"""
《陰司查賬》批次高清生成 -> 復古像素轉換腳本（含全場景、人物、遺物與案頭材質）
"""

import argparse
import base64
import concurrent.futures
import os
import sys
import time
from google import genai
from pixelize import convert_hd_to_pixel

STYLE_SCENE_SUFFIX = (
    " Painterly traditional Chinese folkloric ink-and-mineral-pigment illustration, "
    "late Qing to early Republican era rural China, matte aged rice paper texture, "
    "muted charcoal ink, weathered dark wood, aged parchment, dull cinnabar, pale moss grey, "
    "warm dim oil-lamp lighting. High resolution, realistic painterly brushwork, NOT pixel art, "
    "zero text, zero letters, zero watermarks, no neon, no cyberpunk, no modern objects."
)

STYLE_PORTRAIT_SUFFIX = (
    " Head-and-shoulders painterly traditional Chinese folkloric ink-and-mineral-pigment portrait, "
    "late Qing rural China clothing, dramatic chiaroscuro candlelight against dark timber shadow background, "
    "muted earthy mineral pigments, charcoal, ochre, aged parchment, slate blue, dull cinnabar. "
    "High-resolution painterly illustration, NOT pixel art, centered bust composition, "
    "zero text, zero watermark, no neon, no cyberpunk, no modern accessories."
)

STYLE_RELIC_SUFFIX = (
    " Close-up still-life painterly traditional Chinese ink-and-mineral-pigment illustration "
    "resting on a dark weathered wooden table under warm dim oil-lamp light. "
    "Muted antique tones of aged rice paper, dark timber, dull cinnabar, tarnished brass, moss grey. "
    "High-resolution painterly brushwork, NOT pixel art, strong clear silhouette for inspection, "
    "zero readable text, zero watermark, no neon, no cyberpunk."
)

SCENES = [
    ("cover", "16:9", "", False),
    ("scene_ledger_room", "16:9", "", False),
    ("scene_village_day", "16:9", "", False),
    ("scene_village_eerie", "16:9", "", True),
    ("scene_well", "16:9", "", False),
    ("scene_apothecary", "16:9", "", False),
    ("scene_morgue", "16:9", "", False),
    ("scene_ancestral_hall", "16:9", "", False),
    ("scene_bridal_room", "16:9", "", False),
]

PORTRAITS = [
    ("char_clerk", "", False),
    ("char_fugui", "", False),
    ("char_fugui_eerie", "", True),
    ("char_apothecary", "", False),
    ("char_mother", "", False),
    ("char_mother_eerie", "", True),
    ("char_matriarch", "", False),
    ("char_watchman", "", False),
    ("char_former_clerk", "", True),
]

RELICS = [
    ("relic_shoes", ""),
    ("relic_prescription", ""),
    ("relic_red_card", ""),
    ("relic_abacus", ""),
    ("relic_charred_page", ""),
]

UI_ASSETS = [
    (
        "ui_desk_wood",
        "16:9",
        "Top-down flat-lay texture of an antique late Qing dark elm wooden scholar accounting desk surface, "
        "rich aged timber grain, subtle worn dark patina, faint dried ink and old cinnabar stains near the edges, "
        "subtle warm dim candlelight vignette from top-right, dark solemn borders, completely clear center area "
        "suitable as a game desk background." + STYLE_SCENE_SUFFIX,
        480,
        270,
        False,
    ),
    (
        "ui_paper_tex",
        "1:1",
        "Top-down flat-lay texture of authentic aged late Qing Chinese handmade yellow-ochre bamboo rice paper (xuan paper) "
        "from an antique thread-bound account ledger, delicate fibrous parchment grain, subtle tea-stained darkened edges, "
        "very faint weathered antique ink column ruling, completely clean light warm parchment center with zero writing."
        + STYLE_RELIC_SUFFIX,
        280,
        280,
        True,
    ),
    (
        "ui_seal_vermilion",
        "1:1",
        "Close-up antique late Qing Chinese hand-carved rosewood square official seal stamp with carved lion knob, "
        "sitting beside an open round celadon porcelain box filled with rich dark red cinnabar seal paste, "
        "dark timber background, warm candle highlight." + STYLE_RELIC_SUFFIX,
        128,
        128,
        True,
    ),
    (
        "ui_seal_black",
        "1:1",
        "Close-up antique late Qing Chinese weathered dark ebony private clan wooden seal block resting beside "
        "a carved black stone inkstone with glossy wet black pine-soot ink, somber cold moonlight and dim candle rim light."
        + STYLE_RELIC_SUFFIX,
        128,
        128,
        True,
    ),
    (
        "ui_oil_lamp",
        "1:1",
        "Close-up antique late Qing Chinese tarnished brass tabletop oil lamp with glass chimney and a warm steady "
        "amber flickering flame, resting on dark aged timber against deep shadowy study background." + STYLE_RELIC_SUFFIX,
        128,
        128,
        True,
    ),
]


def generate_one(client, model_name, hd_dir, out_dir, name, aspect_ratio, prompt, out_w, out_h, anomaly_tint, is_square, colors):
    hd_path = os.path.join(hd_dir, f"{name}.png")
    out_path = os.path.join(out_dir, f"{name}.png")

    if not os.path.exists(hd_path):
        if not prompt:
            raise RuntimeError(f"Missing HD source {hd_path} and no prompt provided")
        last_err = None
        for attempt in range(3):
            try:
                res = client.interactions.create(
                    model=model_name,
                    input=prompt,
                    response_modalities=["image"],
                    response_format={
                        "type": "image",
                        "aspect_ratio": aspect_ratio,
                        "image_size": "1K",
                    },
                )
                if res.output_image and res.output_image.data:
                    os.makedirs(hd_dir, exist_ok=True)
                    with open(hd_path, "wb") as f:
                        f.write(base64.b64decode(res.output_image.data))
                    print(f"[HD OK] {name}")
                    break
                else:
                    last_err = "Empty image response"
            except Exception as e:
                last_err = str(e)
                print(f"[RETRY {attempt+1}] {name}: {last_err[:120]}")
                time.sleep(2 * (attempt + 1))
        else:
            raise RuntimeError(f"Failed to generate {name}: {last_err}")

    convert_hd_to_pixel(
        hd_path,
        out_path,
        width=out_w,
        height=out_h,
        colors=colors,
        anomaly_tint=anomaly_tint,
        crop_square=is_square,
    )
    return out_path


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--batch", choices=["reconvert", "ui", "all"], required=True)
    parser.add_argument("--model", default="gemini-nano-banana-2.1")
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()

    api_key = os.environ.get("ai_sutdio_api_key", "")
    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": 180000}) if api_key else None
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    hd_dir = os.path.join(root, "assets_hd")
    out_dir = os.path.join(root, "public", "assets")

    jobs = []
    if args.batch in ("reconvert", "all"):
        for name, ar, desc, anom in SCENES:
            jobs.append((name, ar, desc, 480, 270, anom, False, 80))
        for name, desc, anom in PORTRAITS:
            jobs.append((name, "1:1", desc, 144, 144, anom, True, 64))
        for name, desc in RELICS:
            jobs.append((name, "1:1", desc, 160, 160, False, True, 72))
    if args.batch in ("ui", "all"):
        for name, ar, prompt, w, h, sq in UI_ASSETS:
            jobs.append((name, ar, prompt, w, h, False, sq, 64))

    print(f"Running batch '{args.batch}' ({len(jobs)} assets)...")
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futs = [
            pool.submit(generate_one, client, args.model, hd_dir, out_dir, *job)
            for job in jobs
        ]
        for fut in concurrent.futures.as_completed(futs):
            fut.result()
    print(f"Batch '{args.batch}' completed!")


if __name__ == "__main__":
    main()
