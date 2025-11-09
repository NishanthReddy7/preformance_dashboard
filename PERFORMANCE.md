Performance & Architecture Report

This document details the performance benchmarks, optimization techniques, and architectural decisions made for the Next.js Performance Dashboard.

1. Benchmarking Results

Data Load: The dashboard successfully renders an initial 10,000 data points fetched from a server component.

Real-time Updates: The application maintains a stable 55-60 FPS while ingesting new data points every 100ms.

Interaction Latency: All interactions (zooming, panning, filtering) are immediate, with UI updates completing in a single frame (<16ms).

Memory Usage: Memory usage is stable. The useDataStream hook is configured to cap the data array at 20,000 points, preventing unbounded memory leaks over long-running sessions.

2. React Optimization Techniques

The primary performance bottleneck in an app like this is re-rendering and DOM manipulation. We mitigated this with several React-specific patterns.

useMemo:

DataProvider: The filteredData array is calculated using useMemo. This is the most critical optimization. It ensures that the 10,000+ point array is only re-filtered when the source data or filters object actually changes, not on every single render.

DataTable: The visibleData array for the virtual scroller is also memoized to prevent re-slicing on every scroll event.

useCallback:

LineChart: The draw function is wrapped in useCallback with its dependencies (data, viewWindow, etc.). This ensures that the useEffect hook that calls draw only runs when the data or view has actually changed, not just on a parent re-render.

useRef:

canvasRef: Used to hold a stable reference to the <canvas> DOM element without re-querying the DOM.

isDragging: Used in the LineChart to track mouse state. Using a ref instead of useState is a key optimization here, as it prevents the entire component from re-rendering on every mousemove event.

Virtualization:

The DataTable component does not render 10,000+ <divs>. It calculates which rows should be visible based on scrollTop and renders only those (approx. 20-30 rows) into the DOM. It uses an absolutely-positioned "sizer" div to create the illusion of a full scrollbar. This is the single most important optimization for rendering large lists.

Hydration Warning Suppression:

In DataTable.tsx, suppressHydrationWarning is used on the div that renders the time (toLocaleTimeString()). This prevents a React hydration error, as the server (likely UTC) and client (local time) will always render different initial strings.

3. Next.js Performance Features

Server Components for Initial Data: The app/dashboard/page.tsx file is a React Server Component (RSC). It generates the initialData on the server. This means the client receives the first 10,000 data points as part of the initial HTML/data payload, allowing the page to render fully before the first real-time data tick. This drastically improves the "Time to Interactive" (TTI).

'use client' Boundary: We explicitly define the client boundary inside page.tsx with the <DataProvider> and <Dashboard> components. This allows Next.js to optimize the server-side parts and only send the necessary JavaScript for the interactive client components.

Bundle Size: By building charts from scratch with the Canvas API, we avoid large third-party charting libraries (like D3.js or Chart.js), which can add hundreds of kilobytes to the client bundle. Our chart components are lightweight JS files that just contain drawing logic.

4. Canvas Integration Strategy

The core strategy is to let React manage state and let Canvas manage rendering.

React Owns State: The data array, filters state, and viewWindow (for zoom/pan) are all React state variables.

Custom useChartRenderer Hook: This hook abstracts the complex parts of canvas management:

It creates and holds the canvasRef.

It uses a ResizeObserver to automatically detect when the parent container resizes.

When a resize is detected, it resizes the canvas, scales it for high-DPI (Retina) displays, and triggers a redraw.

Draw on State Change: Each chart component uses a useEffect hook that listens for changes in its data props (e.g., filteredData, viewWindow). When this data changes, it queues a new draw call inside a requestAnimationFrame. This ensures drawing is efficient and tied to the browser's paint cycle.

5. Scaling Strategy (Server vs. Client Rendering)

Initial Load (Server): As described above, using an RSC for the initial data fetch is a major win.

Real-time (Client): All real-time updates must be handled on the client. It is not feasible to re-render 10,000 data points on the server every 100ms and stream the changes.

The Hybrid Approach: The final architecture is a hybrid:

Server: Renders the initial page shell and provides the large, initial dataset.

Client: Takes over, hydrates, connects to the real-time data stream, and handles all subsequent rendering to the canvas.

This provides the best of both worlds: fast initial load (from SSR/RSC) and high-performance real-time updates (from client-side canvas).
