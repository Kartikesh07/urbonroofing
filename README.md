# UrbonRoofing 🏠💧
> **UrbonRoofing** is a premium, editorial-grade digital experience for modern, weather-resilient roofing engineering and restoration. Designed with fluid animations, custom interactive UI elements, and a high-end editorial layout.

---

## ✨ Features

- 🌀 **Custom Fluid Cursor & Lenis Smooth Scroll**: Immersive desktop navigation utilizing scroll-damping and custom interactive target cues.
- 📐 **Interactive Before/After Slider**: Interactive visual comparator showing roofing damage before restoration and the completed engineered results.
- 📼 **Measuring Tape Counter**: Custom-built UI counter component animating numeric milestones styled as a rolling physical tape measure.
- 🧲 **Magnetic Button Micro-interactions**: Smooth, spring-physics magnet effect on main Call-to-Action buttons using GSAP.
- 📍 **Scroll-Pinned restoration Timeline**: Seamlessly animated 3-step restoration and inspection timeline.
- 📬 **Interactive Lead Booking Modal**: Premium scheduling modal with elegant mount/unmount animations powered by Framer Motion.
- 🎨 **Editorial Design Grid**: Modern asymmetric grid layouts, fine hairline border separations, and weather-inspired editorial themes.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router architecture)
- **Runtime & View Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: 
  - [GSAP](https://gsap.com/) (GreenSock Animation Platform for pinned timelines & magnetic effects)
  - [Framer Motion](https://www.framer.com/motion/) (For layout transitions and modal states)
- **Smooth Scrolling**: [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📂 Project Architecture

```filepath
d:/Projects/UrbonRoofing
├── src/
│   ├── app/
│   │   ├── globals.css      # Core styles & Tailwind directives
│   │   ├── layout.tsx       # Root layout & page metadata
│   │   └── page.tsx         # Component assembly & booking states
│   └── components/
│       ├── ui/
│       │   ├── MagneticButton.tsx        # Spring physics hover buttons
│       │   └── MeasuringTapeCounter.tsx  # Scroll-based tape measure numbers
│       ├── BeforeAfterSlider.tsx         # Slider comparing repair states
│       ├── Blog.tsx                      # Structural engineering articles
│       ├── BookingForm.tsx               # Lead acquisition modal
│       ├── CtaBand.tsx                   # Conversion banner
│       ├── CustomCursor.tsx              # Dynamic cursor feedback
│       ├── Faq.tsx                       # Structural FAQ accordion
│       ├── Footer.tsx                    # Detailed sitemap & contacts
│       ├── Header.tsx                    # Navigation & primary action trigger
│       ├── Hero.tsx                      # Main editorial cover page
│       ├── Process.tsx                   # GSAP scroll-pinned timeline
│       ├── Services.tsx                  # Services list with comparative visor
│       ├── SmoothScroll.tsx              # Lenis smooth-scroll provider
│       ├── Stats.tsx                     # Statistics with tape measures
│       └── WhyChooseUs.tsx               # Capabilities & engineering standards
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.x or newer) installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Kartikesh07/urbonroofing.git
   cd urbonroofing
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## 🎨 Design Systems & Conventions

- **Harmonious Palette**: Features high-contrast weather-resistant tones, deep architectural charcoal (#0d0d0d) background layouts, crisp fine-line separators, and subtle monsoon slate tones.
- **Micro-Animations**: Uses Framer Motion's `<AnimatePresence>` for smooth layout shifting, overlay fades, and modal entries, combined with GSAP's scroll triggers for responsive timeline animations.
