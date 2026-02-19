# Employee Management Dashboard

A modern, responsive employee management dashboard built with React and AG Grid.

## Features

- Employee data grid with sorting, filtering, and pagination
- KPI cards showing total employees, active employees, and average salary
- Real-time search functionality
- Fully responsive design for all devices
- Professional UI with gradient styling

## Technologies Used

- React 18
- AG Grid Community
- React Icons
- CSS Modules
- Modern ES6+ JavaScript

## Installation

```bash
npm install
```

## Development

```bash
npm start
```

Runs on `http://localhost:3000`

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx
│   ├── KPISection.jsx
│   ├── EmployeeGrid.jsx
│   └── *.module.css
├── data/
│   └── employees.js
└── App.js
```

## Features Breakdown

- **Dashboard**: Main container with header and navigation
- **KPI Section**: Cards displaying employee statistics
- **Employee Grid**: Data table with search, sort, filter capabilities
- **Responsive Design**: Mobile-first approach with breakpoints at 480px, 768px, 1024px

## Grid Columns

- ID, Full Name, Email, Department, Position, Salary, Performance Rating, Status
