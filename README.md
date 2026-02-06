# Mini Ad Tracker - Frontend

This is the frontend dashboard for the Mini Ad Tracker system, built with Next.js 14 (App Router) and generic Vanilla CSS for a polished, dark-mode "Pro" aesthetic.

## 🚀 Features
- **Link Generator**: Create tracking links for your campaigns easily.
- **Real-time Reporting**: View campaign performance (Clicks, Conversions, Revenue, CR%).
- **Responsive Design**: Glassmorphism UI that works on desktop and mobile.
- **Strict Typing**: Fully TypeScript-based codebase.

## 🛠 Prerequisites
- Node.js (v18+)
- Backend service running on port 3001 (default).

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   Create a `.env.local` file in this directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```

## 🏃‍♂️ Usage

**Start Development Server:**
```bash
npm run dev
```
Access the app at [http://localhost:3000](http://localhost:3000).

**Build for Production:**
```bash
npm run build
npm start
```

## 📂 Structure
- `src/app`: Page layouts and global styles.
- `src/components`: Reusable UI components (LinkGenerator, ReportsView).
- `src/services`: API integration layers.
- `src/types`: TypeScript interfaces.

## 🎨 Styling
The project uses pure CSS variables and modules. No Tailwind or Bootstrap.
Global styles are defined in `src/app/globals.css`.
