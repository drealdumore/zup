# Thank You Card Generator

A beautiful web application to create personalized thank you cards using high-quality images from Unsplash.

## Features

- **Dual Image Sources**: Browse curated random images or search for specific themes
- **Rich Customization**: Add your name, choose from 6 premium fonts, and select from 7 color options
- **Real-time Canvas Preview**: See your card update instantly as you customize
- **High-Quality Export**: Download your finished card as a PNG image (800x1000px)
- **Responsive Design**: Optimized for both desktop and mobile experiences
- **Professional Typography**: Custom font loading with fallbacks
- **Image Attribution**: Proper Unsplash photographer credits

## Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up environment variables:**
   - Copy `.env.local.example` to `.env.local`
   - Add your Unsplash API key:
     ```
     UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
     ```

3. **Run the development server:**
   ```bash
   pnpm dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## How to Use

1. **Choose Image Source**: Switch between "Random Images" or "Search Images" tabs
2. **Select Background**: Click on any image to use as your card background
3. **Personalize**: Enter your name, choose a font (Blanka, Bodar, DM Sans, etc.), and pick a text color
4. **Preview**: Watch your card update in real-time on the canvas
5. **Download**: Click "Download Card" to save your personalized thank you card as PNG

> **Note**: You must enter your name to enable the download button

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - Latest React with modern features
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS v4** - Modern utility-first CSS framework
- **Canvas API** - Dynamic card generation and image manipulation
- **Unsplash API** - High-quality stock photography
- **Custom Fonts** - Blanka, Bodar, DM Sans, Instrument Serif, Metro
- **Biome** - Fast formatter and linter

## API Setup

Get your free Unsplash API key:
1. Visit [Unsplash Developers](https://unsplash.com/developers)
2. Create a new application (choose "Demo" for development)
3. Copy your Access Key to `.env.local`
4. The app includes API routes for random images, search, and download tracking

## Development Commands

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Format code with Biome
pnpm format

# Lint code
pnpm lint
```

## License

This project is open source and available under the MIT License.