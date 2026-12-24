<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:050816,45:312e81,100:06b6d4&height=210&section=header&text=AURA-PRO&fontSize=65&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Advanced%20Audio%20Player%20%2B%20Creative%20Audio%20Studio&descSize=16&descAlignY=62" alt="AURA-PRO animated header" width="100%" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=17&duration=2600&pause=700&color=38BDF8&center=true&vCenter=true&width=760&lines=Beyond+Music+Playback.;Advanced+DSP+%7C+WebAssembly+%7C+Electron.;Function+Sound+Lab+%7C+AURA+REMIX+%7C+Pro+Metering.;Every+sound.+A+new+world." alt="AURA-PRO animated feature lines" />
</p>

<h1 align="center">AURA-PRO 8.5.0</h1>
<h3 align="center">Advanced Audio Player &amp; Creative Audio Studio</h3>

<p align="center">
  <a href="https://github.com/xparsa070-code/AURA-PRO/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/xparsa070-code/AURA-PRO?style=for-the-badge&logo=github&color=yellow" /></a>
  <a href="https://github.com/xparsa070-code/AURA-PRO/forks"><img alt="GitHub forks" src="https://img.shields.io/github/forks/xparsa070-code/AURA-PRO?style=for-the-badge&logo=github" /></a>
  <a href="https://github.com/xparsa070-code/AURA-PRO/watchers"><img alt="GitHub watchers" src="https://img.shields.io/github/watchers/xparsa070-code/AURA-PRO?style=for-the-badge&logo=github" /></a>
  <a href="https://github.com/xparsa070-code"><img alt="Developer followers" src="https://img.shields.io/github/followers/xparsa070-code?style=for-the-badge&logo=github&label=Developer%20Followers" /></a>
</p>

<p align="center">
  <img alt="Version 8.5.0" src="https://img.shields.io/badge/Version-8.5.0-7c3aed?style=for-the-badge" />
  <img alt="270 tests passed" src="https://img.shields.io/badge/Tests-270%20Passed-brightgreen?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img alt="Electron 45.8.2" src="https://img.shields.io/badge/Electron-45.8.2-47848f?style=for-the-badge&logo=electron&logoColor=white" />
  <img alt="WebAssembly enabled" src="https://img.shields.io/badge/WebAssembly-Enabled-654ff0?style=for-the-badge&logo=webassembly&logoColor=white" />
  <img alt="Windows portable desktop build" src="https://img.shields.io/badge/Desktop-Windows%20Portable-2563eb?style=for-the-badge&logo=windows&logoColor=white" />
</p>

<p align="center">
  <strong><a href="#english">English</a> · <a href="#فارسی-">فارسی</a></strong><br />
  <a href="https://xparsa070-code.github.io/AURA-PRO/">🌐 Open the Web / PWA Preview</a> ·
  <a href="https://github.com/xparsa070-code/AURA-PRO">⭐ Star the Repository</a> ·
  <a href="https://github.com/xparsa070-code/AURA-PRO/issues">🐛 Report a Bug</a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/assets/aura-wave.svg" alt="Animated AURA waveform" width="100%" />
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/home.svg" alt="AURA-PRO 8.5.0 Home screen in English mode" width="100%" />
</p>

<p align="center"><sub>Real AURA-PRO 8.5.0 interface captured in English mode. Some specialist panels still contain Persian labels while localization continues.</sub></p>

---

# English

## 🚀 About AURA-PRO

**AURA-PRO** is an advanced audio player and creative processing environment designed to go far beyond ordinary music playback.

It brings together a dedicated native audio engine, Web Audio processing, advanced DSP, WebAssembly acceleration, professional metering and analysis, microphone processing, AURA REMIX, mathematical sound synthesis, mixing and mastering tools, deep interface customization, and immersive visual experiences.

The project focuses on four things:

- **Audio quality** — careful gain staging, headroom management, oversampling, anti-aliasing and true-peak protection.
- **Processing precision** — deterministic DSP paths, JavaScript/WebAssembly parity checks and extensive automated tests.
- **Creative flexibility** — remix construction, function-based synthesis, advanced effects and export tools in one workspace.
- **A personal interface** — themes, global CSS, motion controls, command search and multiple visual environments.

> **AURA-PRO — Beyond the Ordinary Audio Experience.**

## 🆕 What is new in 8.5.0?

Version **8.5.0** is the **DEX Stability &amp; Repair Release**. It builds on the Skin Engine introduced in 8.0.0 and focuses on safer customization, diagnostics, packaging and everyday reliability.

- Added the bounded **DEX diagnostics and reviewed-repair console** under **Settings → System**.
- DEX scans only a source directory explicitly selected by the user and checks build files, inline-module synchronization, Electron hardening, IPC origin validation and unsafe dynamic-execution patterns.
- The only automatic DEX repairs are the reviewed **CSP Blob URL** and **build-configuration** patches. Each repair requires confirmation and creates a backup first.
- Moved safe appearance recovery into **Settings → Appearance**, replacing the former floating recovery overlay.
- Fixed local audio Blob URL permissions in the renderer Content Security Policy.
- Hardened the Windows Portable build configuration for the reported, tested `electron-builder 25.1.8` line.
- Improved **AURA.AI** with streamed responses, request timeouts, sanitized in-app context and opt-in local proactive error hints.
- Kept Electron sandboxing, context isolation, web security and narrow IPC surfaces enabled.
- Expanded automated verification to **270 passing tests**.

