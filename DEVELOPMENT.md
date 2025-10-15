# Development Guide

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/MadiyarMoldabayev/Engohub.git
   cd Engohub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
Engohub/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── about/          # About page
│   │   ├── services/       # Services page
│   │   ├── trainings/      # Training page
│   │   ├── projects/       # Projects page
│   │   ├── resources/      # Resources page
│   │   ├── contact/        # Contact page
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   └── components/         # React components
│       ├── Header.tsx      # Navigation header
│       ├── Footer.tsx      # Footer
│       ├── HeroSection.tsx # Hero section
│       ├── AboutSection.tsx # About section
│       ├── ServicesSection.tsx # Services section
│       ├── FeaturesSection.tsx # Features section
│       ├── TestimonialsSection.tsx # Testimonials
│       └── CTASection.tsx  # Call-to-action section
├── public/                 # Static assets
├── docs/                   # Documentation
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Heroicons** - Beautiful SVG icons
- **ESLint** - Code linting
- **Jest** - Testing framework

## Design System

The project uses a custom design system based on Tailwind CSS with:

- **Primary Colors**: Blue-based palette for main actions and branding
- **Secondary Colors**: Gray-based palette for text and backgrounds
- **Typography**: Inter font family
- **Components**: Custom button styles, cards, and layouts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## Deployment

The project is configured for deployment on Vercel, Netlify, or any platform that supports Next.js.

## Reference

This project is inspired by the [NGO Finance Hub](https://ngofinancehub.com/) website structure and design patterns, adapted for engineering organizations.
