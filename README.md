# 777

An interactive showcase collecting **35 generative visual designs (`#0`–`#34`)** spanning WebGL1 GLSL shaders, Canvas 2D typography animations, *Liebespaar* (Gustav Klimt's *The Kiss*), `ascii_verse_code`, `@dwcminh.ascii` artworks, and custom CRT ASCII portraits & video — all indexed by number (`#0`–`#34`) with group filters, live playback, and a 35-tile Grid Overview.

## Quick Preview

Serve the repository over HTTP so local media and image buffers load cleanly (no build step or external CDN required):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. It also works directly on **GitHub Pages**.

## Design Index (`#0`–`#34`)

### Originals (`#0`–`#6`, `#24`)
| # | Name | Engine | File |
|---|---|---|---|
| `#0` | Duotone Breathing ASCII Figures | WebGL1 GLSL | [`engines/shaders.js`](engines/shaders.js) |
| `#1` | LED Dot-Matrix Seasonal Lakeside | Canvas 2D | [`engines/canvas2d.js`](engines/canvas2d.js) |
| `#2` | Algorithmic Colored ASCII Mosaic | Canvas 2D | [`engines/canvas2d.js`](engines/canvas2d.js) |
| `#3` | Long-Exposure Light Painting + Word Captions | Canvas 2D | [`engines/canvas2d.js`](engines/canvas2d.js) |
| `#4` | GPU Infinite Mandelbrot + Floating HUD | WebGL1 GLSL | [`engines/shaders.js`](engines/shaders.js) |
| `#5` | GPU Colored-ASCII Song Screensavers (7 modes) | WebGL1 GLSL | [`engines/shaders.js`](engines/shaders.js) |
| `#6` | GPU 3D Infinite Tesseract Lattice | WebGL1 GLSL | [`engines/shaders.js`](engines/shaders.js) |
| `#24` | Gilded Tarot Triptych — Knight, Maiden & Rogue | Canvas 2D | [`engines/triptych.js`](engines/triptych.js) |

### Souvlaki CRT (`#29`–`#34`)
Original 24fps VP9 CRT ASCII animations rendered from Slowdive archival MVs & 1994 Toronto live performances via [`sources/souvlaki_ascii/render_ascii_clips.py`](sources/souvlaki_ascii/render_ascii_clips.py):

| # | Piece | Engine | Video Preview |
|---|---|---|---|
| `#29` | Slowdive — Souvlaki Synchronicity (MV & 1994 Live ASCII) | 24fps VP9 CRT ASCII | [`media/SOUVLAKI-SYNC.webm`](media/SOUVLAKI-SYNC.webm) |
| `#30` | Slowdive — Alison Official MV CRT ASCII | 24fps VP9 CRT ASCII | [`media/ALISON-MV-ASCII.webm`](media/ALISON-MV-ASCII.webm) |
| `#31` | Slowdive — Catch the Breeze Official MV CRT ASCII | 24fps VP9 CRT ASCII | [`media/CATCHBREEZE-MV-ASCII.webm`](media/CATCHBREEZE-MV-ASCII.webm) |
| `#32` | Slowdive — When the Sun Hits (1994 Toronto Live CRT ASCII) | 24fps VP9 CRT ASCII | [`media/SUNHITS-94-ASCII.webm`](media/SUNHITS-94-ASCII.webm) |
| `#33` | Slowdive — Souvlaki Space Station (1994 Toronto Live CRT ASCII) | 24fps VP9 CRT ASCII | [`media/SPACESTATION-94-ASCII.webm`](media/SPACESTATION-94-ASCII.webm) |
| `#34` | Slowdive — Machine Gun (1994 Toronto Live CRT ASCII) | 24fps VP9 CRT ASCII | [`media/MACHINEGUN-94-ASCII.webm`](media/MACHINEGUN-94-ASCII.webm) |

### Liebespaar (`#7`)
| # | Name | Author / Credit | Source |
|---|---|---|---|
| `#7` | Liebespaar — Gustav Klimt's *The Kiss* | Akshay Abraham / `@alpersahintech` | [`sources/liebespaar/`](sources/liebespaar/) |

### `ascii_verse_code` (`#8`–`#9`, `#25`–`#28`)
| # | Name | Author / Credit | Source |
|---|---|---|---|
| `#8` | `tv_girl.py` — Duotone Breathing Embrace | `thapasamir` / `@ascii.verse` | [`sources/ascii_verse_code/tv_girl.py`](sources/ascii_verse_code/tv_girl.py) |
| `#9` | `rose_for_you.py` — 3D Gift Box, Rose & Particle Text | `thapasamir` / `@ascii.verse` | [`sources/ascii_verse_code/rose_for_you.py`](sources/ascii_verse_code/rose_for_you.py) |
| `#25` | `Souvlaki` — Cover ASCII (`tv_girl` Engine) | `777` / `@ascii.verse` style | [`engines/ascii-verse.js`](engines/ascii-verse.js) |
| `#26` | `Souvlaki Kinetic` — Animated ASCII Ensemble | `777` / `@ascii.verse` style | [`engines/ascii-verse.js`](engines/ascii-verse.js) |
| `#27` | `Sunset Static` — Golden Shore Full-Detail ASCII | `777` / `@ascii.verse` style | [`engines/ascii-verse.js`](engines/ascii-verse.js) |
| `#28` | `Sunset Kinetic` — Animated Sunrays & Waves | `777` / `@ascii.verse` style | [`engines/ascii-verse.js`](engines/ascii-verse.js) |

### `@dwcminh.ascii` (`#10`–`#23`)
Each folder includes a smooth 24fps cropped VP9 preview under [`media/`](media/) plus the original Python source under [`sources/dwcminh-ascii-art/`](sources/dwcminh-ascii-art/):

| # | Piece | Script | Video Preview |
|---|---|---|---|
| `#10` | Betta Fish | [`betta_fish.py`](sources/dwcminh-ascii-art/BETTA-FISH/betta_fish.py) | [`media/BETTA-FISH.webm`](media/BETTA-FISH.webm) |
| `#11` | Breathe | [`breathe.py`](sources/dwcminh-ascii-art/BREATHE/breathe.py) | [`media/BREATHE.webm`](media/BREATHE.webm) |
| `#12` | Capybara | [`capybara.py`](sources/dwcminh-ascii-art/CAPYBARA/capybara.py) | [`media/CAPYBARA.webm`](media/CAPYBARA.webm) |
| `#13` | Dragon Curve | [`dragon_curve.py`](sources/dwcminh-ascii-art/DRAGON-CURVE/dragon_curve.py) | [`media/DRAGON-CURVE.webm`](media/DRAGON-CURVE.webm) |
| `#14` | Duo Owl | [`duo_owl.py`](sources/dwcminh-ascii-art/DUO-OWL/duo_owl.py) | [`media/DUO-OWL.webm`](media/DUO-OWL.webm) |
| `#15` | Eiffel Tower | [`eiffel_tower.py`](sources/dwcminh-ascii-art/EIFFEL-TOWER/eiffel_tower.py) | [`media/EIFFEL-TOWER.webm`](media/EIFFEL-TOWER.webm) |
| `#16` | Flower Bouquet | [`flower_bouquet.py`](sources/dwcminh-ascii-art/FLOWER-BOUQUET/flower_bouquet.py) | [`media/FLOWER-BOUQUET.webm`](media/FLOWER-BOUQUET.webm) |
| `#17` | Heart | [`heart.py`](sources/dwcminh-ascii-art/HEART/heart.py) | [`media/HEART.webm`](media/HEART.webm) |
| `#18` | Poolrooms | [`poolrooms.py`](sources/dwcminh-ascii-art/POOLROOMS/poolrooms.py) | [`media/POOLROOMS.webm`](media/POOLROOMS.webm) |
| `#19` | Rose Bouquet | [`rose_bouquet.py`](sources/dwcminh-ascii-art/ROSE-BOUQUET/rose_bouquet.py) | [`media/ROSE-BOUQUET.webm`](media/ROSE-BOUQUET.webm) |
| `#20` | Santa | [`santa.py`](sources/dwcminh-ascii-art/SANTA/santa.py) | [`media/SANTA.webm`](media/SANTA.webm) |
| `#21` | Snow Globe | [`snow_globe.py`](sources/dwcminh-ascii-art/SNOW-GLOBE/snow_globe.py) | [`media/SNOW-GLOBE.webm`](media/SNOW-GLOBE.webm) |
| `#22` | Synchronicity | [`synchronicity.py`](sources/dwcminh-ascii-art/SYNCHRONICITY/synchronicity.py) | [`media/SYNCHRONICITY.webm`](media/SYNCHRONICITY.webm) |
| `#23` | Universe | [`universe.py`](sources/dwcminh-ascii-art/UNIVERSE/universe.py) | [`media/UNIVERSE.webm`](media/UNIVERSE.webm) |

## Repository Structure

```text
777/
├── index.html                  # Standalone gallery UI
├── styles.css                  # Dark-theme layout and responsive 35-card grid
├── app.js                      # #0–#34 catalog, filters, stage theater, Grid Overview
├── assets/                     # Source textures for #8 (tv_girl.jpg), #25–#26 (souvlaki.jpg), #27–#28 (sunset_beach.jpg)
├── engines/                    # Modular WebGL1 & Canvas 2D renderers (#0–#9, #24–#28)
├── media/                      # 24fps VP9 clips & JPEG posters (#10–#23, #29–#34)
└── sources/                    # Preserved source repos, licenses, and generators (`souvlaki_ascii/`, `liebespaar/`, `ascii_verse_code/`, `dwcminh-ascii-art/`)
```

## Credits & Attribution

- **#7 Liebespaar**: Original repository by Akshay Abraham ([`akshay-abraham/liebespaar`](https://github.com/akshay-abraham/liebespaar), MIT License), with transcribed animation functions credited to `@alpersahintech` (`sources/liebespaar/LICENSE`).
- **#8–#9 `ascii_verse_code`**: Original Python animations by `thapasamir` ([`thapasamir/ascii_verse_code`](https://github.com/thapasamir/ascii_verse_code)).
- **#10–#23 `@dwcminh.ascii`**: Original Python `pygame-ce` ASCII animations and artwork by `@dwcminh.ascii` ([`dwcminh/ascii-art`](https://github.com/dwcminh/ascii-art); terms in [`sources/dwcminh-ascii-art/LICENSE.txt`](sources/dwcminh-ascii-art/LICENSE.txt)).
- **#29–#34 Souvlaki CRT**: Original generative 24fps VP9 CRT ASCII animations rendered from Slowdive archival MVs & 1994 Toronto live clips via [`sources/souvlaki_ascii/render_ascii_clips.py`](sources/souvlaki_ascii/render_ascii_clips.py).
