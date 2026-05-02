# Campus Notification System

A full-stack implementation featuring a scalable logging middleware, a backend processor for notification sorting (Stage 1), and a responsive Material UI React frontend for visualization (Stage 2).

## Project Structure

- `/logging_middleware`: A reusable logging utility with strict TypeScript definitions and remote API integration.
- `/notification_app_be`: A Node.js backend script fulfilling Stage 1 requirements (Fetching and Sorting Top 10 priority notifications).
- `/notification_app_fe`: A React (Vite) application built with Material UI to display paginated notifications, priority highlights, and filtering (Stage 2).
- `notification_system_design.md`: Technical documentation explaining priority logic, sorting approach, and logging design.

## Features

- **Priority Inbox**: Automatically highlights the Top 10 notifications based on Placement > Event > Result and recency.
- **Filtering & Pagination**: Browse all notifications, filter by type, and navigate pages seamlessly.
- **Frontend State Tracking**: Tracks "Viewed" vs "New" notifications across tabs without needing a database.
- **Robust Error Handling**: If the API returns a 401 (missing/invalid token), the frontend gracefully falls back to mock data for demonstration purposes.

## Setup & Run Instructions

### 1. Stage 1: Notification Processor (Backend)
This script processes the Top 10 notifications and logs the steps.

```bash
cd notification_app_be
npm install
API_TOKEN=your_real_token_here npx ts-node index.ts
```
*(If the token is invalid, it will print an empty array and log a 401 error).*

### 2. Stage 2: React Frontend App
Start the interactive UI.

```bash
cd notification_app_fe
npm install
npm run dev
```
Navigate to `http://localhost:5173` (or `http://localhost:3000` depending on your Vite config).

> **Note**: To provide a real Bearer Token for the frontend, create a `.env` file in the `notification_app_fe` directory:
> `VITE_API_TOKEN=your_real_token_here`

## Screenshots

*(Placeholder for Screenshots)*
Since the application automatically handles token errors by loading beautifully crafted mock data, you can run the UI directly and take screenshots of the mobile and desktop views.

- **Desktop View**: The navigation and cards scale elegantly with Material UI containers.
- **Mobile View**: The interface adapts to a column layout, maintaining easy tap targets for "Mark as Viewed".
- **Network Calls**: You can observe the API calls made in your browser's Developer Tools (Network Tab). Logging `POST` requests are also visible.

## Development Stack
- React 18 / Vite
- TypeScript
- Material UI (MUI) v6
- React Router DOM
