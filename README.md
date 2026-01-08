# SSOL India Landing Page

A high-end, responsive landing page for SSOL India - a waste management and lubricant company built with Next.js 14, Tailwind CSS, and Framer Motion.

## 🎨 Design Features

### Visual Theme & Branding
- **Color Palette**: Deep Red (#8B0000) and Royal Purple (#663399) with Golden accents (#FFD700)
- **Typography**: Montserrat font family for a modern, industrial feel
- **Gradients**: Vibrant Red-to-Purple gradients across sections and buttons

### Key Visual Elements
- **Golden Tree Hero**: Stroke-only SVG with line-drawing animation effect
- **Glassmorphism Navigation**: Transparent header that transitions to solid on scroll
- **Heat Map Aesthetics**: Glowing red borders and effects in the incineration section
- **Circular Economy Diagram**: Animated process flow visualization

## 🚀 Technical Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS with custom configurations
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React
- **TypeScript**: Full type safety

## 📱 Responsive Design

- Mobile-first approach
- Adaptive golden tree scaling
- Responsive navigation with mobile menu
- Optimized layouts for all screen sizes

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and font imports
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main page component
└── components/
    ├── Navigation.tsx       # Glassmorphism header
    ├── HeroSection.tsx      # Hero with golden tree
    ├── GoldenTree.tsx       # Animated SVG tree component
    ├── IncinerationSection.tsx  # Heat map styled section
    ├── ProductGrid.tsx      # 4-column product showcase
    └── EnvironmentalSection.tsx # Circular economy visualization
```

## 🎯 Core Sections

1. **Hero Section**: Golden tree animation with company tagline
2. **Incineration Feature**: RSPCB-authorized waste treatment showcase
3. **Product Grid**: Industrial lubricants (Hydraulic, Gear, Cutting Oils)
4. **Environmental Impact**: Used oil re-refining circular economy

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ssol-india-landing
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors
Update the color palette in `tailwind.config.ts`:
```typescript
colors: {
  'deep-red': '#8B0000',
  'royal-purple': '#663399',
  'golden': '#FFD700',
  'golden-stroke': '#FFA500',
}
```

### Animations
Modify animation timings in the Tailwind config:
```typescript
animation: {
  'draw-tree': 'drawTree 3s ease-in-out forwards',
  'glow-pulse': 'glowPulse 2s ease-in-out infinite alternate',
}
```

### Content
Update company information in the respective component files:
- Hero tagline in `HeroSection.tsx`
- Product details in `ProductGrid.tsx`
- Process steps in `IncinerationSection.tsx`

## 🌟 Key Features

- **Smooth Animations**: Framer Motion powered interactions
- **Performance Optimized**: Next.js 14 with Turbopack
- **SEO Ready**: Proper metadata and semantic HTML
- **Accessibility**: WCAG compliant components
- **Custom Scrollbar**: Branded scrollbar design
- **Mobile Optimized**: Touch-friendly interactions

## 📄 License

This project is proprietary and confidential.

## 🤝 Contributing

This is a client project. Please contact the development team for any modifications or enhancements.