import type { Game } from "@/lib/estimation/types";

/**
 * Curated popular titles for the FPS calculator. Baselines are normalized fictionally for the model,
 * not copied from a specific benchmark lab or driver version.
 */

export const games: Game[] = [
  {
    id: "counter-strike-2",
    slug: "counter-strike-2",
    name: "Counter-Strike 2",
    genre: "Competitive FPS",
    engine: "Source 2",
    description:
      "Tactical competitive FPS on Source 2. Frame pacing and high refresh matter; GPU load is moderate compared with story-heavy titles.",
    baseAverageFps: 200,
    baselineAssumptions:
      "Normalized anchor assumes 1080p, a sensible mix of medium–high details, no aggressive upscaler dependency, and typical 5v5 maps—not a worst-case smoke stack or benchmark scene.",
    presetScalingNotes:
      "Competitive trims effects and post-processing for clarity; Balanced is a common daily driver; Quality adds eye candy that costs FPS but rarely changes competitive readability.",
    bestSettings: {
      competitive: [
        "Lower shadows and shader / effect detail one or two steps—readability over eye candy.",
        "Reduce or disable MSAA; prefer lower post-processing so smokes and duels stay clear.",
        "Cap FPS just above your monitor Hz; enable Reflex / low-latency options if your GPU supports them.",
      ],
      balanced: [
        "1080p mix of medium–high: textures high if VRAM allows, shadows medium, effects medium.",
        "Keep a stable frame cap for consistent aim; tune anti-aliasing to taste without maxing MSAA.",
        "Warm up shader cache after patches—first launch can stutter until caches rebuild.",
      ],
      quality: [
        "Higher shaders, shadows, and effects for casual or offline—expect lower averages than ranked presets.",
        "Fine for non-competitive modes; switch back for serious play if FPS or clarity drops.",
      ],
    },
    optimizationNotes:
      "Cap or lower MSAA, tune shadow quality, and keep driver shader cache warm. CPU thread scheduling and system latency matter as much as raw GPU for consistency.",
    fpsOptimizationTips: [
      "Update GPU drivers; after big patches, do one clean launch before judging FPS.",
      "Close Discord / browser overlays and capture tools when testing frametimes.",
      "Use a sensible power plan on laptop; plug in for consistent CPU/GPU clocks.",
      "Disable unnecessary USB polling or RGB software if you see micro-stutter spikes.",
    ],
    fpsIssuesAndFixes: [
      "FPS tanks in heavy smokes or molotovs — lower effect/shader detail one step; close capture and Discord overlay if testing.",
      "Stutters with strong average FPS — update GPU drivers; try exclusive fullscreen vs borderless on your setup.",
      "High refresh feels uneven — cap FPS just above your Hz; check VRR and low-latency options when available.",
    ],
  },
  {
    id: "warzone",
    slug: "warzone",
    name: "Call of Duty: Warzone",
    genre: "Battle royale",
    engine: "IW engine (Call of Duty)",
    description:
      "Large-map battle royale with streaming assets and mid-to-high GPU load. CPU matters for streaming zones and player density.",
    baseAverageFps: 118,
    baselineAssumptions:
      "Anchor reflects 1080p with mixed settings aimed at stable throughput on mid-tier hardware—not lowest competitive potato mode or maxed 4K RT.",
    presetScalingNotes:
      "Competitive favors aggressive LOD and effects cuts; Balanced balances draw distance and clutter; Quality pushes textures and effects that hurt FPS in final circles.",
    bestSettings: {
      competitive: [
        "Aggressive LOD and particle limits; post-processing and motion blur off.",
        "Render resolution at native; avoid supersampling—check field of view and render scale.",
        "Textures one step below max if VRAM is tight; streaming zones punish high VRAM use.",
      ],
      balanced: [
        "Balanced preset as a baseline, then raise textures if you have headroom.",
        "Shadows and effects medium; test final-circle FPS before pushing distance sliders.",
        "Disable unnecessary filmic effects; keep film grain and depth of field off for clarity.",
      ],
      quality: [
        "Higher textures and effects for cinematic play—expect bigger FPS swings in endgame.",
        "Ray tracing or extra effects only if averages stay acceptable on your monitor.",
      ],
    },
    optimizationNotes:
      "Particle effects and post-AA are common FPS levers. VRAM headroom helps texture streaming; close background capture and overlays when chasing frametime stability.",
    fpsOptimizationTips: [
      "Pause downloads and close browsers—streaming maps fight for bandwidth and RAM.",
      "Keep the game on SSD; move page file off overloaded disks if hitching persists.",
      "Cap FPS slightly below your sustainable average to reduce GPU heat and power spikes.",
      "Verify render resolution and upscaler mode after updates—patches sometimes reset fields.",
    ],
    fpsIssuesAndFixes: [
      "Hitching or texture pop-in — free VRAM (drop textures one tier); pause downloads and heavy browser tabs.",
      "FPS dives in final circles — reduce particle lighting and post-processing before raising resolution.",
      "Low FPS on capable hardware — verify render resolution isn’t supersampled; disable redundant overlays.",
    ],
  },
  {
    id: "fortnite",
    slug: "fortnite",
    name: "Fortnite",
    genre: "Battle royale / builder",
    engine: "Unreal Engine 5",
    description:
      "Cross-platform battle royale with scalable visuals and competitive modes where high FPS is a common goal.",
    baseAverageFps: 165,
    baselineAssumptions:
      "Assumes 1080p performance mode–style balance: reduced distance-heavy extras versus epic visuals, without relying on extreme upscaling as the whole plan.",
    presetScalingNotes:
      "Competitive strips shadows and effects for motion clarity; Balanced is the usual ranked baseline; Quality enables richer geometry and lighting at a clear FPS cost.",
    bestSettings: {
      competitive: [
        "View distance near or at medium; shadows low or off; effects low for endgame stability.",
        "Post-processing and motion blur off; 3D resolution at 100% unless you need upscaling.",
        "Performance mode or equivalent on low-end rigs; validate API (DX11 vs DX12) after patches.",
      ],
      balanced: [
        "Medium view distance and shadows; effects medium—typical ranked starting point.",
        "Enable FSR or similar only if native FPS is below your target; quality mode vs performance matters.",
        "Cap FPS a little above refresh for steadier pacing on weaker CPUs.",
      ],
      quality: [
        "Epic-style visuals for creative or casual—high shadows, effects, and draw distance cost FPS.",
        "Use only when averages stay comfortable; drop one tier if late-game FPS collapses.",
      ],
    },
    optimizationNotes:
      "View distance, shadows, and effects are the big three. DX11 vs DX12 and upscalers are system-dependent—validate in your build after big patches.",
    fpsOptimizationTips: [
      "Limit Epic Games Launcher background use; close other Unreal-based titles.",
      "Update chipset and GPU drivers; rebuild shader cache with a full restart after season updates.",
      "Disable Windows Game Mode conflicts only if you measure a regression—otherwise leave defaults.",
      "Prefer wired networking in stacked endgames to avoid CPU spikes from packet loss recovery.",
    ],
    fpsIssuesAndFixes: [
      "Endgame FPS collapse — lower view distance and shadows first; effects second.",
      "Stutter after patches — retest API mode (DX11/DX12) and rebuild shader cache with a clean launch.",
      "GPU barely loaded but FPS capped — check CPU power plan, background Epic/launcher limits, and driver game profile.",
    ],
  },
  {
    id: "valorant",
    slug: "valorant",
    name: "Valorant",
    genre: "Competitive FPS",
    engine: "Unreal Engine 4",
    description:
      "Lightweight tactical shooter that reaches very high FPS on modest GPUs; CPU can still matter for 240 Hz+ targets.",
    baseAverageFps: 220,
    baselineAssumptions:
      "Anchor assumes 1080p with settings tuned for high throughput rather than maxed cosmetics—typical competitive play, not a stress test of every VFX option.",
    presetScalingNotes:
      "Competitive is minimal eye candy; Balanced adds polish without huge cost; Quality is mostly optional flair for casual play.",
    bestSettings: {
      competitive: [
        "All detail options low or off except what you need for visibility; bloom and distractions off.",
        "Native resolution; avoid unnecessary render scaling.",
        "FPS limit slightly above monitor refresh; multithreaded rendering on if stable on your CPU.",
      ],
      balanced: [
        "Low–medium material quality; keep UI clean and overlays minimal.",
        "VSync off for competitive; use G-Sync/FreeSync with a sane cap if you prefer smoothness.",
        "Anti-aliasing MSAA only if you have massive headroom—often unnecessary at high FPS.",
      ],
      quality: [
        "Higher material and UI polish for casual play—little competitive benefit.",
        "Use when FPS is already far above refresh and you want cleaner edges.",
      ],
    },
    optimizationNotes:
      "Cap FPS sensibly vs monitor, reduce clutter in UI overlays, and keep Windows game mode / chipset drivers sane. The game is often GPU-light until you chase extreme refresh.",
    fpsOptimizationTips: [
      "Close RGB and macro software temporarily if you see random frametime spikes.",
      "Prefer exclusive fullscreen if borderless adds latency on your setup.",
      "Keep Windows and chipset drivers current; BIOS power limits can cap boost on laptops.",
      "Disable HPET tweaks unless you know you need them—defaults are usually fine.",
    ],
    fpsIssuesAndFixes: [
      "240+ Hz targets feel unstable — cap FPS slightly above refresh; close overlays; prefer wired input on weak CPUs.",
      "Spikes when tabbing or alt-tabbing — disable unnecessary startup apps; keep chipset/GPU drivers current.",
      "Sudden drops in ability-heavy rounds — lower detail where it doesn’t hurt callouts; verify thermal headroom.",
    ],
  },
  {
    id: "apex-legends",
    slug: "apex-legends",
    name: "Apex Legends",
    genre: "Battle royale",
    engine: "Source (Titanfall lineage)",
    description:
      "Fast hero BR with large rotations and particle-heavy fights. Mid-range GPU load with CPU spikes in chaotic endgames.",
    baseAverageFps: 140,
    baselineAssumptions:
      "Normalized to 1080p mixed settings with reasonable anti-aliasing—not minimum competitive settings or fully maxed effects.",
    presetScalingNotes:
      "Competitive leans on lower effects and model detail for readability; Balanced is the common live-fire baseline; Quality stacks extras that show in ability-heavy fights.",
    bestSettings: {
      competitive: [
        "Model detail and effects biased low; impact marks and volumetric lighting reduced.",
        "TSAA or lighter AA; avoid stacking MSAA with heavy particles.",
        "Adaptive resolution off unless you explicitly need it—test native first.",
      ],
      balanced: [
        "Mixed settings: textures high if VRAM allows, lighting and volumetrics medium.",
        "Sun shadow coverage and spot shadow detail medium—big levers in ability fights.",
        "Cap FPS to reduce CPU overhead if you’re GPU-bound with unstable lows.",
      ],
      quality: [
        "Higher effects and model detail for cinematic play—watch endgame FPS.",
        "Bump one category at a time; particles are usually the first rollback.",
      ],
    },
    optimizationNotes:
      "Texture streaming and VRAM matter at higher textures. Lowering volumetric lighting and impact marks often buys FPS without ruining visibility.",
    fpsOptimizationTips: [
      "Install on SSD; clear Origin/EA app overlays if you don’t use them.",
      "Close browser with many tabs—RAM pressure causes streaming hitches.",
      "After updates, reset adaptive supersampling fields if FPS mysteriously drops.",
      "Use a fixed small cap if lows are worse than averages in chaotic fights.",
    ],
    fpsIssuesAndFixes: [
      "FPS crashes in chaotic endgames — cut volumetrics and impact marks; lower model LOD if needed.",
      "Blurry textures or streaming hitches — stay inside VRAM budget; drop texture quality before resolution.",
      "CPU pegged on older chips — close capture software; cap FPS to reduce overhead; check power limits.",
    ],
  },
  {
    id: "pubg",
    slug: "pubg",
    name: "PUBG: BATTLEGROUNDS",
    genre: "Battle royale",
    engine: "Unreal Engine 5 (migrated)",
    description:
      "Large realistic maps with long sightlines and heavy CPU simulation compared with arcade BRs. FPS swings by map and phase of match.",
    baseAverageFps: 112,
    baselineAssumptions:
      "Anchor assumes 1080p with a practical mix of settings—neither all-very-low nor ultra; not a single replay or training mode snapshot.",
    presetScalingNotes:
      "Competitive shaves foliage and post-processing for spotting; Balanced is a common live baseline; Quality pushes materials and effects that hurt open-field FPS.",
    bestSettings: {
      competitive: [
        "Lower foliage, view distance, and post-processing for spotting enemies at range.",
        "Effects and shadows conservative; anti-aliasing balanced vs blur.",
        "Render scale at 100; avoid DSR-style supersampling.",
      ],
      balanced: [
        "Mix of medium settings; textures based on 6–8 GB VRAM comfort zone.",
        "Sharpen slightly if lowering post-AA; test open fields and cities separately.",
        "Disable unnecessary replay or death cam features if you see hitching.",
      ],
      quality: [
        "Higher view distance and effects for screenshots or slow play—CPU and GPU both rise.",
        "Step down one notch if hot drops or final zones stutter.",
      ],
    },
    optimizationNotes:
      "View distance and foliage interact strongly with CPU. Close memory-heavy background tasks; after big patches, clear shader cache if you see hitching.",
    fpsOptimizationTips: [
      "Close Chrome and launchers; 16 GB RAM fills fast with PUBG plus browsers.",
      "Use fullscreen; borderless can add variance on some multi-monitor setups.",
      "Cap background FPS on other monitors’ apps to free GPU time.",
      "Verify Windows Game Bar capture is off if you don’t record gameplay.",
    ],
    fpsIssuesAndFixes: [
      "Low FPS in open fields — reduce foliage/view distance before textures; check CPU isn’t thermally throttling.",
      "Random hitches — clear shader cache after updates; ensure RAM isn’t maxed by browsers or launchers.",
      "Stutter when landing hot — drop post-processing and effects first; cap FPS for steadier frametimes.",
    ],
  },
  {
    id: "cyberpunk-2077",
    slug: "cyberpunk-2077",
    name: "Cyberpunk 2077",
    genre: "RPG / open world",
    engine: "REDengine 4",
    description:
      "Dense open-world RPG with heavy GPU paths including path tracing modes on supported hardware.",
    baseAverageFps: 78,
    baselineAssumptions:
      "Assumes 1080p with raster-heavy but sane settings—no full path-tracing stack as the default expectation for the anchor.",
    presetScalingNotes:
      "Competitive favors RT off, lighter effects, and upscaling to claw back FPS for action combat; Balanced matches hybrid or RT-off play with sensible crowd and lighting load; Quality stacks path tracing and high effects where your GPU allows—expect large FPS gaps versus RT off.",
    bestSettings: {
      competitive: [
        "Ray tracing off or minimal; FSR / DLSS / XeSS on quality or balanced for headroom.",
        "Crowd density and local shadow quality trimmed; motion blur and film grain off.",
        "SSR and volumetric fog stepped down before touching resolution.",
      ],
      balanced: [
        "Hybrid RT off or light RT with upscaler; textures high if VRAM fits.",
        "Cascade shadow resolution medium; distant shadows cost a lot in the city.",
        "Test driving and crowded markets—tune fog and lighting before resolution.",
      ],
      quality: [
        "Path tracing or psycho RT only on top-tier GPUs; expect large FPS cost.",
        "Pair with aggressive upscaling; lower cascade distances if VRAM warns.",
      ],
    },
    optimizationNotes:
      "FSR/XeSS/ DLSS choices dominate headroom. Crowded scenes and driving stress CPU and streaming; cap background FPS eaters when tuning.",
    fpsOptimizationTips: [
      "Update GPU drivers tuned for big patches; clear shader cache if stutter appears after updates.",
      "Close Chrome and video apps—VRAM and bandwidth matter in Night City.",
      "Cap menu and background FPS in GPU control panel if available.",
      "Use SSD; slow drives add pop-in that feels like stutter.",
    ],
    fpsIssuesAndFixes: [
      "Low FPS with RT on — use quality upscaler or step RT down; RT off is the biggest FPS boost lever.",
      "City driving stutter — crowd density and reflections cost a lot; test without ray-traced extras.",
      "VRAM errors or crashes — lower texture quality; close GPU-memory-heavy apps running beside the game.",
    ],
  },
  {
    id: "elden-ring",
    slug: "elden-ring",
    name: "Elden Ring",
    genre: "Action RPG",
    engine: "Proprietary (FromSoftware)",
    description:
      "Open-field Souls-like with engine-level frame pacing history; GPU load is moderate unless maxed at high resolutions.",
    baseAverageFps: 72,
    baselineAssumptions:
      "Anchor uses 1080p with a stable mix of settings—not minimum internal resolution tricks or maxed grass and effects everywhere.",
    presetScalingNotes:
      "Competitive framing is about smoothness over eye candy; Balanced matches many single-player runs; Quality adds shader-heavy effects that tax weaker GPUs.",
    bestSettings: {
      competitive: [
        "Grass, shadows, and shader quality lowered for steadier frametimes in the open world.",
        "Effects medium or low; motion blur off.",
        "Resolution native; avoid DRS unless needed.",
      ],
      balanced: [
        "Medium–high mix: prioritize stable 60 if you target that cap; lighting medium.",
        "Texture quality high on adequate VRAM; water and reflections medium.",
        "Test legacy dungeons vs open field—tune for your worst zone.",
      ],
      quality: [
        "Max shaders and grass where GPU allows—expect dips in Limgrave-style areas.",
        "If pacing feels uneven, step grass or shadows down before resolution.",
      ],
    },
    optimizationNotes:
      "Grass quality, shadows, and shader effects are common levers. Some stutter ties to shader compilation and open areas—expect variance by zone.",
    fpsOptimizationTips: [
      "First visit to an area may stutter while shaders compile—normal, not always a settings issue.",
      "Disable Steam overlay temporarily if you see rare hitches on some systems.",
      "Keep GPU drivers current; use fullscreen for consistent pacing on some setups.",
      "Close video capture and streaming tools when testing raw performance.",
    ],
    fpsIssuesAndFixes: [
      "Stutter entering new zones — shader compilation; first passes are normal—lower grass/shadows if it persists.",
      "FPS dips in open world — reduce grass, shadows, and shader quality before touching resolution.",
      "Inconsistent frame pacing — cap FPS; avoid mixing unlimited FPS with heavy background load.",
    ],
  },
  {
    id: "gta-v",
    slug: "gta-v",
    name: "Grand Theft Auto V",
    genre: "Action / open world",
    engine: "RAGE",
    description:
      "Long-lived open world that scales across hardware; still GPU-bound at high settings and CPU-bound in crowded Online sessions.",
    baseAverageFps: 105,
    baselineAssumptions:
      "Normalized for 1080p with high-ish but not insane settings—single-player style load rather than worst-case Online chaos or maxed MSAA.",
    presetScalingNotes:
      "Competitive trims distance and population density proxies where available; Balanced is typical story mode; Quality stacks MSAA, advanced lighting, and distance that tank FPS.",
    bestSettings: {
      competitive: [
        "Extended distance scaling and population variety reduced; MSAA off or low.",
        "Shadows and shader quality medium; grass and post FX trimmed.",
        "Turn off long shadows and high-detail streaming extras if FPS is unstable.",
      ],
      balanced: [
        "Story-mode friendly: high textures if VRAM allows, MSAA 2x or FXAA.",
        "Population and distance scaling medium—Online may still run lower.",
        "VSync off or adaptive if you need tear control with headroom.",
      ],
      quality: [
        "MSAA 4x+ and max distance only on strong GPUs—huge FPS sinks.",
        "Advanced graphics toggles on incrementally; population density last.",
      ],
    },
    optimizationNotes:
      "Extended distance scaling, population variety, and MSAA are classic FPS sinks. Online modes add CPU load—expect lower floors than story benchmarks.",
    fpsOptimizationTips: [
      "Online will be CPU-heavier—compare to story mode before chasing GPU upgrades.",
      "Move the game to SSD; streaming from HDD adds hitches in fast driving.",
      "Cap FPS to reduce heat and power spikes in long sessions.",
      "Disable unnecessary Rockstar Launcher overlays if not used.",
    ],
    fpsIssuesAndFixes: [
      "Online FPS much lower than story — normal CPU load; reduce population/distance scaling if options exist.",
      "MSAA crushes FPS — use lighter AA; extended distance and shadows are the next cuts.",
      "Hitches when driving fast — lower extended distance and texture quality; check disk/VRAM headroom.",
    ],
  },
  {
    id: "crimson-desert",
    slug: "crimson-desert",
    name: "Crimson Desert",
    genre: "Action / open world",
    engine: "Pearl Abyss (proprietary)",
    description:
      "Open-world action title expected to stress modern GPUs with dense environments and large-scale combat (pre/post release, settings will evolve).",
    baseAverageFps: 74,
    baselineAssumptions:
      "Placeholder-style anchor for a demanding open world at 1080p Balanced-style settings—will need revisiting after public PC requirements and patches stabilize.",
    presetScalingNotes:
      "Competitive favors aggressive LOD and effects limits; Balanced targets a cinematic-but-playable mix; Quality pushes world detail and effects typical of flagship RPGs.",
    bestSettings: {
      competitive: [
        "Aggressive LOD, shadows, and effects; motion blur and depth of field off.",
        "Upscaling on if native FPS is below target; keep render scale at 100 unless needed.",
        "Crowd and world density lowered if the game exposes those toggles.",
      ],
      balanced: [
        "Medium–high mix at 1080p; textures aligned with VRAM.",
        "Test large battles and towns—reduce particles before resolution.",
        "Cap FPS for smoother lows if frame generation adds variance.",
      ],
      quality: [
        "Max world detail for exploration—expect large FPS swings in combat.",
        "Enable RT or extra effects only after averages clear your comfort zone.",
      ],
    },
    optimizationNotes:
      "Treat numbers as directional until verified on retail builds: update after launch drivers, watch VRAM limits at high textures, and cap frame generation extras if frametime variance appears.",
    fpsOptimizationTips: [
      "Day-one: update GPU drivers and verify DLSS/FSR labels match your hardware.",
      "Close browsers and RGB suites; open worlds are sensitive to RAM and background GPU use.",
      "Start from Balanced preset, then raise one group at a time while monitoring lows.",
      "Use fullscreen and disable extra monitor HDR if you see odd pacing.",
    ],
    fpsIssuesAndFixes: [
      "Low FPS at launch — prioritize GPU drivers and thermal headroom; drop effects/LOD before resolution.",
      "Stutter in large battles — cap FPS; reduce crowd/world detail if the game exposes those toggles.",
      "VRAM warnings — lower texture tier; close other GPU apps; avoid max settings until you’ve tested stability.",
    ],
  },
];
