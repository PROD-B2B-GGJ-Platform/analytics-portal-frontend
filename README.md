# Analytics Portal Frontend

## Version
1.0.0

## Overview
The Analytics Portal Frontend is a React-based web application providing a comprehensive UI for workforce analytics, predictive insights, HR metrics, and business KPIs.

## Technical Stack
- Framework: React 18.2
- Build Tool: Vite 5.0
- Styling: TailwindCSS 3.3
- Charts: Recharts 2.10
- Icons: Lucide React
- State Management: TanStack Query
- Routing: React Router 6

## Quick Start

```bash
cd analytics-portal-frontend
npm install
npm run dev
```

The application will be available at http://localhost:3003

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | / | Executive overview with KPIs |
| HR Metrics | /hr-metrics | Workforce analytics |
| Predictive Analytics | /predictive | AI predictions |
| Business KPIs | /business-kpis | Recruiting metrics |
| Reports | /reports | Report management |
| Custom Dashboards | /dashboards | Dashboard builder |
| Trends | /trends | Historical analysis |
| Benchmarks | /benchmarks | Performance targets |

## Features
- Real-time service health monitoring
- Interactive charts and visualizations
- Tabbed navigation for metric categories
- Export and sharing capabilities
- Responsive design

## Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| VITE_API_URL | http://localhost:8115 | Analytics Hub API |
| VITE_HR_METRICS_URL | http://localhost:8111 | HR Metrics API |
| VITE_PREDICTIVE_URL | http://localhost:8110 | Predictive API |

## Build

```bash
npm run build
```

Output will be in the `dist` directory.

## Related Documentation
- [Design Document](./docs/DDS.md)
- [Functional Specification](./docs/FDS.md)
- [Help Guide](./docs/HELP.md)

