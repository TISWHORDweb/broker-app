# FXTraders - Broker Trading Platform

A comprehensive Next.js trading platform replica, built with Next.js 14, TypeScript, Tailwind CSS, and MongoDB.

## Features

- **Trading Tools**: Financial Instruments, Daily Trading Signals, Calculators, Economic Calendar, Market Analysis, Trading Guide
- **Trading Platforms**: MT4, WebTrader, Expert Advisors, Trading Apps
- **Academy**: Training Videos, Trading Courses, E-Books, Live Seminars
- **Company Pages**: About Us, Account Types, Partnerships, News, Blog
- **Authentication**: Login and Sign Up pages
- **Responsive Design**: Fully responsive design using Tailwind CSS
- **Modern UI**: Clean and professional design with white and blue-500 color scheme

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose
- **Icons**: React Icons (Feather Icons)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB installed and running (or MongoDB Atlas connection string)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file in the root directory:
```
MONGODB_URI=mongodb://localhost:27017/cmtraders
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
NEXTAUTH_URL=http://localhost:3000
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
broker-app/
├── app/                    # Next.js app directory
│   ├── academy/           # Academy pages
│   ├── company/           # Company pages
│   ├── contact/           # Contact page
│   ├── login/             # Login page
│   ├── signup/            # Sign up page
│   ├── trading-platforms/ # Trading platform pages
│   ├── trading-tools/     # Trading tool pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   └── Footer.tsx         # Footer component
├── lib/                   # Utility functions
│   └── mongodb.ts         # MongoDB connection
├── models/                # Mongoose models
│   ├── User.ts            # User model
│   ├── News.ts            # News model
│   └── Blog.ts            # Blog model
└── public/                # Static assets
```

## Available Pages

### Trading Tools
- `/trading-tools/financial-instruments` - Financial instruments overview
- `/trading-tools/daily-trading-signals` - Daily trading signals
- `/trading-tools/calculators` - Trading calculators
- `/trading-tools/economic-calendar` - Economic calendar
- `/trading-tools/market-analysis` - Market analysis
- `/trading-tools/trading-guide` - Trading guides

### Trading Platforms
- `/trading-platforms/mt4` - MetaTrader 4 platform
- `/trading-platforms/webtrader` - WebTrader platform
- `/trading-platforms/expert-advisors` - Expert Advisors
- `/trading-platforms/trading-apps` - Mobile trading apps

### Academy
- `/academy/training-videos` - Training videos
- `/academy/trading-courses` - Trading courses
- `/academy/ebooks` - E-books
- `/academy/live-seminars` - Live seminars

### Company
- `/company/about-us` - About CMTraders
- `/company/account-types` - Account types
- `/company/partnerships` - Partnership programs
- `/company/news` - News and updates
- `/company/blog` - Trading blog

### Other
- `/contact` - Contact page
- `/login` - Login page
- `/signup` - Sign up page

## Color Scheme

- **Primary Color**: Blue-500 (#3b82f6)
- **Background**: White
- **Text**: Gray-900 (primary), Gray-600 (secondary)

## Building for Production

```bash
npm run build
npm start
```

## License

This project is created for educational purposes.