<details>
<summary><strong>Recent release highlights</strong></summary>

### 8.0.0 — Enhanced Skin Engine

- Four built-in themes with a unified 15-token color palette.
- Global CSS Studio with live preview, apply/cancel, import/export, five-step persistent undo and safe recovery.
- CSS validation for size, syntax, external resources and unsafe constructs.
- Persistent light/dark theme-mode selection and safer theme-draft editing.
- Regression tests for validation, persistence, undo, preview rollback, reset and recovery.

### 7.9.0 — Command and Motion

- Searchable **AURA Command** palette with `Ctrl+K` / `⌘+K`, keyboard navigation and focus restoration.
- Responsive motion system for views, dialogs, cards, controls and command surfaces.
- Scoped static PWA caching for the browser/GitHub Pages build.
- Stronger Electron navigation, IPC and audio-payload boundaries.

### 7.8.0–7.5.0 — Creative Tools and DSP Quality

- Function Sound Lab gained multi-line mathematical programs, user functions and piecewise expressions.
- Studio visual refresh and improved DSP quality.
- ADAA saturation, smoothed EQ/headroom handling and selected 4× oversampling paths.

</details>

## 📸 Screenshots

All screenshots below are genuine captures of the running **8.5.0** interface in English mode. They are not mockups.

| Home &amp; Studio Hero | Equalizer |
|---|---|
| ![AURA-PRO Home](https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/home.svg) | ![AURA-PRO Equalizer](https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/equalizer.svg) |
| **Advanced FX** | **AURA REMIX** |
| ![AURA-PRO Advanced FX](https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/advanced-fx.svg) | ![AURA REMIX](https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/remix.svg) |
| **Function Sound Lab** | **Pro Metering** |
| ![Function Sound Lab](https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/function-sound-lab.svg) | ![Pro Metering](https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/pro-metering.svg) |
| **Skin Engine** | **AURA Command** |
| ![Skin Engine](https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/skin-engine.svg) | ![AURA Command palette](https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/screenshots/command-palette.svg) |

<p align="center">
  <img src="https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/assets/aura-orbit.svg" alt="Animated AURA orbit" width="100%" />
</p>

## ✨ Main Features

### 🎚️ 1. Advanced Equalizer &amp; DSP

- 12-band, 32-band and 64-band equalizer modes.
- 40 distributed DSP macros and precise frequency shaping.
- Bass, vocal presence, treble and air controls.
- EQ curve management with enable/disable and restore controls.
- Automatic EQ headroom compensation across the supported processing paths.
- Tone controls, macro modes and A/B comparison.
- WAV export using the current processing settings.

### 🔊 2. Advanced Audio Effects

AURA-PRO contains **20 registered advanced effect definitions**, including combinations of:

- 8D-style spatial movement.
- PureCore noise reduction.
- Reverb and delay.
- Distortion and tape saturation.
- Soft clipping and Sound+ Clarity Exciter.
- Compressor, stereo widening, chorus, flanger, phaser and tremolo.
- Wet/Dry control and smooth parameter transitions.
- Anti-aliasing improvements using ADAA.
- 4× oversampling for selected Web Audio waveshapers.
- Routing through Web Audio, offline rendering and the native playback path where supported.

### ⚡ 3. Native Audio Engine

The desktop build includes a dedicated native processing path:

- FFmpeg-based decoding through `ffmpeg-static`.
- Real-time PCM processing.
- Native and Web Audio playback paths.
- Advanced filter processing with smooth coefficient transitions.
- Output protection against invalid floating-point samples.
- EQ and tone headroom management.
- Bounded audio queues and payload validation.
- A separate hidden audio-output renderer with a restricted preload bridge.

The native and Web Audio paths are designed to feel consistent, but they are not identical in every visualization or processing detail. The interface and source comments identify approximations where they exist.

### 🧠 4. WebAssembly Acceleration

- C-based audio kernels compiled to WebAssembly.
- FFT and IFFT operations.
- Sinc/Kaiser resampling.
- WSOLA time stretching.
- Block-based EQ processing.
- Remix, metering and visual-particle acceleration.
- JavaScript reference and fallback paths.
- Parity tests comparing WebAssembly output with the JavaScript implementations.

### 🔥 5. AURA REMIX

AURA REMIX turns separate musical pieces into a complete remix workflow:

