# Signalist - Stock Tracker App

Signalist is a real-time stock tracking and portfolio management application built with Next.js, Firebase, and Inngest. 

## Features

- **Real-time Market Data**: Track global stocks and market indices with low latency.
- **Interactive Charts**: Visualize stock performance over time using the TradingView widget.
- **Personalized Watchlists**: Create and manage your own list of stocks.
- **AI-Powered Insights**: Get summarized news and insights for your favorite companies.
- **Price Alerts**: Set upper and lower price targets and get notified.
- **Google Authentication**: Quick and secure sign-in with Google.

## Tech Stack

- **Framework**: Next.js 15
- **Authentication**: Firebase Authentication
- **Database**: MongoDB (via Mongoose)
- **Background Jobs**: Inngest
- **AI**: Google Gemini
- **Email**: Nodemailer (Gmail)
- **Styling**: Tailwind CSS & Shadcn/UI

## Getting Started

### 1. Set up Environment Variables

Create a `.env` file and populate it with your own keys:

```env
# MongoDB
MONGODB_URI=your_mongodb_uri

# Firebase (Client)
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase (Admin)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY="your_private_key"

# Inngest
GEMINI_API_KEY=your_gemini_key

# Nodemailer
NODEMAILER_EMAIL=your_email
NODEMAILER_PASSWORD=your_app_password

# Finnhub
FINNHUB_API_KEY=your_finnhub_key
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Run Inngest Dev Server

```bash
npx inngest-cli@latest dev
```

## License

This project is licensed under the MIT License.
