# Functional Design Specification (FDS)
# Analytics Portal Frontend

## Document Information
| Field | Value |
|-------|-------|
| Version | 1.0.0 |
| Status | Approved |
| Last Updated | 2024-12-10 |
| Author | Platform Team |

---

## 1. Functional Requirements

### 1.1 Dashboard Page

#### Purpose
Executive overview of all workforce analytics.

#### Components
| Component | Data Source | Refresh |
|-----------|-------------|---------|
| KPI Cards | Analytics Hub | 30s |
| Headcount Chart | HR Metrics | 60s |
| Department Pie | HR Metrics | 60s |
| Recruiting KPIs | Business Metrics | 60s |
| Recent Predictions | Predictive | 60s |
| AI Insights | Analytics Hub | 300s |

#### Interactions
- Refresh button to reload data
- Click KPI card for details
- Quick action buttons

---

### 1.2 HR Metrics Page

#### Purpose
Detailed workforce analytics and breakdowns.

#### Tabs
| Tab | Metrics |
|-----|---------|
| Headcount | Total, by department, location |
| Turnover | Monthly, annual, by type |
| Diversity | Gender, age, representation |
| Compensation | Average, median, compa-ratio |

#### Charts
- Bar chart: By department
- Pie chart: By location
- Line chart: Trend over time

---

### 1.3 Predictive Analytics Page

#### Purpose
AI-powered workforce predictions.

#### Prediction Types
| Type | Output |
|------|--------|
| Attrition Risk | Risk score, drivers |
| Time to Fill | Days, recommendations |
| Quality of Hire | Score, attributes |
| Offer Acceptance | Probability, risk factors |

#### Features
- Run All Predictions button
- High risk employees table
- Risk distribution chart

---

### 1.4 Business KPIs Page

#### Purpose
Recruiting and talent acquisition metrics.

#### Metrics
| Metric | Visualization |
|--------|---------------|
| Time to Fill | Line trend chart |
| Cost per Hire | Bar chart |
| Source Effectiveness | Bar chart |
| Offer Acceptance | Gauge |

---

## 2. User Stories

### US-001: Executive Dashboard
**As an** Executive
**I want** a single view of all key metrics
**So that** I can quickly assess workforce health

### US-002: Metric Deep Dive
**As an** HR Manager
**I want** to drill into specific metrics
**So that** I can investigate issues

### US-003: Prediction Review
**As a** HR Business Partner
**I want** to see at-risk employees
**So that** I can take retention actions

---

## 3. Navigation

### 3.1 Sidebar Menu
| Item | Route | Icon |
|------|-------|------|
| Dashboard | / | LayoutDashboard |
| HR Metrics | /hr-metrics | Users |
| Predictive Analytics | /predictive | Brain |
| Business KPIs | /business-kpis | BarChart |
| Reports | /reports | FileText |
| Custom Dashboards | /dashboards | PieChart |
| Trends | /trends | TrendingUp |
| Benchmarks | /benchmarks | Target |

### 3.2 Header
- Search bar
- Service status indicator
- Notification bell

---

## 4. Data Refresh

| Page | Auto Refresh | Manual Refresh |
|------|--------------|----------------|
| Dashboard | 30 seconds | Yes |
| HR Metrics | 60 seconds | Yes |
| Predictive | On demand | Yes |
| Business KPIs | 60 seconds | Yes |