- Upload multiple song pieces, an optional separate beat and an optional background song.
- Automatic BPM detection for each file.
- WSOLA beat stretching to the target tempo.
- Automatic alignment-point detection.
- Clean crossfades and zero-crossing-aware stitching.
- Real sidechain pumping under beat hits.
- Noise and bass-rumble cleanup.
- Eight ready presets: Rap/Trap, Dark, 8D + Reverb, Slowed + Reverb, Nightcore, Cinematic, Vaporwave and Lo-fi.
- Dedicated speed and tuning controls independent from the main player.
- Connection to EQ, tone controls, Studio/Punch/Night modes, distortion, delay and live vocal removal.
- A quick 15-second preview before the final build.
- Full offline rendering with downloadable WAV export.

### ƒ 6. Function Sound Lab

Function Sound Lab converts mathematics into sound without using dynamic JavaScript execution:

- A bounded mathematical parser with implicit multiplication and named functions.
- Multi-line, Desmos-style programs with variables and user-defined functions.
- Piecewise expressions, fractional-part notation and beat-step sequences.
- Graphing, spectrum analysis and time-domain visualization.
- Multi-layer synthesis with modulation controls.
- More than 100 distinct, parseable mathematical identities in the preset catalog.
- Project import/export and safe handling of undefined results as silence.

### 🎤 7. AURA Mic Studio

- Microphone input processing and recording interface.
- Mirrored controls connected to the microphone chain.
- 25 microphone presets and quick values.
- Noise gate, high-pass and low-pass filters.
- Compressor, input gain, monitoring and polarity controls.
- Clip protection and separate recorder/monitor routing.
- Export of microphone recordings.

Real microphone behavior still depends on the operating system, browser/Electron permissions and the connected audio device.

### 📊 8. Professional Metering &amp; Audio Analysis

AURA-PRO includes live metering and 25 local analysis metrics, including:

- Momentary, short-term and integrated LUFS.
- Sample Peak and estimated True Peak.
- RMS, Crest Factor and Peak-to-Loudness Ratio.
- Clipping analysis and DC Offset.
- Stereo Correlation and Stereo Width.
- Frequency-energy analysis and Spectral Centroid/Rolloff.
- Zero Crossing Rate, Silence Ratio and Channel Balance.
- BPM and musical-key detection.
- Mono Compatibility, approximate Dynamic Range and Transient Density.
- Exportable analysis reports.

The live meter uses K-weighting, bounded analysis windows and a finite-impulse-response true-peak estimator. It is a creative and diagnostic tool, not a certified broadcast measurement instrument.

### 🎛️ 9. Mixing &amp; Mastering

The mastering section includes 25 distributed presets and tools for profiles such as:

- Streaming, Podcast and Speech.
- Rap, Hip-Hop and Trap.
- Pop, Rock, Classical and Jazz.
- Electronic, EDM and Lo-fi.
- Acoustic and vocal-focused processing.
- Bass-safe playback, stereo width and mono compatibility.
- Transient punch, dynamic preservation and safe headroom.
- Integrated loudness normalization with true-peak protection.

### 🎨 10. Skin Engine &amp; Global CSS Studio

Version 8.5 retains two customization layers:

1. **Theme Editor** — built-in palettes, live color/font/radius/motion preview, JSON skin import/export, apply, cancel and reset.
2. **Global CSS Studio** — application-wide CSS editing with live preview, import/export, persistent apply, five-step undo and reset.

Custom CSS is appended as an appearance layer instead of replacing the structural stylesheet. Imports are limited to 192 KiB and reject `@import`, `url()`, JavaScript-like constructs and unbalanced syntax. JSON skins are validated against an explicit property and color allow-list.

CSS can still hide or visually disrupt components, so preview first and keep **Settings → Appearance** recovery available.

### ⌨️ 11. AURA Command &amp; Settings Hub

- Press `Ctrl+K` or `⌘+K` to search commands and application sections.
- Navigate results with the keyboard and restore focus after closing.
- Use the Settings Hub to manage appearance, playback, audio, library, tools and system options.
- The 8.5.0 Settings Hub defines **203 unique settings** across ten groups.
- Settings are type-checked, clamped, allow-listed and persisted locally with a versioned payload.

### 🌌 12. Immersive Visual Experience

- AURA SPACE interface mode.
- 3D black-hole environments and interactive visual scenes.
- Audio-reactive visualizations and WebGL rendering.
- WebAssembly-accelerated particle calculations with JavaScript fallback.
- GPU shader rendering, motion controls and reduced-motion support.
- Boot animation modes: full, muted or off.

### 📚 13. Smart Music Library

Twenty distributed library operations include:

- Metadata, genre and release-year editing.
- Ratings, favorites and tag management.
- Duplicate-tag cleanup and track-title cleanup.
- Sorting by title, artist, album and year.
- Duplicate-track and missing-metadata reports.
- Playlist, album, artist, favorites, radio, media, history and statistics views.

### 🛠️ 14. Professional Tools &amp; Export

Supported operations include:

- 16-bit, 24-bit and 32-bit floating-point WAV export.
- CSV and JSON metadata export.
- M3U playlist export and CUE generation.
- Audio-analysis reports and waveform PNG export.
- EQ and mastering preset import/export.
- Settings backup and restore.
- Original track-file access.
- Microphone-recording export.
- SHA-256 checksum generation.
- A/B audio comparison and storage inspection.

