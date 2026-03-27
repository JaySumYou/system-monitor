# System Monitor

A beautiful macOS-style system monitoring dashboard that reads **real hardware data** from your computer.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)

## Features

- **Real-time CPU monitoring** - Overall load, per-core usage, temperature, speed
- **Memory breakdown** - App / Wired / Compressed / Cached (macOS `vm_stat`)
- **Disk usage** - All mounted volumes with read/write speed
- **Network traffic** - Upload/download speed with real-time charts
- **Battery status** - Charge level, cycle count, charging state
- **Process manager** - Sortable table like Activity Monitor, search & filter
- **SSE real-time updates** - Dashboard refreshes every 1.5 seconds via Server-Sent Events

## UI Design

- Ocean-themed glassmorphism cards with `backdrop-blur`
- Animated SVG circular gauges with gradient strokes and glow effects
- Floating bubble particles + glow orbs + wave animations
- Smooth Framer Motion page transitions and staggered card animations
- Dark / Light mode toggle
- Gradient text headings
- macOS-style window chrome with traffic light buttons

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | App Router + API Routes |
| React 19 | UI rendering |
| TypeScript 5 | Type safety |
| Tailwind CSS 4 | Styling |
| Framer Motion | Animations |
| systeminformation | Real system data |
| Recharts | Charts |
| Lucide React | Icons |

## Quick Start

```bash
git clone https://github.com/JaySumYou/system-monitor.git
cd system-monitor
npm install
npm run dev
```

Open http://localhost:3002

## Pages

| Page | Description |
|---|---|
| **Dashboard** | Overview with CPU, memory, battery gauges + network speed + system info |
| **CPU** | Per-core usage, load history chart, temperature |
| **Memory** | App/Wired/Compressed/Cached ring chart, swap usage, top consumers |
| **Disk** | Volume usage bars, disk I/O speed |
| **Network** | Real-time upload/download chart, interface list |
| **Processes** | Sortable process table with search, CPU/memory sorting |

## How It Works

System data is collected server-side via Next.js API Routes using the `systeminformation` npm package. The dashboard page uses Server-Sent Events (SSE) for real-time updates. Detail pages use polling at 1.5-3 second intervals.

macOS memory breakdown (App/Wired/Compressed/Cached) is obtained by parsing `vm_stat` output, which is not available from `systeminformation` alone.

## Requirements

- Node.js 18+
- macOS / Linux / Windows (some features like `vm_stat` are macOS-specific)

## License

MIT
