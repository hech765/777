"""Original glowing CRT ASCII video renderer for Slowdive — Souvlaki visuals.

Renders #29 Souvlaki Synchronicity (tri-band horizontal-drift mashup of Slowdive MV & 1994 tour clips)
plus standalone 24fps VP9 WebM ASCII loops from clipped Slowdive YouTube footage.
Built strictly from scratch with numpy, Pillow, and ffmpeg.
"""

from __future__ import annotations

import argparse
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

FONT_PATH = r"C:\Windows\Fonts\consolab.ttf"
FPS = 24
RAMP = " .'`:-=+!*oe08B#$@"
SLOPE_CHARS = "-/|\\-"

# Crisp 5x5 ASCII block-glyph font for readable terminal header ("SLOWDIVE  SOUVLAKI")
BLOCK_FONT = {
    "S": [" ### ", "#    ", " ### ", "    #", "#### "],
    "L": ["#    ", "#    ", "#    ", "#    ", "#####"],
    "O": [" ### ", "#   #", "#   #", "#   #", " ### "],
    "W": ["#   #", "#   #", "# # #", "## ##", "#   #"],
    "D": ["#### ", "#   #", "#   #", "#   #", "#### "],
    "I": [" ### ", "  #  ", "  #  ", "  #  ", " ### "],
    "V": ["#   #", "#   #", "#   #", " # # ", "  #  "],
    "E": ["#####", "#    ", "#### ", "#    ", "#####"],
    "U": ["#   #", "#   #", "#   #", "#   #", " ### "],
    "A": [" ### ", "#   #", "#####", "#   #", "#   #"],
    "K": ["#   #", "#  # ", "###  ", "#  # ", "#   #"],
    " ": ["     ", "     ", "     ", "     ", "     "],
}


