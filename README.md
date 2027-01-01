# Glowza Solar Care

Modern rooftop solar panel cleaning and maintenance web marketplace built with **React 19**, **Vite 6**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Opening Splash Animation**: Full-screen black launch sequence with the Glowza icon morphing into a solar drop-pin with concentric radar pulse rings and locality reveal.
- **Full-Page Navigation**: Dedicated routes with browser History API support (`/`, `/service/:id`, `/cart`, `/bookings`, `/location`, `/story/:id`) — zero blocking popups.
- **Liquid-Glass Floating Dock**: Translucent frosted bottom navigation bar with sliding active pill and adaptive dark-page styling.
- **Interactive Before/After & Dust-Loss Estimator**: Drag-to-compare rooftop panel slider paired with a live monthly solar generation loss calculator.
- **Booking & Checkout Flow**: Multi-kW package variants, coupon codes (`GLOWZA20`, `SUNSHINE100`, `SOLAR50`), date & cool-panel time slots, and `localStorage`-persisted booking history.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
