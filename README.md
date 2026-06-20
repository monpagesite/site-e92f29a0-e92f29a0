# 旅 — Travel Agency Website

A beautifully crafted, luxury travel agency website built with modern web technologies. Features an editorial design aesthetic with warm, sophisticated styling inspired by high-end travel magazines.

## 🎨 Design Features

- **Editorial Luxury Design**: Warm cream-and-gold palette with elegant serif typography
- **Asymmetric Layouts**: Editorial grid structures with generous whitespace
- **Smooth Animations**: Subtle scroll-triggered fade-ups with stagger effects
- **Mobile-First Responsive**: Optimized for all screen sizes
- **Accessibility**: WCAG AA compliant with semantic HTML

## 🚀 Tech Stack

- **Framework**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Icons**: Lucide React
- **Fonts**: Cormorant Garamond (serif) + Inter (sans-serif)

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # React components for each section
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── TrustSection.tsx
│   ├── ServicesSection.tsx
│   ├── DestinationsSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── ProcessSection.tsx
│   ├── CTASection.tsx
│   └── Footer.tsx
├── lib/
│   └── siteContent.ts  # All site copy and content
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles and theme tokens
```

## 🎨 Design System

### Colors
- **Primary**: Deep charcoal-brown (#1A1614)
- **Secondary**: Warm taupe-brown (#8B7355)
- **Accent**: Luxe gold (#C9A961)
- **Background**: Warm off-white (#FAF8F5)
- **Surface**: Warmer cream (#F0EDE8)

### Typography
- **Headings**: Cormorant Garamond (600/700)
- **Body**: Inter (400/500)
- **Scale**: Fluid responsive sizing from mobile to desktop

### Spacing
- Section padding: 80px - 128px vertical
- Container: max-w-7xl with responsive horizontal padding
- Card radius: rounded-2xl
- Button radius: rounded-full (pill shape)

## 🌐 Sections

1. **Header** — Sticky navigation with smooth scroll
2. **Hero** — Asymmetric split layout with compelling headline
3. **Trust** — Social proof with key statistics
4. **Services** — Six feature cards showcasing offerings
5. **Destinations** — Bento grid of popular travel locations
6. **Testimonials** — Featured testimonial + customer reviews
7. **Process** — Four-step journey visualization
8. **CTA** — Contact section with WhatsApp integration
9. **Footer** — Multi-column with company info and links

## 📝 Content Management

All content is centralized in `src/lib/siteContent.ts` for easy updates. Simply modify the content object to update text, URLs, and data across the site.

## 🚢 Deployment

This project is optimized for deployment on Vercel:

```bash
npm run build
```

The build output will be in the `dist/` directory.

## 📄 License

© 2024 旅. All rights reserved.