### 🌍 15. Translation, Speech &amp; AURA.AI

- Persian ↔ English translation with automatic language detection.
- Formal/natural and technical translation modes.
- Grammar proofreading, subtitle-aware translation and bilingual glossary generation.
- Speech-to-text and text-to-speech where Chromium/Electron services support them.
- AURA.AI assistance with streamed responses, timeouts and a fixed allow-list of in-app actions.
- Optional sanitized app-state context; local proactive hints are opt-in.

Translation and AURA.AI require a valid Gemini API key and internet access. Never commit an API key to this repository.

---

## 📦 200 Distributed Tools

AURA-PRO organizes **200 callable tools, presets, operations and configurations** across eight major sections.

| Category | Count |
|---|---:|
| DSP &amp; Audio Effects | 40 |
| Microphone Processing | 25 |
| Audio Analysis | 25 |
| Translation &amp; Speech | 20 |
| Music Library &amp; Metadata | 20 |
| Mixing &amp; Mastering | 25 |
| UI &amp; Personalization | 20 |
| Professional Tools &amp; Export | 25 |
| **TOTAL** | **200** |

> **Important:** The number 200 represents distributed tools and configurations, not 200 independent DSP engines or AI models.

---

## 🧬 Architecture

```mermaid
flowchart TD
  UI[Renderer: index.html] --> PRE[preload.js: narrow contextBridge API]
  PRE --> MAIN[main.js: trusted Electron main process]
  MAIN --> ENGINE[engine.js: decode and native playback]
  ENGINE --> FFMPEG[ffmpeg-static]
  ENGINE --> SINK[sink.html + sink-preload.js]
  UI --> WEB[Web Audio API]
  WEB --> WORKLET[AudioWorklet / OfflineAudioContext]
  UI --> DSP[Embedded JavaScript DSP modules]
  DSP --> WASM[WebAssembly kernels]
  UI --> SKIN[Skin Engine + global CSS layer]
  UI --> DEX[DEX diagnostics through narrow IPC]
```

### Renderer boundary

The desktop renderer does not load its runtime JavaScript through external `<script src>` tags. Modules that must execute inside the single-document interface are embedded in `index.html`; standalone counterparts are retained in the full source package for inspection and automated tests. Mirrored modules must remain synchronized when edited.

### Web / PWA boundary

This GitHub repository hosts the public Web/PWA build:

- `index.html` — the integrated 8.5.0 renderer.
- `manifest.json` and icons — installable PWA metadata.
- `sw.js` — scoped static-shell caching for GitHub Pages.
- README screenshots and animated artwork are linked from the prepared 8.5.0 asset commit so this file can be uploaded on its own.

The complete Electron desktop source package is separate from this public repository. The Web/PWA build therefore does not provide every native desktop capability, even though it shares the integrated renderer.

## 🧪 Automated Testing

<p align="center">
  <img alt="270 automated tests passed" src="https://img.shields.io/badge/Automated_Tests-270_Passed-success?style=for-the-badge" />
</p>

| Result | Count |
|---|---:|
| Passed | 270 |
| Failed | 0 |
| Skipped | 0 |
| Cancelled | 0 |

The 8.5.0 suite covers, among other areas:

- DSP quality, EQ/FX processing and headroom behavior.
- WebAssembly/JavaScript parity.
- Remix rendering, mastering and WAV encoding.
- Function Sound Lab parsing and synthesis.
- Skin Engine validation, persistence, undo and recovery.
- Settings Hub definitions and persistence.
- DEX scanning and reviewed repairs.
- Electron security boundaries and inline-module synchronization.
- Source validation and release metadata.

Automated tests do not prove zero defects. A real Windows launch, portable packaging, audio-device checks, microphone permissions, visual regression testing and manual listening tests remain separate verification steps.

## 🔐 Security &amp; Privacy

The desktop Electron configuration includes:

- `contextIsolation: true`
- `nodeIntegration: false`
- `sandbox: true`
- `webSecurity: true`
- `allowRunningInsecureContent: false`
- `webviewTag: false`
- Main-frame validation for privileged IPC handlers.
- Restrictions on window creation, navigation and external destinations.
- Bounded audio-payload validation and crossfade clamping.

The renderer still contains inline scripts, styles and event attributes, so its Content Security Policy retains `'unsafe-inline'` for compatibility. This is a known hardening limitation, not a security certification.

Local music, settings and library data remain on the user's device unless a feature explicitly sends data to an external service. Gemini-powered features require the user's own API key and internet access.

## 🖥️ Platform &amp; Availability

| Component | Status |
|---|---|
| Web / PWA preview | Public through GitHub Pages |
| This repository | Public Web/PWA build, README and screenshots |
| Complete Electron source package | Separate from this repository |
| Windows Portable EXE | Built from the complete desktop package; not included in this repository |
| Native WASAPI/FFmpeg path | Desktop build only |

