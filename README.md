# Cell Tower Dashboard

A single-page telecom monitoring dashboard built with React, TypeScript, SASS, and D3.js to visualize and manage cell tower data across multiple cities.

This project was developed as part of a Frontend Engineer assessment for monitoring telecom infrastructure.

## 🚀 Live Demo

[View Live on Vercel](https://cell-tower-dashboard-nine.vercel.app/)

## 📋 Features

- 📊 Dashboard Overview

  - Header with total towers, active towers, and average signal strength.

- 🔍 Filtering

  - Search towers by name and signal strength.
  
  - Filter towers by city, Network Type and Status.
  
  - Filters work in combination.

- 📄 Data Table

  - Displays tower details: name, city, network type, status, and signal strength.

- 📈 Data Visualization (D3.js)

  - Bar Chart – Towers count per city.
  
  - Pie Chart – Active vs Offline status distribution.

- 📱 Responsive Design

  - Mobile-friendly layout using SASS with variables and breakpoints.

- ⚡ No API Required

  - Uses static mock data for speed and simplicity.

## 🛠 Tech Stack

| Technology  | Purpose |
| ------------- | ------------- |
| React (Hooks)  | UI components and state management  |
| TypeScript  | Type safety with interfaces  |
| SASS / SCSS  | Modular, maintainable, responsive styling  |
| D3.js  | Data visualizations (bar and pie charts)  |
| Vite  | Fast development and build tool  |
| Vercel  | Deployment platform  |

## 📂 Project Structure

```markdown
src/
├── assets/             # Contains fonts, icons and images
├── charts/             # D3.js chart components (BarChart, PieChart)
├── components/         # Reusable UI components (Filters and Table, etc.)
├── data/               # Mock data for cell towers
├── layout/             # UI main components (Header and Footer, etc.)
├── styles/             # Global styles, variables, mixins
├── types/              # TypeScript interfaces
├── utils/              # Helper functions
├── App.tsx             # Main app structure
└── main.tsx            # Entry point
```

## 📊 Mock Data Structure

```markdown
interface ITower {
  id: string;
  name: string;
  city: string;
  networkType: '4G' | '5G';
  status: 'active' | 'offline';
  signalStrength: number; // 1–5
}
```

## ⚙️ Getting Started

1. Clone the Repository
```markdown
git clone https://github.com/Ahmed-AbdElMoneam/cell-tower-dashboard.git
cd cell-tower-dashboard
```
2. Install Dependencies
```markdown
npm install
```
3. Run Locally
```markdown
npm run dev
```
Then open: [http://localhost:5173](http://localhost:5173)

4. Build for Production
```markdown
npm run build
```

## 🧠 Technical Approach

**1. UI Layout**

  - Built a single-page dashboard with Header, Filters, Table, and Charts.
  
  - Used CSS Grid and Flexbox for responsive layouts.

**2. State Management**

  - Managed filtering logic using useState for performance.
  
  - Name, city, network type, status and signal strength filters are combined to update the displayed data.

**3. TypeScript**

  - Created strict interfaces for tower data and component props.
  
  - Ensured all components have typed inputs and outputs.

**4. D3.js Charts**

  - Bar Chart: Counts towers by city.
  
  - Pie Chart: Displays distribution of active vs offline towers.
  
  - Used D3's scale, arc, and select for SVG rendering.

**5. Styling**

  - Global styles with SCSS variables for colors, spacing, and breakpoints.
  
  - Created separate SCSS modules for each component.

## ⚖️ Trade-offs & Decisions

- **Mock Data vs API:** Used static mock data for faster delivery and to focus on UI & visualization.

- **Minimal D3 Complexity:** Implemented simple, clean charts to meet requirements and ensure code readability under time constraints.

- **Component-based Charts:** Isolated chart logic in dedicated files for maintainability.

- **No External Chart Libraries:** Followed requirements strictly to use only D3.js.

- **Helper Design:** Searched for an innovation and used part of [that design](https://dribbble.com/shots/25284960-Integrate-Client-Dashboard-UI-Design-for-SaaS?utm_source=Clipboard_Shot&utm_campaign=phenomenon_product&utm_content=Integrate%20%E2%80%93%20Client%20Dashboard%20UI%20Design%20for%20SaaS&utm_medium=Social_Share&utm_source=Clipboard_Shot&utm_campaign=phenomenon_product&utm_content=Integrate%20%E2%80%93%20Client%20Dashboard%20UI%20Design%20for%20SaaS&utm_medium=Social_Share) as a reference for the dashboard styling and organization.

- **Convenient Guidance:** Used Ericsson's [Brand House Guide](https://mediabank.ericsson.net/admin/mb/?h=dbeb87a1bcb16fa379c0020bdf713872) and followed its rules for logos, coloring and fonts.

## 🧪 Bonus Features

- Loading states for table and charts.

- Additional filters for network type, status and signal strength.

## 📜 License
- This project is for assessment purposes only.
