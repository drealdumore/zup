# Thank You Card Generator

A beautiful web application to create personalized thank you cards using high-quality images from Unsplash.

## Features

- **Image Selection**: Browse random images or search for specific themes
- **Customization**: Add your name, choose fonts, and select text colors
- **Live Preview**: See your card in real-time as you customize it
- **Download**: Export your finished card as a PNG image
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.local.example` to `.env.local`
   - Add your Unsplash API key:
     ```
     UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
     ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## How to Use

1. **Select an Image**: Choose from random images or search for specific themes
2. **Customize**: Enter your name, select a font, and pick a text color
3. **Preview**: View your personalized card in real-time
4. **Download**: Click the download button to save your card

## Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Canvas API** - Card generation
- **Unsplash API** - High-quality images

## API Setup

Get your free Unsplash API key:
1. Visit [Unsplash Developers](https://unsplash.com/developers)
2. Create a new application
3. Copy your Access Key to `.env.local`

## License

This project is open source and available under the MIT License.