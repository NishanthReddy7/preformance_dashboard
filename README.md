Performance-Critical Data Visualization Dashboard (Next.js)

This is a high-performance, real-time data visualization dashboard built with Next.js 14 (App Router) and TypeScript. It is designed to render and update over 10,000 data points at 60fps without using any third-party charting libraries, relying on a custom-built HTML5 Canvas rendering engine.

This project was built to meet specific performance and technical requirements, focusing on React's concurrent features, efficient state management, and direct canvas manipulation.

🚀 Features

Real-time Data Stream: Simulates a live data feed updating every 100ms.

Multiple Chart Types: Custom-built charts for maximum performance:

Line Chart: Optimized for 10,000+ points.

Bar Chart: Aggregates data into visible bins.

Scatter Plot: Renders thousands of individual data points.

Heatmap: Visualizes data density over time and value.

Interactive Controls:

Zoom: Use the mouse wheel on the Line Chart to zoom in and out.

Pan: Click and drag on the Line Chart to pan the view window.

Dynamic Filtering: Filter the entire dashboard by time range (1m, 5m, 1h) or by data category.

Virtualized Data Table: A "windowed" list component that renders only the visible rows, allowing it to smoothly display 10,000+ table entries.

Performance Monitoring: A live FPS counter to monitor UI performance.

Responsive Design: Built with Tailwind CSS to work across desktop, tablet, and mobile.

🛠 Technical Stack

Framework: Next.js 14 (App Router)

Language: TypeScript

UI: React 19

Rendering: HTML5 Canvas API (for all charts)

Styling: Tailwind CSS

State Management: React Hooks (useState, useContext, useMemo, useCallback)

🏁 Getting Started

1. Installation

Clone the repository and install the dependencies:

git clone <your-repo-url>
cd performance-dashboard
npm install


2. Running the Development Server

Run the development server:

npm run dev


Open http://localhost:3000/dashboard in your browser to see the application.

🧪 Performance Testing

This application is built for speed. Here’s how you can test it:

Run the app:

npm run dev


Monitor the FPS Counter: Observe the built-in FPS counter in the top-right corner. It should remain stable, ideally near 60fps, even as data updates.

Use Browser DevTools:

Open your browser's Developer Tools (F12 or Cmd+Opt+I).

Go to the "Performance" tab and record a 10-second profile while interacting with the app.

Check for any long tasks (red-flagged tasks) or frame drops.

Use the "Performance monitor" tab to see live CPU usage and JS heap size (memory).

Stress Test:

Interact with the filters.

Zoom and pan the Line Chart rapidly.

Scroll quickly up and down the virtualized data table.

Observe that interactions remain smooth and responsive.

💡 Next.js Specific Optimizations

App Router: The project uses the Next.js App Router for all routing and layouts.

Server Components (RSC): The main page (app/dashboard/page.tsx) is a Server Component. It fetches the initialData on the server, which provides a fast first-paint before the client-side JavaScript loads.

Client Components: All interactive UI (charts, providers, hooks) are marked with 'use client' to hydrate and run in the browser.

Global State with Context: A single DataProvider (/components/providers/DataProvider.tsx) uses React Context to hold the global data array and filter state, making it available to all components without prop-drilling.

Component-Based Architecture: The app is split into logical components (charts, controls, ui, hooks) which allows Next.js to code-split effectively, reducing the initial JavaScript payload.

🖥️ Browser Compatibility

This project is designed for modern browsers that fully support the HTML5 Canvas API and ES2020+ JavaScript features.

Google Chrome (latest)

Mozilla Firefox (latest)

Safari (latest)

Microsoft Edge (latest)
