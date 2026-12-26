# FileSure Company Search

A responsive React application for searching and filtering fictional Indian company records. The app supports company names, previous names, CIN/LLPIN identifiers, typo-tolerant matching, and state/status filters.

**Live demo:** https://filesure-company-search.vercel.app  
**Repository:** https://github.com/sujalraut16/filesure-company-search

## Features

- Search by current company name, previous name, or CIN/LLPIN
- Typo-tolerant company-name matching powered by Fuse.js
- Exact, partial, and closest-spelling search results
- Filter companies by Indian state and company status
- Browse all companies alphabetically when no search query is entered
- Responsive desktop and mobile layouts
- Paginated result lists with clear loading, error, and empty states
- CSV-based data loading with client-side parsing

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Fuse.js
- Papa Parse
- Vitest

## Dataset

The application reads `public/data/companies.csv`, which contains 600 fictional Indian company records. Each record includes:

- Company number (CIN/LLPIN)
- Current name
- Previous name
- State
- Incorporation date
- Company status
- Paid-up capital

The dataset is fictional and is intended for demonstration purposes.

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/sujalraut16/filesure-company-search.git
cd filesure-company-search
npm install
```

### Run Locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal.

### Production Build

```bash
npm run build
```

The optimized build is generated in the `dist` directory.

### Preview the Build

```bash
npm run preview
```

### Run Tests

```bash
npm test
```

## Project Structure

```text
src/
├── components/       Reusable UI components
├── hooks/            Data-loading React hook
├── lib/              Search, filtering, formatting, and CSV loading
├── types/            Shared TypeScript types
├── App.tsx           Application entry component
└── main.tsx          React render entry point
public/
└── data/
    └── companies.csv Dataset served by the application
ai-chats/            Exported AI development conversations
```

## Search Behavior

- CIN/LLPIN queries match exact or partial company numbers.
- Company-name queries prioritize exact matches, then prefix matches, then word matches.
- If no direct match is found, the app suggests closest spellings.
- Previous names are searched alongside current names.
- State and status filters can be combined with search results.

## Deployment

The project is configured for straightforward deployment on Vercel:

1. Import the GitHub repository into Vercel.
2. Use the default Vite framework settings.
3. Deploy the `main` branch.

No environment variables are required.

## AI Development Chats

The `ai-chats` directory contains exported development conversations used while building this project.

## License

This project is provided for educational and demonstration purposes.
