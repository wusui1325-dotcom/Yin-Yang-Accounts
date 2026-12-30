#!/usr/bin/env python3
"""
《陰司查賬》高工藝高清原畫 -> 復古像素轉換管線（v2）
流程：高清中式民俗繪畫 -> 礦物色溫微調與銳利邊緣強化 ->
      高品質縮放至復古像素點陣（480x270 場景 / 144x144 肖像 / 160x160 遺物）->
      每圖自適應 72 色中位切分（Median-Cut）乾淨色塊量化（零雜點抖動、零霓虹）。
"""

import argparse
import os
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter


def convert_hd_to_pixel(
    input_path: str,
    output_path: str,
    width: int,
    height: int,
    colors: int = 72,
    anomaly_tint: bool = False,
    crop_square: bool = False,
) -> None:
    img = Image.open(input_path).convert("RGB")

    # 居中裁切至目標長寬比
    src_w, src_h = img.size
    target_ratio = 1.0 if crop_square else (width / height)
    src_ratio = src_w / src_h
    if src_ratio > target_ratio:
        new_w = int(src_h * target_ratio)
        left = (src_w - new_w) // 2
        img = img.crop((left, 0, left + new_w, src_h))
    elif src_ratio < target_ratio:
        new_h = int(src_w / target_ratio)
        top = (src_h - new_h) // 2
        img = img.crop((0, top, src_w, top + new_h))

    # 統一民俗紙墨色溫：微降過高飽和度、加強暗部對比與線條銳利度
    img = ImageEnhance.Color(img).enhance(0.84 if not anomaly_tint else 0.56)
    img = ImageEnhance.Contrast(img).enhance(1.10)
    img = img.filter(ImageFilter.UnsharpMask(radius=1.6, percent=115, threshold=2))

    # 輕微壓制現代冷紫／螢光色偏，保持古宣紙與礦物顏料質感
    arr = np.asarray(img, dtype=np.float32)
    if anomaly_tint:
        arr[..., 0] *= 0.84
        arr[..., 1] *= 0.96
        arr[..., 2] *= 0.92
    else:
        # 微暖宣紙暗調
        arr[..., 0] *= 1.02
        arr[..., 1] *= 0.99
        arr[..., 2] *= 0.92
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")

    # 縮放至精細復古像素網格（保留清晰輪廓）
    small = img.resize((width, height), Image.Resampling.LANCZOS)
    small = small.filter(ImageFilter.UnsharpMask(radius=0.8, percent=70, threshold=2))

    # 自適應 Median-Cut 乾淨色塊像素化（無雜亂噪點，宛如精工 32-bit 復古像素畫）
    quantized = small.quantize(
        colors=colors,
        method=Image.Quantize.MEDIANCUT,
        dither=Image.Dither.NONE,
    ).convert("RGB")

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    quantized.save(output_path, "PNG", optimize=True)
    print(f"[PIXELIZED v2] {os.path.basename(input_path)} -> {output_path} ({width}x{height}, {colors} colors)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Convert HD folkloric art to crisp retro pixel art.")
    parser.add_argument("input", help="Input HD image path")
    parser.add_argument("output", help="Output pixel PNG path")
    parser.add_argument("--width", type=int, default=480)
    parser.add_argument("--height", type=int, default=270)
    parser.add_argument("--colors", type=int, default=72)
    parser.add_argument("--anomaly", action="store_true")
    parser.add_argument("--square", action="store_true")
    args = parser.parse_args()

    convert_hd_to_pixel(
        args.input,
        args.output,
        width=args.width,
        height=args.height,
        colors=args.colors,
        anomaly_tint=args.anomaly,
        crop_square=args.square,
    )


if __name__ == "__main__":
    main()
