# Work Logger

A self-hosted work session tracking application built with Next.js 16, Tamagui, and Redux.

## Features

- **Session Tracking**: Start and stop work sessions with real-time elapsed time display
- **Multiple Sessions**: Track multiple work sessions throughout the day
- **Statistics Dashboard**: View comprehensive statistics including:
  - Total work time today
  - Number of sessions
  - Average session duration
  - Last 7 days overview
  - Hourly distribution chart
- **Local Storage**: All data persists locally using Redux Persist
- **Modern UI**: Beautiful, responsive interface built with Tamagui

## Tech Stack

- **Next.js 16**: Latest version with App Router
- **Tamagui**: Universal UI components
- **Redux Toolkit**: State management
- **Redux Persist**: Local data persistence
- **Recharts**: Data visualization
- **TypeScript**: Type-safe development

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Usage

### Starting a Session

1. Open the app
2. Click "Start Session" button
3. The timer will begin tracking your work time

### Ending a Session

1. Return to the app while a session is active
2. Click "End Session" button
3. The session will be saved with start and end times

### Viewing Statistics

1. Click "View Statistics" button from the home page
2. See your work metrics, charts, and session history

## Project Structure

```
work-diary/
├── app/
│   ├── page.tsx              # Home page with session tracker
│   ├── statistics/
│   │   └── page.tsx          # Statistics dashboard
│   ├── layout.tsx            # Root layout
│   ├── providers.tsx         # Redux and Tamagui providers
│   └── globals.css           # Global styles
├── store/
│   ├── store.ts              # Redux store configuration
│   ├── sessionSlice.ts       # Session state management
│   └── hooks.ts              # Typed Redux hooks
└── tamagui.config.ts         # Tamagui configuration
```

## Future Enhancements

The app is designed with future API integration in mind:

- Add server-side data storage
- User authentication
- Multi-device sync
- Session categories/tags
- Export data functionality
- Weekly/monthly reports

## Data Storage

All session data is stored locally in your browser's local storage using Redux Persist. No data is sent to external servers.

## License

MIT
