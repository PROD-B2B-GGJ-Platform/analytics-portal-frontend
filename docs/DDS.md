# Design Document Specification (DDS)
# Analytics Portal Frontend

## Document Information
| Field | Value |
|-------|-------|
| Version | 1.0.0 |
| Status | Approved |
| Last Updated | 2024-12-10 |
| Author | Platform Team |

---

## 1. Introduction

### 1.1 Purpose
React-based frontend application for the Analytics cluster providing visualization and interaction with workforce analytics data.

### 1.2 Scope
- Dashboard visualization
- Metrics display
- Predictive analytics UI
- Report management
- Custom dashboard builder

---

## 2. System Architecture

### 2.1 Component Diagram
```
+-------------------+
|    Browser        |
+--------+----------+
         |
         v
+--------+----------+     +-------------------+
| Analytics Portal  |---->| Analytics Hub     |
| Frontend (3003)   |     | Service (8115)    |
+-------------------+     +-------------------+
         |
         +-----+-----+-----+
         |     |     |     |
         v     v     v     v
      +----+ +----+ +----+ +----+
      |8110| |8111| |8112| |8113|
      +----+ +----+ +----+ +----+
```

### 2.2 Technology Stack
| Layer | Technology |
|-------|------------|
| Framework | React 18.2 |
| Build Tool | Vite 5.0 |
| Styling | TailwindCSS 3.3 |
| Charts | Recharts 2.10 |
| HTTP Client | Fetch API |
| State | TanStack Query |
| Routing | React Router 6 |

---

## 3. Component Structure

### 3.1 Layout Components
| Component | Purpose |
|-----------|---------|
| Layout | Main layout with sidebar |
| Sidebar | Navigation menu |
| Header | Search and status bar |

### 3.2 Page Components
| Component | Route | API Source |
|-----------|-------|------------|
| Dashboard | / | Analytics Hub |
| HRMetrics | /hr-metrics | HR Metrics Service |
| PredictiveAnalytics | /predictive | Predictive Service |
| BusinessKPIs | /business-kpis | Business Metrics |
| Reports | /reports | Analytics Hub |
| Dashboards | /dashboards | Analytics Hub |
| Trends | /trends | Analytics Hub |
| Benchmarks | /benchmarks | Analytics Hub |

### 3.3 Shared Components
| Component | Purpose |
|-----------|---------|
| KPICard | Single metric display |
| Chart | Wrapper for Recharts |
| DataTable | Tabular data display |
| LoadingSpinner | Loading indicator |

---

## 4. API Integration

### 4.1 Endpoints Used
| Endpoint | Service | Purpose |
|----------|---------|---------|
| /api/v1/dashboard/executive | Analytics Hub | Main dashboard |
| /api/v1/metrics/headcount | HR Metrics | Headcount data |
| /api/v1/predict/attrition | Predictive | Attrition risk |
| /api/v1/metrics/time-to-fill | Business Metrics | TTF data |

### 4.2 Data Fetching
- TanStack Query for caching
- Automatic refetch intervals
- Error boundary handling
- Loading state management

---

## 5. Styling

### 5.1 Design System
| Element | Value |
|---------|-------|
| Primary Color | #06b6d4 (Cyan) |
| Background | #f8fafc (Light gray) |
| Sidebar | #1e293b (Dark slate) |
| Text | #1e293b (Dark) |
| Font | Inter |

### 5.2 Responsive Breakpoints
| Breakpoint | Width |
|------------|-------|
| Mobile | < 640px |
| Tablet | 640-1024px |
| Desktop | > 1024px |

---

## 6. Performance

### 6.1 Optimization
- Code splitting by route
- Lazy loading of pages
- Image optimization
- Bundle size monitoring

### 6.2 Metrics
| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Time to Interactive | < 3s |
| Bundle Size (gzipped) | < 200KB |

