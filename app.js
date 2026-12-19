(function () {
  const S = window.Showcase777;

  const GROUPS = [
    { id: "all", label: "All (45)" },
    { id: "originals", label: "Originals (#0–#6, #24)" },
    { id: "liebespaar", label: "Liebespaar (#7)" },
    { id: "ascii_verse", label: "ascii_verse (#8–#9, #25–#28, #35)" },
    { id: "dwcminh", label: "@dwcminh.ascii (#10–#23)" },
    { id: "souvlaki_crt", label: "Souvlaki CRT (#29–#34)" },
    { id: "leo_code_art", label: "@leo.code.art (#36–#44)" }
  ];

  const DWCMINH_META = [
    ["BETTA-FISH", "betta_fish.py", "Betta Fish", "Flowing iridescent betta fins in live ASCII cells.", ["#060913", "#38BDF8", "#F43F5E", "#A855F7"]],
    ["BREATHE", "breathe.py", "Breathe", "Generative typography portrait breathing across cover art luminance.", ["#050608", "#F43F5E", "#60A5FA", "#F8FAFC"]],
    ["CAPYBARA", "capybara.py", "Capybara", "Tranquil citrus-bath capybara scene sculpted in character ramps.", ["#0F172A", "#F59E0B", "#84CC16", "#FDE68A"]],
    ["DRAGON-CURVE", "dragon_curve.py", "Dragon Curve", "Recursive Heighway dragon fractal unfolding in neon ASCII trails.", ["#070A10", "#22D3EE", "#A855F7", "#F472B6"]],
    ["DUO-OWL", "duo_owl.py", "Duo Owl", "Animated emerald owl character study in expressive glyph tiles.", ["#052E16", "#22C55E", "#A3E635", "#FACC15"]],
    ["EIFFEL-TOWER", "eiffel_tower.py", "Eiffel Tower", "Sparkling nocturnal iron lattice illuminated in ASCII mist.", ["#090D16", "#FBBF24", "#FDE68A", "#475569"]],
    ["FLOWER-BOUQUET", "flower_bouquet.py", "Flower Bouquet", "Blooming pastel floral arrangement assembled out of colored glyphs.", ["#0C0A09", "#FB7185", "#4ADE80", "#FACC15"]],
    ["HEART", "heart.py", "Heart", "Pulsating volumetric crimson heart study in dense monospace particles.", ["#090507", "#EF4444", "#FB7185", "#FECDD3"]],
    ["POOLROOMS", "poolrooms.py", "Poolrooms", "Liminal sunlit tiled pool architecture rendered in cyan ASCII depth.", ["#042F2E", "#2DD4BF", "#A5F3FC", "#E2E8F0"]],
    ["ROSE-BOUQUET", "rose_bouquet.py", "Rose Bouquet", "Clustered crimson roses with emerald leaves and atmospheric shimmer.", ["#0B0708", "#E11D48", "#10B981", "#FDA4AF"]],
    ["SANTA", "santa.py", "Santa", "Festive sleigh and snowstorm night sky rendered in terminal glyphs.", ["#0F172A", "#DC2626", "#F8FAFC", "#FACC15"]],
    ["SNOW-GLOBE", "snow_globe.py", "Snow Globe", "Winter cabin trapped inside a swirling glass snow globe in ASCII.", ["#090D16", "#7DD3FC", "#F1F5F9", "#F59E0B"]],
    ["SYNCHRONICITY", "synchronicity.py", "Synchronicity", "Dual-figure rhythmic ASCII study driven by base-image luminance and motion.", ["#070709", "#F59E0B", "#38BDF8", "#F4F4F5"]],
    ["UNIVERSE", "universe.py", "Universe", "Deep-space spiral nebula and star clusters drifting in ASCII characters.", ["#030712", "#6366F1", "#EC4899", "#38BDF8"]]
  ];

  const DESIGNS = [
    {
      id: 0, group: "originals", aspect: "4/3", engine: "webgl",
      short: "#0 Breathing ASCII", title: "Duotone Breathing ASCII Figures",
      creator: "@ascii.verse concept", source: "engines/shaders.js",
      summary: "Full-bleed pitch-black generative ASCII portraiture sculpted from dense characters in rose-pink and cobalt-blue that rhythmically swell, breathe, and shimmer.",
      swatches: [{ hex: "#050507", label: "Void" }, { hex: "#FF4D8D", label: "Rose Pink" }, { hex: "#3B82F6", label: "Cobalt" }, { hex: "#94A3B8", label: "Grain Dust" }],
      typography: "Razor-sharp fixed-width dense GPU glyph matrix (7,000+ cells).",
      motifs: ["100% full-bleed ASCII viewport on pitch-black void", "Alternating rose-pink and cobalt-blue breathing oscillation", "Dynamic rim shimmer"],
      runCmd: "", licenseNote: "Original WebGL1 GLSL study."
    },
    {
      id: 1, group: "originals", aspect: "4/3", engine: "2d",
      short: "#1 LED Seasons", title: "LED Dot-Matrix Seasonal Lakeside",
      creator: "@dwcminh.ascii concept", source: "engines/canvas2d.js",
      summary: "Pixel-art lakeside weeping willow and swinging rope displayed through an illuminated circular LED aperture grid morphing from autumn to winter.",
      swatches: [{ hex: "#2A1F18", label: "Bark" }, { hex: "#E07A2F", label: "Autumn" }, { hex: "#EAB308", label: "Glow" }, { hex: "#7DD3FC", label: "Winter" }],
      typography: "Physical LED pixel matrix with circular aperture gaps.",
      motifs: ["Circular illuminated LED sub-cell mask", "Continuous autumn-to-winter transition", "Swinging rope & lake shimmer"],
      runCmd: "", licenseNote: "Original Canvas 2D visual study."
    },
    {
      id: 2, group: "originals", aspect: "4/3", engine: "2d",
      short: "#2 Mosaic Study", title: "Algorithmic Colored ASCII Mosaic",
      creator: "@alpersahintech concept", source: "engines/canvas2d.js",
      summary: "Full-canvas mosaic artwork built from pure colored ASCII glyphs (@ # 0 = - : .) forming antique gold leaf, B&W robe blocks, jewel rings, and floral meadow.",
      swatches: [{ hex: "#0A0805", label: "Obsidian" }, { hex: "#EAB308", label: "Gold Leaf" }, { hex: "#F5F5F4", label: "Tile White" }, { hex: "#10B981", label: "Emerald" }],
      typography: "Pure colored monospace ASCII glyph grid.",
      motifs: ["High-density Klimt-inspired mosaic", "Contrast of B&W robe blocks & jewel circles", "Floating golden bloom bokeh"],
      runCmd: "", licenseNote: "Original Canvas 2D generative mosaic study."
    },
    {
      id: 3, group: "originals", aspect: "portrait", engine: "2d",
      short: "#3 Light Painting", title: "Long-Exposure Light Painting + Word Captions",
      creator: "paul_west / 4AD", source: "engines/canvas2d.js",
      summary: "1990 dream-pop long-exposure aesthetic: midnight indigo void, diffused magenta corner flare, 35mm grain, additive light-trail ribbons, and word-synced lyrics.",
      swatches: [{ hex: "#050816", label: "Midnight" }, { hex: "#D946EF", label: "Magenta" }, { hex: "#FF2A4B", label: "Crimson" }, { hex: "#FFB020", label: "Amber" }],
      typography: "Clean geometric caption pill highlighting the active word in magenta.",
      motifs: ["3-pass additive optical halation ribbons", "35mm analog film grain", "Word-synced lyric pill"],
      runCmd: "", licenseNote: "Original Canvas 2D light painting study."
    },
    {
      id: 4, group: "originals", aspect: "wide", engine: "webgl-hud",
      short: "#4 Mandelbrot HUD", title: "GPU Infinite Mandelbrot + Floating HUD",
      creator: "zoomingfractal.com concept", source: "engines/shaders.js",
      summary: "GPU WebGL GLSL Mandelbrot deep-zoom shader (220 iterations, smooth escape coloring in terracotta-peach, black bulbs, plum & cyan) framed by floating peripheral HUD pills.",
      swatches: [{ hex: "#E7A290", label: "Peach Escape" }, { hex: "#0A0A0D", label: "Fractal Bulb" }, { hex: "#8B5CF6", label: "Plum" }, { hex: "#38BDF8", label: "Cyan" }],
      typography: "Micro-tracked pill labels and cyan monospace telemetry.",
      motifs: ["Full-bleed 220-iteration GPU fractal shader", "Top depth/iteration readout + 2D|3D toggle", "Floating bottom dock"],
      runCmd: "", licenseNote: "Original WebGL shader study."
    },
    {
      id: 5, group: "originals", aspect: "wide", engine: "webgl-hud",
      short: "#5 Psychedelic ASCII", title: "GPU Colored-ASCII Song Screensavers",
      creator: "Souvlaki Custom Shader", source: "engines/shaders.js",
      summary: "GPU ASCII field shader tuned per Souvlaki track's mood and palette. Use the track switcher above the preview to test all 7 modes.",
      swatches: [{ hex: "#F59E0B", label: "Sun Hits" }, { hex: "#818CF8", label: "Space Indigo" }, { hex: "#2DD4BF", label: "Machine Teal" }, { hex: "#F472B6", label: "Alison Rose" }],
      typography: "GPU-sampled ASCII density ramp with multi-stop gradients.",
      motifs: ["7 track-specific generative formulas", "Low-power GPU font-atlas pass", "Floating track telemetry badge"],
      runCmd: "", licenseNote: "Original WebGL shader study."
    },
    {
      id: 6, group: "originals", aspect: "wide", engine: "webgl",
      short: "#6 3D Tesseract", title: "GPU 3D Infinite Tesseract Lattice",
      creator: "@danirgamemc concept", source: "engines/shaders.js",
      summary: "Real-time 3D raymarched architectural lattice inspired by Interstellar's 5D Tesseract: continuous flight through slate fog, dark X-trusses, and cyan nodes.",
      swatches: [{ hex: "#0E151B", label: "Slate Fog" }, { hex: "#1A2126", label: "Dark Truss" }, { hex: "#38BDF8", label: "Cyan Beam" }, { hex: "#B8F2FF", label: "Node Glow" }],
      typography: "Minimal center crosshair over 3D atmospheric fog.",
      motifs: ["Infinite cubic truss grid + diagonal X-bracing", "Volumetric cyan intersection bloom", "Continuous camera flight"],
      runCmd: "", licenseNote: "Original WebGL raymarched shader."
    },
    {
      id: 7, group: "liebespaar", aspect: "kiss", engine: "liebespaar",
      short: "#7 Liebespaar", title: "Liebespaar — Gustav Klimt's The Kiss",
      creator: "Akshay Abraham / @alpersahintech", source: "sources/liebespaar/",
      summary: "Exact Canvas 2D engine from liebespaar (the_kiss.js + canvas.js): 7 timed layers of gold leaf patches, meadow flowers, cloak aura, robe tiles, dress rings, lovers, and falling golden vines.",
      swatches: [{ hex: "#120C04", label: "Charcoal" }, { hex: "#EDBB50", label: "Gold Leaf" }, { hex: "#D33829", label: "Crimson" }, { hex: "#943DD3", label: "Violet" }, { hex: "#5E852F", label: "Meadow" }],
      typography: "108×70 monospace glyph tiles packed in Uint32Array with screen-blended bloom.",
      motifs: ["7 sequential animated layers across ~23s", "Pre-cached pixel tiles + blur bloom pass", "Original source preserved in sources/liebespaar/"],
      runCmd: "python -m http.server  # open ./sources/liebespaar/",
      licenseNote: "MIT License (Akshay Abraham); transcribed functions credited to @alpersahintech."
    },
    {
      id: 8, group: "ascii_verse", aspect: "kiss", engine: "2d",
      short: "#8 TV Girl Embrace", title: "tv_girl.py — Duotone Breathing Embrace",
      creator: "thapasamir / @ascii.verse", source: "sources/ascii_verse_code/tv_girl.py",
      summary: "Faithful live Canvas 2D port of tv_girl.py sampling ./assets/tv_girl.jpg: chest breath swell, neck pivot tilt, alternating pink/blue light modulation, and 24-frame film grain.",
      swatches: [{ hex: "#040406", label: "Void" }, { hex: "#F4437A", label: "Pink" }, { hex: "#3B82F6", label: "Blue" }, { hex: "#F8FAFC", label: "Highlight" }],
      typography: "47-character luminance ramp rendered in true RGB.",
      motifs: ["Bilinear image sampling with breath & head-tilt kinematics", "Pink/blue reciprocal light pulse", "24 deterministic film grain frames"],
      runCmd: "cd sources/ascii_verse_code && pip install numpy pillow && python tv_girl.py",
      licenseNote: "Original Python script & assets included with author permission."
    },
    {
      id: 9, group: "ascii_verse", aspect: "4/3", engine: "2d",
      short: "#9 Rose For You", title: "rose_for_you.py — 3D Gift Box, Rose & Particle Text",
      creator: "thapasamir / @ascii.verse", source: "sources/ascii_verse_code/rose_for_you.py",
      summary: "18-second animated 3D ASCII sequence: gift box descends, lid opens and bow flies off, stem and 24-petal red rose bloom, outer petals fall, and sparks spell \"for you\" over twinkling stars.",
      swatches: [{ hex: "#030408", label: "Night Sky" }, { hex: "#802ED9", label: "Violet Box" }, { hex: "#FFC738", label: "Gold Ribbon" }, { hex: "#FF1F33", label: "Crimson" }, { hex: "#1AD94D", label: "Stem" }],
      typography: "True-color 47-character luminance ASCII with star ramps.",
      motifs: ["3D perspective point splatting (gift box, bow, stem, golden-angle rose)", "Detaching petals + particle-assembled \"for you\" text", "18s continuous loop with Replay"],
      runCmd: "cd sources/ascii_verse_code && pip install numpy pillow && python rose_for_you.py",
      licenseNote: "Original Python script included with author permission."
    }
  ];

  DWCMINH_META.forEach(([folder, pyName, label, summary, hexes], offset) => {
    const id = 10 + offset;
    DESIGNS.push({
      id,
      group: "dwcminh",
      aspect: "dwc",
      engine: "video",
      short: `#${id} ${label}`,
      title: `${folder} (${pyName})`,
      creator: "@dwcminh.ascii",
      source: `sources/dwcminh-ascii-art/${folder}/${pyName}`,
      summary: `${summary} Cropped 24fps artwork stream + full Python source included in sources/dwcminh-ascii-art/${folder}/.`,
      swatches: hexes.map((hex) => ({ hex, label: hex })),
      typography: "Official @dwcminh.ascii pygame-ce monospace rendering at 24fps.",
      motifs: [
        `Smooth 24fps VP9 video preview (${folder}.webm)`,
        "Lightweight JPEG poster for instant grid thumbnails",
        `Full Python source at sources/dwcminh-ascii-art/${folder}/`
      ],
      runCmd: `cd sources/dwcminh-ascii-art/${folder} && pip install -r requirements.txt && python ${pyName}`,
      licenseNote: "© 2026 @dwcminh.ascii — credit preserved per sources/dwcminh-ascii-art/LICENSE.txt.",
      video: `./media/${folder}.webm`,
      poster: `./media/${folder}.jpg`
    });
  });

  DESIGNS.push({
    id: 24,
    group: "originals",
    aspect: "tarot",
    engine: "triptych",
    short: "#24 Gilded Triptych",
    title: "Gilded Tarot Triptych — Knight, Maiden & Rogue",
    creator: "@777.procedural",
    source: "engines/triptych.js",
    summary: "Layered procedural ASCII tarot portrait (112×96 cells) building a charcoal sunburst halo, antique double gold border, steel-armored knight, gold-embroidered rogue with glowing amber vials, marigold brocade maiden, sheer gossamer veil, and star-flared clasped hands.",
    swatches: [
      { hex: "#16120e", label: "Charcoal" },
      { hex: "#d2ae77", label: "Gold Frame" },
      { hex: "#8c929c", label: "Steel" },
      { hex: "#f0ba53", label: "Marigold" },
      { hex: "#fde047", label: "Amber Vials" }
    ],
    typography: "112×96 monospace glyph tiles packed in Uint32Array with screen-blended bloom.",
    motifs: [
      "7 sequential construction layers across charcoal sunburst & double gold border",
      "Procedural floral damask brocade, plaid gloves & steel armor shading",
      "Screen-composited bloom on 3 amber vials, ring star flare & floating orbs"
    ],
    runCmd: "",
    licenseNote: "Original procedural Canvas 2D ASCII study."
  });

  DESIGNS.push({
    id: 25,
    group: "ascii_verse",
    aspect: "square",
    engine: "2d",
    short: "#25 Souvlaki",
    title: "Slowdive — Souvlaki Cover ASCII (tv_girl Engine)",
    creator: "@777.ascii",
    source: "engines/ascii-verse.js",
    summary: "Supersampled Canvas 2D ASCII adaptation of Slowdive's Souvlaki cover using the tv_girl.py pipeline over ./assets/souvlaki.jpg: 2x2 bilinear sub-sampling across 112x70 cells preserving sunlit facial highlights, crimson/auburn tones, dark knit textures, and bottom-left lettering.",
    swatches: [
      { hex: "#0c0a0b", label: "Shadow Knit" },
      { hex: "#d1ceb8", label: "Sunlit Haze" },
      { hex: "#f5e3d0", label: "Porcelain" },
      { hex: "#a64532", label: "Auburn / Lip" },
      { hex: "#7e7a78", label: "Slate Collar" }
    ],
    typography: "47-character luminance ramp (112×70, 2×2 supersampled) in 6-bit RGB.",
    motifs: [
      "2×2 bilinear sub-sampling preserving all 5 portraits & caption",
      "Warm sunlight vs cool shadow reciprocal 20s breath pulse",
      "24 deterministic film grain frames over full-range tonal curve"
    ],
    runCmd: "",
    licenseNote: "Built in engines/ascii-verse.js using the tv_girl.py sampling architecture."
  });

  DESIGNS.push({
    id: 26,
    group: "ascii_verse",
    aspect: "square",
    engine: "2d",
    short: "#26 Souvlaki Psychedelic",
    title: "Slowdive — Souvlaki Psychedelic ASCII (Liquid Reverb)",
    creator: "@777.ascii",
    source: "engines/ascii-verse.js",
    summary: "Psychedelic kinetic ASCII adaptation of Slowdive's Souvlaki cover over ./assets/souvlaki.jpg: liquid dream-pop warp, chromatic RGB dispersion, swirling polar plasma waves, 4-stop iridescent hue cycling (rose/amber/teal/indigo), morphing crest glyphs, and 72 orbital ASCII sparks.",
    swatches: [
      { hex: "#f472b6", label: "Alison Rose" },
      { hex: "#fbbf24", label: "Solar Amber" },
      { hex: "#2dd4bf", label: "Machine Teal" },
      { hex: "#818cf8", label: "Space Indigo" },
      { hex: "#06050a", label: "Void" }
    ],
    typography: "47-character psychedelic ramp (112×70, 2×2 supersampled) with RGB dispersion.",
    motifs: [
      "Liquid polar-plasma warp + RGB chromatic dispersion split",
      "4-stop iridescent hue cycling across shadows, haze & aura",
      "72 swirling orbital ASCII particles + rainbow caption spotlight"
    ],
    runCmd: "",
    licenseNote: "Animated kinetic ASCII variation built in engines/ascii-verse.js."
  });

  DESIGNS.push({
    id: 27,
    group: "ascii_verse",
    aspect: "sunset",
    engine: "2d",
    short: "#27 Sunset Static",
    title: "Golden Shore Silhouettes — Static Detail ASCII",
    creator: "@777.ascii",
    source: "engines/ascii-verse.js",
    summary: "Static full-detail ASCII study of ./assets/sunset_beach.jpg (108×80, 2×2 supersampled): crisp directional diffraction sunbeams radiating from the horizon sun across rolling ocean foam, warm sand, prismatic rainbow lens flares, glasses, neck chain, and silhouette profiles.",
    swatches: [
      { hex: "#fef9c3", label: "Sunbeam" },
      { hex: "#4ade80", label: "Prism Flare" },
      { hex: "#f59e0b", label: "Halo Ring" },
      { hex: "#8a7042", label: "Wet Sand" },
      { hex: "#1c1810", label: "Silhouette" }
    ],
    typography: "47-character luminance & directional beam ramp (108×80) in 6-bit RGB.",
    motifs: [
      "Directional /, \\, |, * sunrays radiating across sky, ocean & flares",
      "Dual hi/lo sub-pixel contrast preserving glasses, chain, stick & crest",
      "Zero motion flicker — pure static tonal & color fidelity"
    ],
    runCmd: "",
    licenseNote: "Static detail ASCII study built in engines/ascii-verse.js."
  });

  DESIGNS.push({
    id: 28,
    group: "ascii_verse",
    aspect: "sunset",
    engine: "2d",
    short: "#28 Sunset Waves",
    title: "Golden Shore Silhouettes — Animated ASCII Water Waves",
    creator: "@777.ascii",
    source: "engines/ascii-verse.js",
    summary: "Kinetic ASCII version of #27 (108×80, 2×2 supersampled): the sky-water border moves as a single continuous rolling wave (~, =, -, _) along the tilted horizon, while the sun rays match the original photo's exact down-left and down-right diffraction streaks without artificial upward spokes.",
    swatches: [
      { hex: "#fef9c3", label: "Sunbeam" },
      { hex: "#4ade80", label: "Prism Flare" },
      { hex: "#f97316", label: "Amber Ring" },
      { hex: "#cbd5e1", label: "Horizon Wave" },
      { hex: "#1c1810", label: "Silhouette" }
    ],
    typography: "47-character ramp (108×80, 2×2 supersampled) with single-wave horizon border.",
    motifs: [
      "Single rolling ASCII wave (~, =, -, _) along the sky-water border",
      "Photo-matched diagonal sun rays (41°, 137°, 113°, 29°) & water glint",
      "Static #27 silhouettes, cigarette, glasses, sand & rainbow flares"
    ],
    runCmd: "",
    licenseNote: "Animated coastal ASCII study built in engines/ascii-verse.js."
  });

  DESIGNS.push({
    id: 29,
    group: "souvlaki_crt",
    aspect: "sync96",
    engine: "video",
    short: "#29 Souvlaki Sync",
    title: "Slowdive — Souvlaki Synchronicity (MV & 1994 Live ASCII)",
    creator: "Souvlaki Archive / CRT ASCII",
    source: "sources/souvlaki_ascii/render_ascii_clips.py",
    summary: "Glowing 3-strip CRT terminal animation inspired by #22 Synchronicity, generated from Slowdive's Alison official music video and 1994 Toronto live performances (When the Sun Hits & Souvlaki Space Station) with phosphor persistence, Sobel edge glyphs, and bloom.",
    swatches: [
      { hex: "#040406", label: "CRT Void" },
      { hex: "#38BDF8", label: "Alison Cyan" },
      { hex: "#FBBF24", label: "Sun Amber" },
      { hex: "#FB7185", label: "Rose Station" }
    ],
    typography: "124×96 monochrome & tri-band CRT phosphor font ramp with Sobel edge strokes (- / | \\).",
    motifs: [
      "3 independent horizontal drifting Slowdive MV & 1994 live strips",
      "5×5 block-ASCII SLOWDIVE / SOUVLAKI glowing header",
      "Dual-pass phosphor persistence & Gaussian bloom"
    ],
    runCmd: "",
    licenseNote: "Original generative CRT ASCII pipeline over Slowdive archival clips.",
    video: "./media/SOUVLAKI-SYNC.webm",
    poster: "./media/SOUVLAKI-SYNC.jpg"
  });

  const SOUVLAKI_CRT_META = [
    [
      30, "ALISON-MV-ASCII", "Alison MV",
      "Slowdive — Alison Official MV CRT ASCII",
      "Phosphor-persistence 124×70 CRT terminal rendering of Slowdive's Alison official 1993 music video with Sobel edge glyphs and bloom.",
      [["#040406", "CRT Void"], ["#38BDF8", "Alison Cyan"], ["#60A5FA", "Cobalt Glow"], ["#E2E8F0", "Phosphor Mist"]],
      "Alison 1993 MV archival loop"
    ],
    [
      31, "CATCHBREEZE-MV-ASCII", "Catch the Breeze MV",
      "Slowdive — Catch the Breeze Official MV CRT ASCII",
      "Glowing 124×70 CRT terminal loop generated from Slowdive's Catch the Breeze official music video with dual-pass phosphor persistence.",
      [["#05060A", "CRT Void"], ["#818CF8", "Indigo Haze"], ["#F472B6", "Rose Bloom"], ["#F1F5F9", "Silver Mist"]],
      "Catch the Breeze MV translucent glow"
    ],
    [
      32, "SUNHITS-94-ASCII", "Sun Hits '94",
      "Slowdive — When the Sun Hits (1994 Toronto Live CRT ASCII)",
      "Amber-flashed 124×70 CRT ASCII capture of Slowdive's 1994 Toronto live performance of When the Sun Hits with Sobel edge strokes.",
      [["#070504", "Stage Black"], ["#FBBF24", "Sun Amber"], ["#FB7185", "Feedback Rose"], ["#FEF3C7", "Filament Gold"]],
      "1994 Toronto live wash & strobe bloom"
    ],
    [
      33, "SPACESTATION-94-ASCII", "Space Station '94",
      "Slowdive — Souvlaki Space Station (1994 Toronto Live CRT ASCII)",
      "Deep-space 124×70 CRT terminal rendition of Slowdive's 1994 Toronto live Souvlaki Space Station jam with Sobel edge glyphs.",
      [["#040407", "Deep Void"], ["#A78BFA", "Nebula Violet"], ["#38BDF8", "Dub Cyan"], ["#E0F2FE", "Starlight"]],
      "1994 Toronto dub-shoegaze stage haze"
    ],
    [
      34, "MACHINEGUN-94-ASCII", "Machine Gun '94",
      "Slowdive — Machine Gun (1994 Toronto Live CRT ASCII)",
      "Dream-soaked 124×70 CRT ASCII loop from Slowdive's 1994 Toronto live performance of Machine Gun with phosphor decay.",
      [["#050608", "CRT Black"], ["#60A5FA", "Nocturne Blue"], ["#F43F5E", "Crimson Pulse"], ["#E2E8F0", "Monochrome Snow"]],
      "1994 Toronto nocturnal stage silhouette"
    ]
  ];

  SOUVLAKI_CRT_META.forEach(([id, slug, shortTitle, title, summary, swatches, motif]) => {
    DESIGNS.push({
      id,
      group: "souvlaki_crt",
      aspect: "crt868",
      engine: "video",
      short: `#${id} ${shortTitle}`,
      title,
      creator: "Souvlaki Archive / CRT ASCII",
      source: "sources/souvlaki_ascii/render_ascii_clips.py",
      summary,
      swatches: swatches.map(([hex, label]) => ({ hex, label })),
      typography: "124×70 monochrome & tint-graded CRT ASCII ramp with Sobel edge strokes (- / | \\).",
      motifs: [motif, "Dual-pass phosphor persistence & Gaussian bloom", "24fps VP9 WebM hardware-friendly loop"],
      runCmd: "",
      licenseNote: "Original generative CRT ASCII pipeline over Slowdive archival clips.",
      video: `./media/${slug}.webm`,
      poster: `./media/${slug}.jpg`
    });
  });

  DESIGNS.push({
    id: 35,
    group: "ascii_verse",
    aspect: "sunset",
    engine: "2d",
    short: "#35 Sunset Kinetic II",
    title: "Golden Shore Silhouettes — True-Detail Kinetic ASCII",
    creator: "@777.ascii",
    source: "engines/ascii-verse.js",
    summary: "Ultra-HD 186×146 (27,156 cells, 1116×1314 native bitmap blitter) 2×3 sub-cell shape-matching kinetic ASCII reconstruction of ./assets/sunset_beach.jpg at full 855×1004 resolution: every silhouette edge, eyeglasses wire frame, diagonal cigarette, cupped lighter hand, silver neck chain, shirt print, rainbow prism flare, and golden sand grain is matched to its exact 6D glyph shape, paired with bright sunlit daylight sky and inverted #44 Han River perspective waves.",
    swatches: [
      { hex: "#fff6d1", label: "Sun Path" },
      { hex: "#9bb0c4", label: "Slate Wave" },
      { hex: "#34d399", label: "Prism Cyan" },
      { hex: "#f5b963", label: "Amber Horizon" },
      { hex: "#21190e", label: "Silhouette" }
    ],
    typography: "186×146 2×3 sub-cell shape-matched 6×9 bitmap ASCII (69-glyph atlas, 1116×1314 HD buffer).",
    motifs: [
      "2×3 sub-cell shape matching preserving eyeglasses lens, cigarette, fingers & silver neck chain",
      "Inverted daylight #44 water: bright sunlit ocean with darker moving perspective waves",
      "Pre-cached Uint32Array static foreground + fast bitmap blitter for smooth 30fps HD playback"
    ],
    runCmd: "",
    licenseNote: "True-detail kinetic coastal ASCII reconstruction built in engines/ascii-verse.js."
  });

  const LEO_META = [
    [
      36, "LEO-CHRISTMAS", "square", "Christmas Tree",
      "Christmas Tree in ASCII (christmas.py)",
      "https://www.instagram.com/leo.code.art/reel/DhCkfFozlg0/",
      "Animated nocturnal ASCII Christmas tree with glowing ornaments, twinkling halo pulse, and gently drifting snowfall cropped cleanly from @leo.code.art's reel (Dec 16, 2026).",
      [["#050608", "Night Void"], ["#22C55E", "Pine Green"], ["#FACC15", "Ornament Gold"], ["#F8FAFC", "Snowfall"]],
      "Glowing ornament halo & layered ASCII pine snowfall"
    ],
    [
      37, "LEO-HANGANG", "square", "Hangang Winter",
      "Hangang Riverside Snow (hangang.py)",
      "https://www.instagram.com/leo.code.art/reel/DhCtWt_t0Hf/",
      "Atmospheric winter riverside scene at Hangang featuring a snowy park bench, warm streetlamp, sitting cat, bridge span, and passing metro train cropped cleanly from @leo.code.art's reel (Dec 17, 2026).",
      [["#0F172A", "Winter Dusk"], ["#93C5FD", "Snow Mist"], ["#FBBF24", "Lamp Glow"], ["#C2410C", "Cat Tabby"]],
      "Riverside bridge, glowing streetlamp & seated cat"
    ],
    [
      38, "LEO-FIREWORKS", "square", "Fireworks",
      "Fireworks Festival in ASCII (fireworks.py)",
      "https://www.instagram.com/leo.code.art/reel/DhDCg14tGfs/",
      "Golden chrysanthemum ASCII fireworks bursting over a glowing suspension bridge and waterfront city lights cropped cleanly from @leo.code.art's reel (Dec 17, 2026).",
      [["#05060A", "Night Sky"], ["#FDE047", "Burst Gold"], ["#F97316", "Amber Trails"], ["#94A3B8", "Bridge Steel"]],
      "Ascending rocket fuse & chrysanthemum bursts over skyline"
    ],
    [
      39, "LEO-CANAL", "leoCanal", "Canal City",
      "Canal City Hakata in ASCII (canal.py)",
      "https://www.instagram.com/leo.code.art/reel/DhDcSjMz6Ay/",
      "Tall 180×156 colored ASCII night vista of Canal City Hakata featuring illuminated multi-story terraces, glowing canal walkway, and pink-violet fountain jets cropped from @leo.code.art's reel (Dec 17, 2026).",
      [["#0A060E", "Night Shadow"], ["#F59E0B", "Warm Arcade"], ["#EC4899", "Fountain Pink"], ["#A855F7", "Neon Violet"]],
      "Multi-level illuminated architecture & animated fountain jets"
    ],
    [
      40, "LEO-WAVES", "leoWave", "ASCII Waves",
      "Ocean Waves & Foam in ASCII (waves.py)",
      "https://www.instagram.com/leo.code.art/reel/DhFWFbMz2Wg/",
      "Hypnotic top-down ASCII ocean surf breaking diagonally across dark wet sand with curling foam glyphs (` .:-~+ox0O8@`) cropped cleanly from @leo.code.art's reel (Dec 18, 2026).",
      [["#040709", "Wet Sand"], ["#2DD4BF", "Surf Teal"], ["#67E8F9", "Seafoam"], ["#F1F5F9", "Whitewater"]],
      "Diagonal breaking swell & high-contrast foam crest glyphs"
    ],
    [
      41, "LEO-SAKURA", "leoTree", "Sakura Tree",
      "Cherry Blossom in ASCII (sakura.py)",
      "https://www.instagram.com/leo.code.art/reel/DhGIcUczjRo/",
      "Blooming pink ASCII cherry blossom tree swaying in the wind with drifting petals and twinkle highlights on pitch black cropped cleanly from @leo.code.art's reel (Dec 18, 2026).",
      [["#050507", "Void"], ["#F9A8D4", "Blossom Pink"], ["#F472B6", "Deep Petal"], ["#78716C", "Bark"]],
      "Seasonal blossom bloom cycle & drifting windborne petals"
    ],
    [
      42, "LEO-SNOWLIGHT", "leoWave", "Snowlight",
      "Snowfall & Streetlamp in ASCII (snowlight.py)",
      "https://www.instagram.com/leo.code.art/reel/DhGaW2Qz7xj/",
      "Moody winter night ASCII study of a flickering streetlamp, utility pole, overhead power lines, and falling snow (` .,:+*oxO@`) cropped cleanly from @leo.code.art's reel (Dec 18, 2026).",
      [["#030406", "Winter Black"], ["#FEF3C7", "Lamp Core"], ["#F59E0B", "Warm Flicker"], ["#CBD5E1", "Power Lines"]],
      "Flickering streetlamp glow halo & dense layered snowfall"
    ],
    [
      43, "LEO-GINKGO", "leoTree", "Ginkgo Tree",
      "Autumn Ginkgo Tree in ASCII (ginkgo.py)",
      "https://www.instagram.com/leo.code.art/reel/DhHym9DTLFS/",
      "Golden autumn ASCII ginkgo tree shedding shimmering leaves into the ground drift on a pitch-black canvas cropped cleanly from @leo.code.art's reel (Dec 18, 2026).",
      [["#060503", "Void"], ["#FACC15", "Ginkgo Gold"], ["#CA8A04", "Deep Amber"], ["#A8A29E", "Trunk"]],
      "Autumn breeze leaf-fall & settled glowing leaf carpet"
    ],
    [
      44, "LEO-HANRIVER", "leoWave", "Han River",
      "Han River Twilight in ASCII (hanriver.py)",
      "https://www.instagram.com/leo.code.art/reel/DhIgucdz5lu/",
      "Newest @leo.code.art reel (Dec 19, 2026): shimmering golden sun reflection across twilight Han River water framed by dark silhouettes and horizontal ASCII ripples.",
      [["#06070B", "Twilight"], ["#FDE68A", "Sun Path"], ["#F59E0B", "Gold Glint"], ["#475569", "River Slate"]],
      "Shimmering sun column reflection over horizontal river ripples"
    ]
  ];

  LEO_META.forEach(([id, slug, aspect, shortTitle, title, url, summary, swatches, motif]) => {
    DESIGNS.push({
      id,
      group: "leo_code_art",
      aspect,
      engine: "video",
      short: `#${id} ${shortTitle}`,
      title,
      creator: "@leo.code.art",
      source: url,
      summary,
      swatches: swatches.map(([hex, label]) => ({ hex, label })),
      typography: "Cropped 24fps VP9 preview from @leo.code.art's public Instagram reel (editor pane removed).",
      motifs: [motif, "Original Python helper modules are not published in the reel snippet", "24fps VP9 WebM hardware-friendly loop"],
      runCmd: "",
      licenseNote: `All credit to @leo.code.art (Instagram reel ${url}). Scrolling reel snippets reference private helper modules, so these entries are preserved as cropped visual previews.`,
      video: `./media/${slug}.webm`,
      poster: `./media/${slug}.jpg`
    });
  });

  const frameShell = document.getElementById("frame-shell");
  const glCanvas = document.getElementById("webgl-canvas");
  const hudCanvas = document.getElementById("hud-canvas");
  const kissCanvas = document.getElementById("liebespaar-canvas");
  const triptychCanvas = document.getElementById("triptych-canvas");
  const mediaVideo = document.getElementById("media-video");
  const fractalHud = document.getElementById("fractal-hud");
  const fracDepthEl = document.getElementById("frac-depth");
  const filterBar = document.getElementById("filter-bar");
  const tabStrip = document.getElementById("tab-strip");
  const stageView = document.getElementById("stage-view");
  const gridView = document.getElementById("grid-view");
  const toggleGridBtn = document.getElementById("toggle-grid-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const songBar = document.getElementById("song-bar");
  const pauseBtn = document.getElementById("pause-btn");
  const replayBtn = document.getElementById("replay-btn");
  const stageMotionNote = document.getElementById("stage-motion-note");

  const hCtx = hudCanvas.getContext("2d");
  const webglEngine = S.createWebGLEngine(glCanvas);
  const kissStageRenderer = S.createLiebespaarRenderer(kissCanvas);
  const triptychStageRenderer = S.createTriptychRenderer(triptychCanvas);

  let activeId = 0;
  let activeGroup = "all";
  let activeSongIdx = 0;
  let isGrid = false;
  let isPaused = false;
  let phase = 0;
  let lastDraw = 0;

  S.initTvGirl("./assets/tv_girl.jpg", () => {
    if (!isGrid && activeId === 8) renderStageOnce();
    if (isGrid) renderGridOverview();
  });

  S.initSouvlaki("./assets/souvlaki.jpg", () => {
    if (!isGrid && (activeId === 25 || activeId === 26)) renderStageOnce();
    if (isGrid) renderGridOverview();
  });

  S.initSunset("./assets/sunset_beach.jpg", () => {
    if (!isGrid && (activeId === 27 || activeId === 28 || activeId === 35)) renderStageOnce();
    if (isGrid) renderGridOverview();
  });

  function drawOverlayHUD(id, w, h, t) {
    hCtx.clearRect(0, 0, w, h);
    if (id >= 1 && id <= 3) {
      S.drawOriginal2D(id, hCtx, w, h, t);
    } else if (id === 4) {
      const cycle = (t * 0.48) % 12.0;
      fracDepthEl.textContent = `2^${(1.0 + cycle * 1.08).toFixed(1)}`;
    } else if (id === 5) {
      const s = S.ASCII_SONGS[activeSongIdx] || S.ASCII_SONGS[0];
      hCtx.fillStyle = "rgba(7, 8, 10, 0.76)";
      hCtx.fillRect(14, h - 38, 260, 24);
      hCtx.font = "12px monospace";
      hCtx.textAlign = "left";
      hCtx.fillStyle = `rgb(${Math.round(s.c1[0] * 255)}, ${Math.round(s.c1[1] * 255)}, ${Math.round(s.c1[2] * 255)})`;
      hCtx.fillText(`song shader: ${s.name}`, 22, h - 22);
    } else if (id === 6) {
      hCtx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      hCtx.lineWidth = 1.2;
      hCtx.beginPath();
      hCtx.moveTo(w / 2 - 6, h / 2); hCtx.lineTo(w / 2 + 6, h / 2);
      hCtx.moveTo(w / 2, h / 2 - 6); hCtx.lineTo(w / 2, h / 2 + 6);
      hCtx.stroke();
    } else if (id === 8) {
      S.drawTvGirlFrame(hCtx, w, h, t);
    } else if (id === 9) {
      S.drawRoseForYouFrame(hCtx, w, h, t);
    } else if (id === 25) {
      S.drawSouvlakiFrame(hCtx, w, h, t);
    } else if (id === 26) {
      S.drawSouvlakiKineticFrame(hCtx, w, h, t);
    } else if (id === 27) {
      S.drawSunsetStaticFrame(hCtx, w, h);
    } else if (id === 28) {
      S.drawSunsetAnimatedFrame(hCtx, w, h, t);
    } else if (id === 35) {
      S.drawSunsetKineticV2Frame(hCtx, w, h, t);
    }
  }

  function aspectClassFor(aspect) {
    if (aspect === "portrait") return "frame-shell aspect-portrait";
    if (aspect === "kiss") return "frame-shell aspect-kiss";
    if (aspect === "square") return "frame-shell aspect-square";
    if (aspect === "sunset") return "frame-shell aspect-sunset";
    if (aspect === "tarot") return "frame-shell aspect-tarot";
    if (aspect === "sync96") return "frame-shell aspect-sync96";
    if (aspect === "crt868") return "frame-shell aspect-crt868";
    if (aspect === "leoCanal") return "frame-shell aspect-leo-canal";
    if (aspect === "leoWave") return "frame-shell aspect-leo-wave";
    if (aspect === "leoTree") return "frame-shell aspect-leo-tree";
    if (aspect === "dwc") return "frame-shell aspect-dwc";
    if (aspect === "4/3") return "frame-shell aspect-4-3";
    return "frame-shell aspect-wide";
  }

  function sizeActiveStage(d) {
    frameShell.className = aspectClassFor(d.aspect);
    const rect = frameShell.getBoundingClientRect();
    const dpr = d.id === 35
      ? Math.min(Math.max(window.devicePixelRatio || 1, 1.8), 2.0)
      : Math.min(window.devicePixelRatio || 1, 1.5);
    const fbW = d.aspect === "portrait" ? 400 : d.aspect === "kiss" ? 540 : d.aspect === "square" ? 540 : d.aspect === "sunset" ? 480 : d.aspect === "tarot" ? 450 : d.aspect === "sync96" ? 480 : d.aspect === "crt868" ? 600 : d.aspect === "dwc" ? 450 : d.aspect === "4/3" ? 600 : 720;
    const fbH = d.aspect === "portrait" ? 620 : d.aspect === "kiss" ? 558 : d.aspect === "square" ? 540 : d.aspect === "sunset" ? 564 : d.aspect === "tarot" ? 620 : d.aspect === "sync96" ? 531 : d.aspect === "crt868" ? 484 : d.aspect === "dwc" ? 540 : d.aspect === "4/3" ? 450 : 450;
    const w = Math.max(320, Math.round((rect.width || fbW) * dpr));
    const h = Math.max(240, Math.round((rect.height || fbH) * dpr));
    if (hudCanvas.width !== w || hudCanvas.height !== h) {
      hudCanvas.width = w;
      hudCanvas.height = h;
    }
    return { w, h };
  }

  function renderStageOnce() {
    const d = DESIGNS.find((x) => x.id === activeId) || DESIGNS[0];
    const isVideo = d.engine === "video";
    const isKiss = d.engine === "liebespaar";
    const isTriptych = d.engine === "triptych";
    const usesGL = webglEngine.isReady() && (d.engine === "webgl" || d.engine === "webgl-hud");
    const usesHud = !isVideo && !isKiss && !isTriptych;

    glCanvas.classList.toggle("hidden", !usesGL);
    hudCanvas.classList.toggle("hidden", !usesHud);
    kissCanvas.classList.toggle("hidden", !isKiss);
    triptychCanvas.classList.toggle("hidden", !isTriptych);
    mediaVideo.classList.toggle("hidden", !isVideo);
    fractalHud.classList.toggle("hidden", d.id !== 4);

    if (!isVideo && !mediaVideo.paused) mediaVideo.pause();
    if (isVideo) {
      frameShell.className = aspectClassFor(d.aspect);
      if (mediaVideo.dataset.id !== String(d.id)) {
        mediaVideo.dataset.id = String(d.id);
        mediaVideo.poster = d.poster;
        mediaVideo.src = d.video;
        mediaVideo.currentTime = 0;
        if (!isPaused) mediaVideo.play().catch(() => {});
      }
      return;
    }
    if (isKiss) {
      frameShell.className = aspectClassFor(d.aspect);
      kissStageRenderer.render(phase % 24.0);
      return;
    }
    if (isTriptych) {
      frameShell.className = aspectClassFor(d.aspect);
      triptychStageRenderer.render(phase % 24.0);
      return;
    }
    const { w, h } = sizeActiveStage(d);
    if (usesGL) webglEngine.render(d.id, w, h, phase, activeSongIdx);
    drawOverlayHUD(d.id, w, h, phase);
  }

  function visibleDesigns() {
    return activeGroup === "all" ? DESIGNS : DESIGNS.filter((d) => d.group === activeGroup);
  }

  function groupLabelFor(gid) {
    const g = GROUPS.find((x) => x.id === gid);
    return g ? g.label : gid;
  }

  function selectDesign(id, resetPhase = false) {
    activeId = id;
    if (resetPhase || id === 7 || id === 9 || id === 24 || id === 26) phase = 0;
    isGrid = false;
    stageView.classList.remove("hidden");
    gridView.classList.add("hidden");
    toggleGridBtn.textContent = "Grid Overview (All 35)";

    const d = DESIGNS.find((x) => x.id === id) || DESIGNS[0];
    document.getElementById("stage-badge").textContent = `#${d.id}`;
    document.getElementById("stage-title").textContent = d.title;
    document.getElementById("stage-creator").textContent = d.creator;
    document.getElementById("detail-num-pill").textContent = `#${d.id}`;
    document.getElementById("detail-group-pill").textContent = groupLabelFor(d.group);
    document.getElementById("detail-heading").textContent = `#${d.id} — ${d.title}`;
    document.getElementById("detail-summary").textContent = d.summary;
    document.getElementById("detail-type").textContent = d.typography;
    document.getElementById("detail-source").textContent = d.source;
    document.getElementById("detail-license").textContent = d.licenseNote || "";

    const runWrap = document.getElementById("detail-run-wrap");
    const runEl = document.getElementById("detail-run");
    if (d.runCmd) {
      runWrap.classList.remove("hidden");
      runEl.textContent = d.runCmd;
    } else {
      runWrap.classList.add("hidden");
    }

    const swatchesEl = document.getElementById("detail-swatches");
    swatchesEl.innerHTML = "";
    for (const s of d.swatches) {
      const chip = document.createElement("span");
      chip.className = "swatch-chip";
      chip.innerHTML = `<span class="swatch-box" style="background:${s.hex}"></span><span>${s.label}</span>`;
      swatchesEl.appendChild(chip);
    }

    const motifsEl = document.getElementById("detail-motifs");
    motifsEl.innerHTML = "";
    for (const m of d.motifs) {
      const li = document.createElement("li");
      li.textContent = m;
      motifsEl.appendChild(li);
    }

    songBar.classList.toggle("hidden", d.id !== 5);
    replayBtn.classList.toggle("hidden", !(d.id === 7 || d.id === 9 || d.id === 24 || d.id === 26 || d.engine === "video"));
    pauseBtn.classList.remove("hidden");
    stageMotionNote.textContent = d.engine === "video"
      ? "24 fps cropped HD video preview · pauses when hidden"
      : "30 fps live preview · pauses when tab is hidden";

    renderFilters();
    renderTabs();
    requestAnimationFrame(renderStageOnce);
  }

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = "";
    for (const g of GROUPS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = g.id === activeGroup ? "pill active" : "pill";
      btn.textContent = g.label;
      btn.addEventListener("click", () => {
        activeGroup = g.id;
        const list = visibleDesigns();
        if (!isGrid && !list.some((x) => x.id === activeId) && list.length) {
          selectDesign(list[0].id);
          return;
        }
        renderFilters();
        renderTabs();
        if (isGrid) renderGridOverview();
      });
      filterBar.appendChild(btn);
    }
  }

  function renderTabs() {
    tabStrip.innerHTML = "";
    let activeBtn = null;
    for (const d of visibleDesigns()) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = !isGrid && d.id === activeId;
      btn.className = isActive ? "tab active" : "tab";
      btn.textContent = d.short;
      btn.title = d.title;
      btn.addEventListener("click", () => selectDesign(d.id));
      tabStrip.appendChild(btn);
      if (isActive) activeBtn = btn;
    }
    if (activeBtn) {
      activeBtn.scrollIntoView({ block: "nearest" });
    }
  }

  function renderSongBar() {
    songBar.innerHTML = "";
    S.ASCII_SONGS.forEach((s, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = idx === activeSongIdx ? "pill active" : "pill";
      btn.textContent = s.name;
      btn.addEventListener("click", () => {
        activeSongIdx = idx;
        renderSongBar();
        renderStageOnce();
      });
      songBar.appendChild(btn);
    });
  }

  function renderGridOverview() {
    gridView.innerHTML = "";
    for (const d of visibleDesigns()) {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "grid-card";

      const header = document.createElement("div");
      header.className = "grid-card-head";
      header.innerHTML = `<span class="card-head-left"><span class="badge-num">#${d.id}</span><span class="title-truncate">${d.short.replace(/^#\d+\s*/, "")}</span></span><span class="mono-muted" style="max-width:110px;overflow:hidden;text-overflow:ellipsis;">${d.creator}</span>`;

      let mediaEl;
      if (d.engine === "video") {
        mediaEl = document.createElement("img");
        mediaEl.src = d.poster;
        mediaEl.alt = `#${d.id} ${d.title}`;
        mediaEl.className = "grid-card-media";
      } else if (d.engine === "liebespaar") {
        mediaEl = document.createElement("canvas");
        mediaEl.width = 720; mediaEl.height = 744;
        mediaEl.className = "grid-card-media";
        mediaEl.style.background = "#120c04";
        const tmp = S.createLiebespaarRenderer(mediaEl);
        tmp.render(20.0);
      } else if (d.engine === "triptych") {
        mediaEl = document.createElement("canvas");
        mediaEl.width = 744; mediaEl.height = 1024;
        mediaEl.className = "grid-card-media";
        mediaEl.style.background = "#100d0a";
        const tmp = S.createTriptychRenderer(mediaEl);
        tmp.render(16.0);
      } else {
        mediaEl = document.createElement("canvas");
        const tw = d.aspect === "portrait" ? 320 : d.aspect === "square" ? 420 : d.aspect === "sunset" ? 340 : 400;
        const th = d.aspect === "portrait" ? 420 : d.aspect === "square" ? 420 : d.aspect === "sunset" ? 400 : d.aspect === "4/3" || d.aspect === "kiss" ? 300 : 250;
        mediaEl.width = tw; mediaEl.height = th;
        mediaEl.className = (d.aspect === "square" || d.aspect === "sunset") ? "grid-card-media" : "grid-card-media grid-card-media-cover";
        const tCtx = mediaEl.getContext("2d");
        const snapTime = d.id === 9 ? 11.2 : 3.2;
        if (webglEngine.isReady() && (d.engine === "webgl" || d.engine === "webgl-hud")) {
          webglEngine.render(d.id, tw, th, snapTime, activeSongIdx);
          tCtx.drawImage(glCanvas, 0, 0, tw, th);
        }
        const prevW = hudCanvas.width, prevH = hudCanvas.height;
        hudCanvas.width = tw; hudCanvas.height = th;
        drawOverlayHUD(d.id, tw, th, snapTime);
        tCtx.drawImage(hudCanvas, 0, 0, tw, th);
        hudCanvas.width = prevW; hudCanvas.height = prevH;
      }

      const foot = document.createElement("div");
      foot.className = "grid-card-foot";
      foot.textContent = d.title;

      card.append(header, mediaEl, foot);
      card.addEventListener("click", () => selectDesign(d.id));
      gridView.appendChild(card);
    }
    if (!isGrid) renderStageOnce();
  }

  function stepDesign(delta) {
    const list = visibleDesigns();
    if (!list.length) return;
    const idx = list.findIndex((x) => x.id === activeId);
    selectDesign(list[(idx + delta + list.length) % list.length].id);
  }

  function loop(ts) {
    requestAnimationFrame(loop);
    if (document.hidden || isPaused || isGrid) return;
    if (lastDraw && ts - lastDraw < 1000 / 30) return;
    lastDraw = ts;
    phase += 1 / 30;
    renderStageOnce();
  }

  toggleGridBtn.addEventListener("click", () => {
    isGrid = !isGrid;
    stageView.classList.toggle("hidden", isGrid);
    gridView.classList.toggle("hidden", !isGrid);
    toggleGridBtn.textContent = isGrid ? "Back to Live Preview" : "Grid Overview (All 45)";
    if (isGrid) {
      if (!mediaVideo.paused) mediaVideo.pause();
      renderGridOverview();
    } else {
      const cur = DESIGNS.find((x) => x.id === activeId);
      if (cur && cur.engine === "video" && !isPaused) mediaVideo.play().catch(() => {});
    }
    renderTabs();
  });

  prevBtn.addEventListener("click", () => stepDesign(-1));
  nextBtn.addEventListener("click", () => stepDesign(1));
  replayBtn.addEventListener("click", () => {
    phase = 0; isPaused = false; pauseBtn.textContent = "Pause Preview";
    const cur = DESIGNS.find((x) => x.id === activeId);
    if (cur && cur.engine === "video") {
      mediaVideo.currentTime = 0; mediaVideo.play().catch(() => {}); return;
    }
    renderStageOnce();
  });
  pauseBtn.addEventListener("click", () => {
    isPaused = !isPaused;
    pauseBtn.textContent = isPaused ? "Resume Preview" : "Pause Preview";
    const cur = DESIGNS.find((x) => x.id === activeId);
    if (cur && cur.engine === "video") {
      if (isPaused) mediaVideo.pause(); else mediaVideo.play().catch(() => {});
    }
  });
  document.addEventListener("visibilitychange", () => {
    const cur = DESIGNS.find((x) => x.id === activeId);
    if (!cur || cur.engine !== "video") return;
    if (document.hidden) mediaVideo.pause();
    else if (!isGrid && !isPaused) mediaVideo.play().catch(() => {});
  });
  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "ArrowLeft") stepDesign(-1);
    else if (e.key === "ArrowRight") stepDesign(1);
  });
  window.addEventListener("resize", () => { if (!isGrid) renderStageOnce(); });

  const hashId = Number.parseInt(window.location.hash.replace(/^#/, ""), 10);
  const initialId = DESIGNS.some((d) => d.id === hashId) ? hashId : 0;
  renderSongBar();
  renderFilters();
  selectDesign(initialId);
  requestAnimationFrame(loop);
})();
