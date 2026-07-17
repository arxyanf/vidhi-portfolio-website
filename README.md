# 🎨 Vidhi — Visual Artist & Muralist Portfolio

A premium, editorial-style digital portfolio showcasing the artwork, murals, and visual storytelling of **Vidhi**. 

This web application is built with a sophisticated dark-mode aesthetic featuring warm creams, dusty golds, and a persistent watercolor doodle background that brings the canvas to life as the user scrolls.

---

## ✨ Design & Aesthetic Philosophy

The design is crafted to feel like a premium art book. It diverges from standard tech portfolios by utilizing:
* **The "Void & Warm Cream" Palette**: Deep pitch-blacks (`#000000`) contrasted with warm creams (`#F5EDE0`) and rich, glowing dusty golds (`#D4A853`).
* **Editorial Typography**: A pairing of the elegant **Playfair Display** serif font for headings and clean **Inter** sans-serif font for the body, accented with handwritten touches from the **Caveat** cursive font.
* **Interactive Watercolors**: A custom background component that renders abstract watercolor shapes and doodles (`WatercolorDoodleBackground.tsx`) which react dynamically as you navigate the site.
* **Cinematic Motion**: Powered by **GSAP (GreenSock)** and **Lenis Smooth Scroll** to deliver buttery-smooth, inertia-based scrolling and elegant scroll-triggered reveal animations.

---

## 📂 Repository Structure

The project has a modular, component-driven architecture:

```
├── public/
│   ├── images/             # High-quality image assets of murals, canvases, and process shots
│   └── videos/             # Background video loops of mural paintings
├── src/
│   ├── components/
│   │   ├── Navigation.tsx                  # Minimalist header navigation with scroll indicators
│   │   ├── Footer.tsx                      # Polished footer with social links & commission note
│   │   └── WatercolorDoodleBackground.tsx  # Persistent, animating watercolor canvas
│   ├── hooks/
│   │   ├── useLenis.ts                     # Initializer hook for Lenis smooth scrolling
│   │   └── useScrollReveal.ts              # Abstracted custom reveal animations hook
│   ├── pages/
│   │   └── Home.tsx                        # Main landing/home view wrapper
│   ├── sections/
│   │   ├── HeroSection.tsx                 # Video-backed header showcasing active work
│   │   ├── PhilosophySection.tsx           # Artist statement and artistic approach
│   │   ├── FeaturedWorksSection.tsx        # Filterable artwork gallery (Murals, Cafe Art, etc.)
│   │   ├── ServicesSection.tsx             # Details on Commission, Brand, and Live Art offerings
│   │   ├── ProcessSection.tsx              # Interactive timeline: Vision ➜ Conversation ➜ Creation ➜ Reveal
│   │   ├── QuoteBreakSection.tsx           # Large full-bleed typographic quote
│   │   ├── AboutSection.tsx                # Meet the Artist biography
│   │   ├── TestimonialsSection.tsx         # Client reviews and collaborations
│   │   └── ContactSection.tsx              # Commission inquiry and contact form with validation
│   ├── lib/
│   │   └── utils.ts                        # Tailwind merge helper
│   ├── App.tsx                             # Main React layout containing all page sections
│   ├── index.css                           # Global styles, Tailwind base layer, and custom component utilities
│   └── main.tsx                            # React entry point
```

---

## 🛠️ Technology Stack

* **Framework**: React 19 + TypeScript + Vite 7 (for lightning-fast builds and HMR)
* **Styling**: Tailwind CSS (custom configured with Shadcn UI variables and custom theme tokens)
* **Animation**:
  * **GSAP** & **ScrollTrigger** (for complex timelines and scroll-based reveals)
  * **Tailwind Animate** & **tw-animate-css** (for micro-interactions and transitions)
* **Smooth Scrolling**: **Lenis** (by Studio Freight / Darkroom)
* **Form Validation**: **React Hook Form** + **Zod** (providing an excellent, type-safe user experience in the contact/commission form)

---

## 🚀 Getting Started

To run the portfolio locally on your machine, follow these steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 20 or higher is recommended).

### 1. Install Dependencies
Navigate to the root directory of the project in your terminal and run:
```bash
npm install
```

### 2. Run the Development Server
Launch the local development environment:
```bash
npm run dev
```
Open your browser and navigate to the local URL (usually `http://localhost:5173`).

### 3. Build for Production
To bundle the application for deployment, run:
```bash
npm run build
```
This generates optimized production files inside the `dist` directory.

### 4. Preview the Production Build
To test the production build locally, run:
```bash
npm run preview
```

---

## 📝 Customization & Updates

* **To update featured artwork**: Open `src/sections/FeaturedWorksSection.tsx` and update the `WORKS` array metadata. Ensure new images are placed in `/public/images/`.
* **To edit branding colors**: Open `tailwind.config.js` and modify the colors under the `extend.colors` block.
* **To adjust scrolling behavior**: Modify configuration parameters within the custom hook `src/hooks/useLenis.ts`.