## 🚀 Getting Started

### Use the Web / PWA build

Open the public preview:

**[https://xparsa070-code.github.io/AURA-PRO/](https://xparsa070-code.github.io/AURA-PRO/)**

For local static testing, serve this repository with any static file server. Opening `index.html` directly also works for much of the interface, but PWA installation and service-worker behavior require HTTP or HTTPS.

### Build the desktop application from the complete source package

```bash
npm install
npm start
```

Run the automated tests:

```bash
npm test
```

Build the Windows Portable package on Windows:

```bash
npm run build
```

The desktop package script runs the source check, the complete test suite and then `electron-builder --win portable`.

## 🔗 Official Links

- [GitHub Repository](https://github.com/xparsa070-code/AURA-PRO)
- [Online Web / PWA Preview](https://xparsa070-code.github.io/AURA-PRO/)
- [GitHub Stars](https://github.com/xparsa070-code/AURA-PRO/stargazers)
- [GitHub Issues](https://github.com/xparsa070-code/AURA-PRO/issues)
- [Developer Profile](https://github.com/xparsa070-code)

## ⭐ Support the Project

If AURA-PRO is interesting or useful to you:

- ⭐ Star the GitHub repository.
- 🍴 Fork the public repository.
- 👀 Watch future development.
- 🐛 Report bugs with reproduction steps.
- 💡 Share ideas and feature suggestions.

Every star helps the project become more visible.

---

# فارسی 🇮🇷

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Vazirmatn&weight=700&size=18&duration=2800&pause=700&color=A78BFA&center=true&vCenter=true&width=760&lines=فراتر+از+پخش+موسیقی.;پردازش+حرفه‌ای+صدا+و+ساخت+ریمیکس.;هر+صدا؛+یک+دنیای+تازه." alt="معرفی متحرک اورا پرو" />
</p>

## 🚀 درباره AURA-PRO

**AURA-PRO** یک پخش‌کننده پیشرفته صوتی و محیط خلاقانه پردازش صداست؛ پروژه‌ای که از پخش معمولی موسیقی بسیار فراتر می‌رود.

در این برنامه موتور صوتی Native، پردازش Web Audio، DSP پیشرفته، شتاب‌دهی WebAssembly، مترینگ و تحلیل حرفه‌ای، پردازش میکروفون، ساخت ریمیکس، سنتز صدا با فرمول ریاضی، میکس و مسترینگ، شخصی‌سازی عمیق رابط و محیط‌های بصری تعاملی در یک فضای کاری کنار هم قرار گرفته‌اند.

تمرکز اصلی پروژه روی چهار موضوع است:

- **کیفیت صدا:** کنترل دقیق گین، فضای هدروم، Oversampling، ضد Aliasing و محافظت True Peak.
- **دقت پردازش:** مسیرهای DSP قابل پیش‌بینی، مقایسه خروجی JavaScript و WebAssembly و تست‌های خودکار گسترده.
- **آزادی خلاقیت:** ساخت ریمیکس، تولید صدا از فرمول، افکت‌های پیشرفته و خروجی‌گیری در یک محیط.
- **رابط شخصی:** تم‌ها، CSS سراسری، کنترل حرکت، جست‌وجوی فرمان و محیط‌های بصری مختلف.

> **AURA-PRO — فراتر از تجربه معمول صدا.**

## 🆕 تغییرات نسخه 8.5.0

نسخه **8.5.0** با عنوان **DEX Stability &amp; Repair Release** منتشر شده و روی پایداری، عیب‌یابی، تعمیر کنترل‌شده، بسته‌بندی و قابلیت اطمینان روزانه تمرکز دارد.

- کنسول محدود **DEX** برای عیب‌یابی و تعمیرهای بررسی‌شده در **Settings → System** اضافه شد.
- DEX فقط پوشه سورسی را اسکن می‌کند که خود کاربر صریحاً انتخاب کرده است.
- فایل‌های Build، هماهنگی ماژول‌های داخلی، سخت‌سازی Electron، اعتبارسنجی منشأ IPC و الگوهای ناامن اجرای پویا بررسی می‌شوند.
- تنها تعمیرهای خودکار مجاز، اصلاح **CSP برای Blob URL** و اصلاح **پیکربندی Build** هستند؛ هرکدام نیازمند تأیید کاربر و ساخت نسخه پشتیبان‌اند.
- بازیابی امن ظاهر به **Settings → Appearance** منتقل شد.
- مشکل مجوز Blob URL برای فایل‌های صوتی محلی در CSP رفع شد.
- پیکربندی ساخت Windows Portable برای خط گزارش‌شده و تست‌شده `electron-builder 25.1.8` سخت‌سازی شد.
- دستیار **AURA.AI** پاسخ جریانی، محدودیت زمانی درخواست، زمینه پاک‌سازی‌شده و راهنمایی محلی اختیاری دریافت کرد.
- Sandbox، Context Isolation، Web Security و IPC محدود Electron همچنان فعال‌اند.
- مجموعه تست خودکار به **۲۷۰ تست موفق** رسید.

## 📸 اسکرین‌شات‌ها

تصاویر بخش انگلیسی، اسکرین‌شات واقعی رابط نسخه **8.5.0** در حالت زبان انگلیسی هستند و ماکاپ نیستند. بعضی پنل‌های تخصصی هنوز برچسب فارسی دارند، چون ترجمه کامل همه ماژول‌ها ادامه دارد.

<p align="center">
  <img src="https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/assets/aura-orbit.svg" alt="مدار متحرک اورا" width="100%" />
</p>

## ✨ قابلیت‌های اصلی

### 🎚️ اکولایزر و DSP پیشرفته

- حالت‌های ۱۲، ۳۲ و ۶۴ باندی.
- ۴۰ ماکروی DSP توزیع‌شده و شکل‌دهی دقیق فرکانس.
- کنترل Bass، Vocal Presence، Treble و Air.
- جبران خودکار هدروم اکولایزر.
- کنترل تن، حالت‌های Macro و مقایسه A/B.
- خروجی WAV با تنظیمات فعلی پردازش.

### 🔊 افکت‌های پیشرفته صدا

در AURA-PRO تعداد **۲۰ تعریف افکت پیشرفته** ثبت شده است؛ از جمله صدای فضایی 8D، حذف نویز PureCore، ریورب، دیلی، دیستورشن، Tape Saturation، Soft Clipping، Clarity Exciter، کمپرسور، Stereo Widening، Chorus، Flanger، Phaser و Tremolo.

مسیرهای منتخب از ADAA برای کاهش Aliasing و Oversampling چهاربرابری استفاده می‌کنند و تغییر پارامترها با انتقال نرم انجام می‌شود.

### ⚡ موتور صوتی Native و WebAssembly

- دیکدینگ FFmpeg در نسخه دسکتاپ.
- پردازش بلادرنگ PCM و مسیرهای پخش Native و Web Audio.
- محافظت در برابر نمونه‌های نامعتبر و کنترل هدروم EQ و Tone.
- هسته‌های C کامپایل‌شده به WebAssembly برای FFT/IFFT، Resampling، WSOLA، EQ و شتاب‌دهی بخش‌های Remix و Metering.
- مسیر JavaScript به‌عنوان مرجع و Fallback باقی می‌ماند و با تست‌های Parity مقایسه می‌شود.

### 🔥 AURA REMIX

- بارگذاری چند قطعه موسیقی، بیت جداگانه و آهنگ پس‌زمینه.
- تشخیص خودکار BPM هر فایل.
- کشش بیت با WSOLA تا تمپوی هدف.
- پیدا کردن خودکار نقطه هم‌ترازی و اتصال تمیز با Crossfade.
- Sidechain واقعی، پاک‌سازی نویز و Bass Rumble.
- هشت پریست آماده و حالت دلخواه.
- کنترل مستقل سرعت و کوک.
- اتصال به EQ، Tone، حالت‌های Studio/Punch/Night، دیستورشن، دیلی و حذف زنده وکال.
- پیش‌نمایش سریع ۱۵ ثانیه‌ای و رندر آفلاین کامل با خروجی WAV.

### ƒ Function Sound Lab

این بخش فرمول ریاضی را بدون اجرای پویای JavaScript به صدا تبدیل می‌کند:

- Parser محدود ریاضی با ضرب ضمنی و تابع‌های نام‌دار.
- برنامه‌های چندخطی شبیه Desmos با متغیر و تابع کاربر.
- عبارت‌های Piecewise، جزء کسری و توالی‌های Beat-Step.
- نمودار، تحلیل طیف و نمایش حوزه زمان.
- سنتز چندلایه و کنترل Modulation.
- بیش از ۱۰۰ اتحاد ریاضی متمایز و قابل Parse در کاتالوگ پریست‌ها.
- ورود و خروج پروژه و تبدیل امن نتایج تعریف‌نشده به سکوت.

### 🎤 AURA Mic Studio

- پردازش و ضبط ورودی میکروفون.
- ۲۵ پریست و مقدار سریع میکروفون.
- Noise Gate، فیلترهای High-Pass و Low-Pass.
- کمپرسور، گین ورودی، مانیتورینگ و کنترل قطبیت.
- محافظت Clip و مسیرهای جدا برای ضبط و مانیتور.
- خروجی گرفتن از ضبط میکروفون.

رفتار واقعی میکروفون به سیستم‌عامل، مجوزهای مرورگر یا Electron و دستگاه صوتی متصل وابسته است.

### 📊 مترینگ و تحلیل حرفه‌ای

- LUFS لحظه‌ای، کوتاه‌مدت و یکپارچه.
- Sample Peak و تخمین True Peak.
- RMS، Crest Factor و Peak-to-Loudness Ratio.
- تحلیل Clipping، DC Offset، Correlation و Stereo Width.
- انرژی فرکانسی، Spectral Centroid/Rolloff و Zero Crossing Rate.
- تشخیص BPM و گام موسیقی.
- سازگاری Mono، دامنه دینامیکی تقریبی و تراکم Transient.
- گزارش تحلیلی قابل خروجی.

مترینگ زنده از K-Weighting، پنجره‌های محدود تحلیل و تخمین FIR برای True Peak استفاده می‌کند. این ابزار برای خلاقیت و عیب‌یابی است و جایگزین دستگاه اندازه‌گیری تأییدشده پخش حرفه‌ای نیست.

### 🎛️ میکس و مسترینگ

۲۵ پریست و ابزار توزیع‌شده برای Streaming، Podcast، Speech، Rap، Hip-Hop، Trap، Pop، Rock، Classical، Jazz، Electronic، EDM، Lo-fi، Acoustic و پردازش وکال وجود دارد. کنترل Bass-Safe، Stereo Width، Mono Compatibility، Transient Punch، حفظ دینامیک، هدروم امن و نرمال‌سازی بلندی صدا با محافظت True Peak نیز پشتیبانی می‌شود.

### 🎨 Skin Engine و CSS Studio

- چهار تم داخلی و پالت یکپارچه ۱۵ توکنی.
- ویرایش زنده رنگ، فونت، گردی گوشه و سرعت حرکت.
- ورود و خروج JSON Skin با اعتبارسنجی Allow-List.
- ویرایش CSS سراسری با پیش‌نمایش زنده، Apply/Cancel، Import/Export و Undo پنج‌مرحله‌ای.
- محدودیت ۱۹۲ KiB برای CSS واردشده و رد `@import`، `url()` و ساختارهای شبیه JavaScript.
- بازیابی امن ظاهر از **Settings → Appearance**.

CSS سفارشی به‌عنوان لایه ظاهر اضافه می‌شود و Stylesheet ساختاری اصلی را جایگزین نمی‌کند؛ بااین‌حال می‌تواند اجزای رابط را پنهان یا از نظر بصری مختل کند، پس ابتدا پیش‌نمایش بگیرید.

### ⌨️ AURA Command و Settings Hub

- با `Ctrl+K` یا `⌘+K` فرمان‌ها و بخش‌های برنامه را جست‌وجو کنید.
- پیمایش کامل با صفحه‌کلید و بازگرداندن Focus پس از بستن پالت.
- مدیریت ظاهر، پخش، صدا، کتابخانه، ابزارها و سیستم در Settings Hub.
- **۲۰۳ تنظیم یکتا** در ده گروه، با اعتبارسنجی نوع، محدودسازی مقدار و ذخیره محلی نسخه‌دار.

### 🌌 تجربه بصری و کتابخانه هوشمند

- حالت AURA SPACE و محیط‌های سه‌بعدی سیاه‌چاله.
- ویژوالایزر واکنش‌پذیر به صدا و رندر WebGL.
- شتاب‌دهی ذرات با WebAssembly و Fallback جاوااسکریپت.
- حالت‌های انیمیشن بوت: کامل، بی‌صدا یا خاموش.
- مدیریت متادیتا، ژانر، سال انتشار، امتیاز، علاقه‌مندی و برچسب‌ها.
- گزارش آهنگ‌های تکراری و متادیتای ناقص.
- نماهای Playlist، Album، Artist، Favorites، Radio، Media، History و Statistics.

### 🛠️ ابزار حرفه‌ای، ترجمه و AURA.AI

- خروجی WAV شانزده، بیست‌وچهار و سی‌ودوبیت Float.
- خروجی CSV، JSON، M3U و CUE.
- گزارش تحلیل صدا و تصویر Waveform.
- Import/Export پریست‌های EQ و Mastering.
- پشتیبان‌گیری و بازیابی تنظیمات.
- تولید SHA-256 و مقایسه A/B.
- ترجمه فارسی ↔ انگلیسی با تشخیص خودکار زبان.
- تبدیل گفتار به متن و متن به گفتار در صورت پشتیبانی Chromium/Electron.
- دستیار AURA.AI با پاسخ جریانی و فهرست محدود فرمان‌های داخل برنامه.

ترجمه و AURA.AI به کلید معتبر Gemini و اینترنت نیاز دارند. هرگز کلید API را داخل ریپو Commit نکنید.

## 📦 ۲۰۰ ابزار توزیع‌شده

| دسته‌بندی | تعداد |
|---|---:|
| DSP و افکت‌های صوتی | ۴۰ |
| پردازش میکروفون | ۲۵ |
| تحلیل صدا | ۲۵ |
| ترجمه و گفتار | ۲۰ |
| کتابخانه موسیقی و متادیتا | ۲۰ |
| میکس و مسترینگ | ۲۵ |
| رابط و شخصی‌سازی | ۲۰ |
| ابزار حرفه‌ای و خروجی | ۲۵ |
| **مجموع** | **۲۰۰** |

> عدد ۲۰۰ نشان‌دهنده ابزارها و پیکربندی‌های توزیع‌شده است، نه ۲۰۰ موتور DSP یا مدل هوش مصنوعی مستقل.

## 🧬 معماری و محدوده این ریپو

این ریپوی عمومی، نسخه **Web/PWA** را میزبانی می‌کند:

- `index.html` — Renderer یکپارچه نسخه 8.5.0.
- `manifest.json` و آیکون‌ها — اطلاعات نصب PWA.
- `sw.js` — کش محدود Shell استاتیک برای GitHub Pages.
- اسکرین‌شات‌ها و آثار متحرک README از کامیت آماده دارایی‌های نسخه 8.5.0 لینک شده‌اند تا این فایل به‌تنهایی قابل آپلود باشد.

پکیج کامل سورس Electron از این ریپوی عمومی جداست؛ بنابراین نسخه Web/PWA همه قابلیت‌های Native دسکتاپ را ندارد، هرچند Renderer یکپارچه مشترک است.

## 🧪 تست خودکار

| نتیجه | تعداد |
|---|---:|
| موفق | ۲۷۰ |
| ناموفق | ۰ |
| ردشده | ۰ |
| لغوشده | ۰ |

تست‌ها کیفیت DSP، پردازش EQ/FX، هدروم، برابری WebAssembly و JavaScript، رندر Remix، Mastering، کدگذاری WAV، Parser و سنتز Function Sound Lab، Skin Engine، Settings Hub، DEX، مرزهای امنیتی Electron و هماهنگی ماژول‌های داخلی را پوشش می‌دهند.

موفقیت تست خودکار به معنی نبود قطعی باگ نیست. اجرای واقعی روی Windows، بسته‌بندی Portable، بررسی دستگاه صوتی، مجوز میکروفون، تست بصری و شنیداری دستی مراحل جداگانه‌ای هستند.

## 🔐 امنیت و حریم خصوصی

پیکربندی Electron شامل Context Isolation، خاموش بودن Node Integration، Sandbox، Web Security، ممنوعیت محتوای ناامن و Webview، اعتبارسنجی Frame اصلی برای IPCهای حساس، محدودیت Navigation و پنجره‌سازی و اعتبارسنجی محدود Payload صوتی است.

Renderer هنوز Script، Style و Event Attribute داخلی دارد؛ بنابراین CSP برای سازگاری همچنان `'unsafe-inline'` را نگه می‌دارد. این محدودیت شناخته‌شده سخت‌سازی است و گواهی امنیتی محسوب نمی‌شود.

موسیقی، تنظیمات و داده کتابخانه روی دستگاه کاربر می‌مانند، مگر قابلیتی صریحاً داده را به سرویس خارجی بفرستد. قابلیت‌های Gemini به کلید API خود کاربر و اینترنت نیاز دارند.

## 🚀 شروع استفاده

نسخه عمومی Web/PWA:

**[https://xparsa070-code.github.io/AURA-PRO/](https://xparsa070-code.github.io/AURA-PRO/)**

برای تست محلی، ریپو را با یک Static Server اجرا کنید. باز کردن مستقیم `index.html` بخش زیادی از رابط را اجرا می‌کند، اما نصب PWA و Service Worker به HTTP یا HTTPS نیاز دارند.

در پکیج کامل سورس دسکتاپ:

```bash
npm install
npm start
npm test
npm run build
```

دستور Build روی Windows ابتدا بررسی سورس و تست کامل را اجرا می‌کند و سپس بسته Portable را با Electron Builder می‌سازد.

## 🔗 لینک‌های رسمی

- [ریپوی GitHub](https://github.com/xparsa070-code/AURA-PRO)
- [نسخه آنلاین Web / PWA](https://xparsa070-code.github.io/AURA-PRO/)
- [ستاره‌های GitHub](https://github.com/xparsa070-code/AURA-PRO/stargazers)
- [گزارش باگ](https://github.com/xparsa070-code/AURA-PRO/issues)
- [پروفایل توسعه‌دهنده](https://github.com/xparsa070-code)

## ⭐ حمایت از پروژه

اگر AURA-PRO برایتان جالب یا مفید است:

- ⭐ به ریپو ستاره بدهید.
- 🍴 ریپوی عمومی را Fork کنید.
- 👀 توسعه آینده را Watch کنید.
- 🐛 باگ‌ها را همراه مراحل بازتولید گزارش کنید.
- 💡 ایده و پیشنهاد قابلیت بفرستید.

هر ستاره به دیده‌شدن بیشتر پروژه کمک می‌کند.

<p align="center">
  <img src="https://raw.githubusercontent.com/xparsa070-code/AURA-PRO/cc1e2d89d9528d0f8feef0c5112a2ca1bbc44e1e/docs/assets/aura-wave.svg" alt="موج متحرک اورا" width="100%" />
</p>

<p align="center">
  <strong>Built with passion by Parsa · AURA-PRO 8.5.0</strong><br />
  <sub>Every sound. A new world. · هر صدا؛ یک دنیای تازه.</sub>
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:06b6d4,55:312e81,100:050816&height=120&section=footer&animation=fadeIn" alt="AURA-PRO animated footer" width="100%" />
</p>
