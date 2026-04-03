# Finance Dashboard

A modern, responsive, role-based analytics dashboard explicitly built to monitor financial transactions using dynamic calculations. Engineered tightly with `React`, `Material UI`, and `Tailwind CSS`. 

## Features

- **Global Context Integration:** A dual Context-layer tracking user `Roles` (Viewer/Admin permissions limiting CRUD) strings and syncing them efficiently, as well as `ThemeProvider` context which dynamically switches applications state between `Light` and `Dark` configurations persisting within `localStorage`.
- **Intelligent Charting:** Aggregates, parses and projects datasets down into `BarChart`s, `LineChart`s, and `PieChart`s leveraging the `recharts` API natively across both `Dashboard` and `Insights` routes.
- **Framer Motion Flow:** A highly dynamic `AnimatePresence` wrapper ensures that route-changing generates complex crossfades seamlessly.
- **LocalStorage Data Persistence:** Utilizes a `useTransactions` hook that synchronizes internal array mutations concurrently to the client's localized browser storage environment. 
- **Export Protocols:** End users can freely capture `filtered` transaction tables and parse them automatically out as local JSON or CSV blobs.

## Technologies Used

- **React 18** (Vite build bundler) 
- **Material UI** & **Emotion**
- **Tailwind CSS v4** (Integrated natively via `@import`)
- **Framer Motion**
- **Lucide React** (Vector charting assets)
- **React-Router-DOM**
- **Recharts**

## Project Setup Instructions

Ensure that you have Node properly linked within your system variables.

1. Clone or copy down this directory.
2. Initialize and install standard dependencies:
   ```bash
   npm install
   ```
3. Run the development listener:
   ```bash
   npm run dev
   ```
4. Access the localized sandbox usually hosted on `http://localhost:5173/`. 

## Architectural Decisions

- **Why Context + LocalStorage?**: Due to standard frontend-mocking environments, relying strictly on traditional states results in loss mechanics on refresh. Syncing explicitly via `hooks/useTransactions.js` maps perfectly towards future API endpoint mutations.
- **Why Framer Motion?**: Tailwind transitions cover standard hover actions, whereas `Framer` handles layout unmounting perfectly utilizing `<AnimatePresence>`. 
- **MUI vs Tailwind**: Used Tailwind for spacing, borders, shadows, backgrounds natively handling CSS configurations. Kept MUI explicitly utilized for Forms, Inputs, Dropdowns, and Dialogs due to structural accessibility attributes natively handled.

## Placeholder Screenshots

*(Add screenshots here)*
- `[Dashboard - Light Mode]`
- `[Transactions - Dark Mode]`
- `[Insights - Desktop resolution]`