def build_atlas(cw: int, ch: int, font_px: int) -> np.ndarray:
    """Pre-rasterize printable ASCII characters (32..126) into (95, ch, cw) uint8 array."""
    font = ImageFont.truetype(FONT_PATH, font_px)
    atlas = np.zeros((95, ch, cw), dtype=np.uint8)
    for code in range(32, 127):
        img = Image.new("L", (cw, ch), 0)
        draw = ImageDraw.Draw(img)
        draw.text((cw // 2, ch // 2), chr(code), fill=255, font=font, anchor="mm")
        atlas[code - 32] = np.array(img, dtype=np.uint8)
    return atlas


def char_code(ch: str) -> int:
    return max(0, min(94, ord(ch) - 32))


def decode_clip_frames(
    video_path: Path,
    cols: int,
    rows: int,
    duration_sec: float,
    crop_inner: float = 0.78,
    crop_aspect: float | None = None,
) -> np.ndarray:
    """Decode video frames via ffmpeg into (N, rows, cols, 3) float32 [0..1] RGB without VHS overscan."""
    vf_parts = [f"fps={FPS}"]
    if crop_aspect is not None:
        vf_parts.append(
            f"crop=min(iw\\,ih*{crop_aspect:.4f})*{crop_inner:.3f}:min(ih\\,iw/{crop_aspect:.4f})*{crop_inner:.3f}"
        )
    else:
        vf_parts.append(f"crop=iw*{crop_inner:.3f}:ih*{crop_inner:.3f}")
    vf_parts.append(f"scale={cols}:{rows}:flags=area")
    cmd = [
        "ffmpeg",
        "-v",
        "error",
        "-i",
        str(video_path),
        "-t",
        f"{duration_sec:.2f}",
        "-vf",
        ",".join(vf_parts),
        "-f",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "-",
    ]
    proc = subprocess.run(cmd, check=True, capture_output=True)
    frame_bytes = cols * rows * 3
    total = len(proc.stdout) // frame_bytes
    if total == 0:
        raise RuntimeError(f"Decoded 0 frames from {video_path}")
    arr = np.frombuffer(proc.stdout[: total * frame_bytes], dtype=np.uint8)
    return arr.reshape(total, rows, cols, 3).astype(np.float32) / 255.0


def apply_sobel_edges(lum: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Return gradient magnitude and directional slope glyph indices for a 2D luminance field."""
    p = np.pad(lum, 1, mode="edge")
    gx = (
        p[:-2, 2:] + 2.0 * p[1:-1, 2:] + p[2:, 2:] - p[:-2, :-2] - 2.0 * p[1:-1, :-2] - p[2:, :-2]
    ) * 0.25
    gy = (
        p[2:, :-2] + 2.0 * p[2:, 1:-1] + p[2:, 2:] - p[:-2, :-2] - 2.0 * p[:-2, 1:-1] - p[:-2, 2:]
    ) * 0.25
    mag = np.hypot(gx, gy)
    ang = (np.degrees(np.arctan2(gy, gx)) + 180.0) % 180.0
    bins = np.digitize(ang, [25, 72, 108, 155])
    slope_lut = np.array([char_code(c) for c in SLOPE_CHARS], dtype=np.int32)
    return mag, slope_lut[bins]


def normalize_strip(rgb: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Compute contrast-stretched luminance + enhanced RGB for crisp glowing ASCII."""
    lum = 0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]
    lo = np.percentile(lum, 10)
    hi = np.percentile(lum, 96)
    span = max(0.18, float(hi - lo))
    norm_lum = np.clip((lum - lo) / span, 0.0, 1.0)
    return norm_lum, np.clip(rgb, 0.0, 1.0)


def render_grid_to_rgb(
    char_grid: np.ndarray,
    color_grid: np.ndarray,
    atlas: np.ndarray,
) -> np.ndarray:
    """Blit (rows, cols) glyph IDs + RGB colors cleanly into (H, W, 3) uint8."""
    rows, cols = char_grid.shape
    ch, cw = atlas.shape[1], atlas.shape[2]
    glyphs = atlas[char_grid].astype(np.float32) * (1.0 / 255.0)
    lit = glyphs[..., None] * color_grid[:, :, None, None, :]
    out = lit.transpose(0, 2, 1, 3, 4).reshape(rows * ch, cols * cw, 3)
    return np.clip(out * 255.0, 0, 255).astype(np.uint8)


def add_crt_bloom(
    frame_rgb: np.ndarray,
    trail_buf: np.ndarray,
    decay: float = 0.44,
    bg_rgb: tuple[int, int, int] = (4, 4, 6),
) -> tuple[np.ndarray, np.ndarray]:
    """Apply phosphor persistence trail and additive dual-pass CRT glow."""
    trail_buf = np.maximum(trail_buf * decay, frame_rgb.astype(np.float32))
    base_img = Image.fromarray(np.clip(trail_buf, 0, 255).astype(np.uint8), "RGB")
    w, h = base_img.size

    tight = base_img.resize((max(16, w // 4), max(16, h // 4)), Image.Resampling.BILINEAR)
    tight = tight.filter(ImageFilter.GaussianBlur(radius=2.0)).resize((w, h), Image.Resampling.BILINEAR)

    wide = base_img.resize((max(16, w // 8), max(16, h // 8)), Image.Resampling.BILINEAR)
    wide = wide.filter(ImageFilter.GaussianBlur(radius=3.0)).resize((w, h), Image.Resampling.BILINEAR)

    bloom = (
        trail_buf
        + np.asarray(tight, dtype=np.float32) * 0.58
        + np.asarray(wide, dtype=np.float32) * 0.34
    )
    bg = np.array(bg_rgb, dtype=np.float32)[None, None, :]
    out = np.maximum(bloom, bg)
    return np.clip(out, 0, 255).astype(np.uint8), trail_buf


def draw_block_word(
    char_grid: np.ndarray,
    color_grid: np.ndarray,
    word: str,
    start_row: int,
    start_col: int,
    tint: np.ndarray,
    alpha: float,
    t: float,
) -> None:
    """Stamp crisp 5x5 block-ASCII title text into the terminal grid."""
    glyph_pool = [char_code(c) for c in "#8B@$"]
    c_cursor = start_col
    for ch_idx, ch in enumerate(word):
        pat = BLOCK_FONT.get(ch, BLOCK_FONT[" "])
        for r_off, row_str in enumerate(pat):
            for c_off, mark in enumerate(row_str):
                if mark != "#":
                    continue
                rr = start_row + r_off
                cc = c_cursor + c_off
                if 0 <= rr < char_grid.shape[0] and 0 <= cc < char_grid.shape[1]:
                    wave = 0.86 + 0.14 * np.sin(t * 2.8 + cc * 0.16)
                    char_grid[rr, cc] = glyph_pool[(rr + cc + ch_idx) % len(glyph_pool)]
                    color_grid[rr, cc] = tint * (alpha * wave)
        c_cursor += 6


def encode_webm_and_poster(
    frames: list[np.ndarray],
    out_webm: Path,
    out_jpg: Path,
    poster_idx: int,
) -> None:
    """Pipe RGB frames into multi-threaded VP9 WebM encoder + write crisp JPEG poster."""
    h, w, _ = frames[0].shape
    out_webm.parent.mkdir(parents=True, exist_ok=True)
    poster_frame = frames[min(poster_idx, len(frames) - 1)]
    Image.fromarray(poster_frame, "RGB").save(out_jpg, quality=92)

    cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-f",
        "rawvideo",
        "-pix_fmt",
        "rgb24",
        "-s",
        f"{w}x{h}",
        "-r",
        str(FPS),
        "-i",
        "-",
        "-c:v",
        "libvpx-vp9",
        "-deadline",
        "realtime",
        "-cpu-used",
        "6",
        "-row-mt",
        "1",
        "-threads",
        "8",
        "-b:v",
        "1800k",
        "-maxrate",
        "2600k",
        "-bufsize",
        "3600k",
        "-pix_fmt",
        "yuv420p",
        "-an",
        str(out_webm),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    assert proc.stdin is not None
    for fr in frames:
        proc.stdin.write(fr.tobytes())
    proc.stdin.close()
    ret = proc.wait()
    if ret != 0:
        raise RuntimeError(f"ffmpeg failed encoding {out_webm}")


def build_souvlaki_synchronicity(
    clips_dir: Path,
    out_webm: Path,
    out_jpg: Path,
) -> None:
    """Build #29 Souvlaki Synchronicity (tri-band CRT drifting Slowdive MV/tour mashup)."""
    cols, rows = 124, 96
    cw, ch = 7, 10
    atlas = build_atlas(cw, ch, font_px=11)
    ramp_lut = np.array([char_code(c) for c in RAMP], dtype=np.int32)
    duration = 12.0
    n_frames = int(FPS * duration)

    strip_h = 22
    band_rows = [(14, 14 + strip_h), (40, 40 + strip_h), (66, 66 + strip_h)]
    band_palettes = [
        np.array([0.22, 0.78, 0.98], dtype=np.float32),  # Cobalt/Cyan Mist (Alison MV)
        np.array([0.98, 0.76, 0.22], dtype=np.float32),  # Solar Amber (When the Sun Hits)
        np.array([0.96, 0.24, 0.38], dtype=np.float32),  # Shoegaze Rose (Space Station)
    ]
    band_speeds = [-20.0, 17.0, -19.0]
    band_delays = [0.0, 0.24, 0.48]

    clip_defs = [
        (clips_dir / "alison_mv_2.mp4", 0.72, 4 / 3),
        (clips_dir / "sunhits_94.mp4", 0.84, None),
        (clips_dir / "spacestation_94.mp4", 0.84, None),
    ]
    strip_frames = [
        decode_clip_frames(path, cols, strip_h, duration_sec=duration + 0.5, crop_inner=c_in, crop_aspect=aspect)
        for path, c_in, aspect in clip_defs
    ]

    # Pre-build mirrored horizontal crossfade mask so np.roll wrapping has zero hard vertical seam
    seam_blend = np.minimum(np.arange(cols), cols - 1 - np.arange(cols)) / 10.0
    seam_blend = np.clip(seam_blend, 0.0, 1.0)[None, :, None]

    rng = np.random.default_rng(777)
    star_mask = rng.random((rows, cols)) < 0.004
    spark_pool = np.array([char_code(c) for c in "*+~."], dtype=np.int32)
    star_chars = rng.choice(spark_pool, size=(rows, cols))

    trail = np.zeros((rows * ch, cols * cw, 3), dtype=np.float32)
    rendered: list[np.ndarray] = []

    for f_idx in range(n_frames):
        t = f_idx / FPS
        char_grid = np.zeros((rows, cols), dtype=np.int32)
        color_grid = np.zeros((rows, cols, 3), dtype=np.float32)

        twinkle = 0.08 + 0.12 * np.sin(t * 2.5 + np.arange(rows)[:, None] * 0.7 + np.arange(cols)[None, :] * 0.4)
        char_grid = np.where(star_mask, star_chars, char_grid)
        color_grid[star_mask] = np.array([0.55, 0.62, 0.75], dtype=np.float32) * twinkle[star_mask, None]

        # Crisp 5x5 header typography: "SLOWDIVE" (cyan) & "SOUVLAKI" (rose-amber)
        hdr_alpha = min(1.0, t / 0.45)
        draw_block_word(
            char_grid, color_grid, "SLOWDIVE", 4, 11,
            np.array([0.36, 0.88, 1.0], dtype=np.float32), hdr_alpha, t
        )
        draw_block_word(
            char_grid, color_grid, "SOUVLAKI", 4, 65,
            np.array([0.98, 0.36, 0.48], dtype=np.float32), hdr_alpha, t
        )

        # Render 3 seamlessly-tiled drifting ASCII strips
        for b in range(3):
            r0, r1 = band_rows[b]
            src_arr = strip_frames[b]
            src_idx = min(f_idx, len(src_arr) - 1)
            raw = src_arr[src_idx]
            mirrored = raw[:, ::-1, :]
            seamless = raw * seam_blend + mirrored * (1.0 - seam_blend)
            shift = int(round(t * band_speeds[b]))
            rolled = np.roll(seamless, shift=shift, axis=1)
            lum, _ = normalize_strip(rolled)
            mag, slope_ids = apply_sobel_edges(lum)

            sweep_prog = (t - band_delays[b]) / 1.05
            cols_u = (np.arange(cols)[None, :] + 0.5) / cols
            ragged = 0.03 * np.sin(np.arange(strip_h)[:, None] * 0.9 + b * 2.1)
            vis_mask = sweep_prog >= (cols_u + ragged)

            density = np.power(np.clip(lum * 1.05, 0.0, 1.0), 0.78)
            g_ids = ramp_lut[np.clip(np.round(density * (len(RAMP) - 1)).astype(int), 1, len(RAMP) - 1)]
            is_edge = mag > np.percentile(mag, 88)
            g_ids = np.where(is_edge, slope_ids, g_ids)
            g_ids = np.where((density < 0.06) & ~is_edge, 0, g_ids)

            age = sweep_prog - (cols_u + ragged)
            hot = np.clip(1.0 - age / 0.22, 0.0, 1.0) ** 2 * vis_mask
            base_tint = band_palettes[b][None, None, :]
            white_tint = np.array([0.96, 0.97, 1.0], dtype=np.float32)[None, None, :]
            hi_mix = np.clip((lum - 0.56) * 2.1, 0.0, 1.0)[..., None]
            strip_col = base_tint * (1.0 - hi_mix) + white_tint * hi_mix
            strip_col = strip_col * (0.35 + 0.92 * lum[..., None]) + white_tint * (0.9 * hot[..., None])
            strip_col = np.where(vis_mask[..., None], strip_col, 0.0)
            g_ids = np.where(vis_mask, g_ids, 0)

            char_grid[r0:r1, :] = g_ids
            color_grid[r0:r1, :, :] = strip_col

        foot_text = "slowdive // souvlaki // music video & 1994 live"
        for k_ch, ch_val in enumerate(foot_text):
            if 10 + k_ch < cols:
                char_grid[92, 10 + k_ch] = char_code(ch_val)
                color_grid[92, 10 + k_ch] = np.array([0.52, 0.54, 0.6], dtype=np.float32)

        raw_rgb = render_grid_to_rgb(char_grid, color_grid, atlas)
        final_rgb, trail = add_crt_bloom(raw_rgb, trail, decay=0.45, bg_rgb=(4, 4, 6))
        rendered.append(final_rgb)

    encode_webm_and_poster(rendered, out_webm, out_jpg, poster_idx=int(4.2 * FPS))


def build_clip_ascii_loop(
    clip_path: Path,
    out_webm: Path,
    out_jpg: Path,
    palette_hi: tuple[float, float, float],
    palette_lo: tuple[float, float, float],
    crop_aspect: float | None = 4 / 3,
    duration: float = 12.0,
) -> None:
    """Render a full-frame glowing CRT ASCII video loop from a Slowdive YouTube clip."""
    cols, rows = 124, 70
    cw, ch = 7, 10
    atlas = build_atlas(cw, ch, font_px=11)
    ramp_lut = np.array([char_code(c) for c in RAMP], dtype=np.int32)
    frames_raw = decode_clip_frames(clip_path, cols, rows, duration_sec=duration, crop_inner=0.76, crop_aspect=crop_aspect)
    n_frames = len(frames_raw)

    trail = np.zeros((rows * ch, cols * cw, 3), dtype=np.float32)
    c_hi = np.array(palette_hi, dtype=np.float32)[None, None, :]
    c_lo = np.array(palette_lo, dtype=np.float32)[None, None, :]
    c_white = np.array([0.98, 0.96, 0.94], dtype=np.float32)[None, None, :]
    rng = np.random.default_rng(139)
    jitter = (rng.random((rows, cols)) - 0.5) * 0.6

    rendered: list[np.ndarray] = []
    for f_idx in range(n_frames):
        t = f_idx / FPS
        lum, rgb = normalize_strip(frames_raw[f_idx])
        mag, slope_ids = apply_sobel_edges(lum)

        density = np.power(np.clip(lum * 1.06, 0.0, 1.0), 0.76)
        idx_map = np.clip(np.round(density * (len(RAMP) - 1) + jitter).astype(int), 1, len(RAMP) - 1)
        g_ids = ramp_lut[idx_map]
        is_edge = mag > np.percentile(mag, 89)
        g_ids = np.where(is_edge, slope_ids, g_ids)
        g_ids = np.where((density < 0.05) & ~is_edge, 0, g_ids)

        warmth = np.clip(0.5 + 0.5 * np.sin(t * 0.8 + np.arange(cols)[None, :] * 0.04), 0.0, 1.0)[..., None]
        pal = c_lo * (1.0 - warmth) + c_hi * warmth
        blended = rgb * 0.36 + pal * 0.64
        hi_mix = np.clip((lum - 0.64) * 2.2, 0.0, 1.0)[..., None]
        col = (blended * (1.0 - hi_mix) + c_white * hi_mix) * (0.28 + 1.02 * lum[..., None])

        raw_rgb = render_grid_to_rgb(g_ids, col, atlas)
        final_rgb, trail = add_crt_bloom(raw_rgb, trail, decay=0.40, bg_rgb=(4, 4, 6))
        rendered.append(final_rgb)

    encode_webm_and_poster(rendered, out_webm, out_jpg, poster_idx=min(len(rendered) - 1, int(3.0 * FPS)))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--clips-dir", required=True)
    parser.add_argument("--out-777", required=True)
    parser.add_argument("--out-souvlaki", required=True)
    args = parser.parse_args()

    clips = Path(args.clips_dir)
    out_777 = Path(args.out_777)
    out_sv = Path(args.out_souvlaki)

    print("Rendering #29 SOUVLAKI-SYNC...")
    sync_webm = out_sv / "SOUVLAKI-SYNC.webm"
    sync_jpg = out_sv / "SOUVLAKI-SYNC.jpg"
    build_souvlaki_synchronicity(clips, sync_webm, sync_jpg)
    (out_777 / "SOUVLAKI-SYNC.webm").write_bytes(sync_webm.read_bytes())
    (out_777 / "SOUVLAKI-SYNC.jpg").write_bytes(sync_jpg.read_bytes())

    specs = [
        ("ALISON-MV-ASCII", "alison_mv.mp4", (0.96, 0.32, 0.56), (0.26, 0.74, 0.98), 4 / 3),
        ("CATCHBREEZE-MV-ASCII", "catchbreeze_mv.mp4", (0.48, 0.88, 1.0), (0.28, 0.48, 0.96), 4 / 3),
        ("SUNHITS-94-ASCII", "sunhits_94.mp4", (0.98, 0.78, 0.28), (0.92, 0.34, 0.18), 4 / 3),
        ("SPACESTATION-94-ASCII", "spacestation_94.mp4", (0.64, 0.58, 1.0), (0.18, 0.84, 0.92), 4 / 3),
        ("MACHINEGUN-94-ASCII", "machinegun_94.mp4", (0.28, 0.92, 0.82), (0.58, 0.68, 0.96), 4 / 3),
    ]
    for name, filename, hi, lo, aspect in specs:
        print(f"Rendering {name}...")
        build_clip_ascii_loop(
            clips / filename,
            out_sv / f"{name}.webm",
            out_sv / f"{name}.jpg",
            palette_hi=hi,
            palette_lo=lo,
            crop_aspect=aspect,
            duration=12.0,
        )

    print("All ASCII WebMs rendered cleanly.")


if __name__ == "__main__":
    main()
