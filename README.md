# Zerodha Clone

<div align="center">

**A full-stack stock trading platform inspired by Zerodha**

[![React](https://img.shields.io/badge/React-18%20%2F%2019-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-Data%20Visualization-FF6384?logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)

**Project type:** Full-Stack Web Application  
**Author:** Ahmed Raza  
**Repository:** [ahmed-sufi7/Zerodha](https://github.com/ahmed-sufi7/Zerodha)

</div>

---

## Overview

Zerodha Clone is a responsive, full-stack trading platform that recreates the core experience of India's leading brokerage interface. The project combines a public-facing product website, an interactive trading dashboard, and a REST-style API backed by MongoDB.

This repository demonstrates practical experience across frontend development, component architecture, API integration, database modeling, and responsive UI implementation.

> **Educational project:** This application is a clone created for learning and portfolio purposes. It is not an official Zerodha product and does not execute real trades or move real funds.

---

## Key Features

### Public Website
- Modern Zerodha-inspired landing page
- Responsive navigation and mobile menu
- About, Products, Pricing, and Support sections
- Product and investment ecosystem showcases
- Account-opening call-to-action links
- Support topic and ticket information layout

### Trading Dashboard
- Portfolio summary with available margin and P&L
- Holdings table with quantity, average cost, LTP, and returns
- Open positions with product type and live-style position data
- Watchlist with profit/loss indicators
- Buy and sell order window
- Funds and margin overview
- Interactive doughnut and vertical bar charts
- Dashboard navigation for Summary, Orders, Holdings, Positions, Funds, and Apps

### Backend and Data
- REST endpoints for holdings, positions, and orders
- MongoDB persistence using Mongoose schemas
- Cross-origin API communication
- Environment-based configuration
- Seed-data endpoints retained in source for development

---

## Application Architecture

```text
Browser
   |
   |-- Public Website (React)
   |       http://localhost:3000
   |
   |-- Trading Dashboard (React + MUI)
   |       http://localhost:3001
   |
   +----------> REST API (Express)
                    http://localhost:3002
                         |
                         +----> MongoDB (Mongoose)
```

The repository is organized as three independent applications:

| Module | Responsibility | Default URL |
|---|---|---|
| `frontend` | Public marketing website and customer-facing pages | `http://localhost:3000` |
| `dashboard` | Trading workspace, watchlist, holdings, positions, and orders | `http://localhost:3001` |
| `backend` | REST API, MongoDB models, and order persistence | `http://localhost:3002` |

---

## Technology Stack

### Frontend
- React
- React DOM
- React Router
- Axios
- Bootstrap classes and custom responsive CSS
- JavaScript (ES6+)
- Create React App
- React Testing Library and Jest

### Trading Dashboard
- React
- React Router
- Material UI
- Emotion styling
- MUI Icons
- Chart.js
- React Chart.js 2
- Axios
- Create React App

### Backend
- Node.js
- Express
- Mongoose
- MongoDB
- Body Parser
- CORS
- dotenv
- Nodemon
- Passport and Passport Local dependencies

---

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/allHoldings` | Fetch all portfolio holdings |
| `GET` | `/allPositions` | Fetch all open positions |
| `POST` | `/newOrder` | Save a buy or sell order |


---

## Project Structure

```text
Zerodha/
├── frontend/
│   ├── public/
│   └── src/
│       ├── landing_page/
│       │   ├── about/
│       │   ├── home/
│       │   ├── pricing/
│       │   ├── products/
│       │   ├── signup/
│       │   └── support/
│       ├── test/
│       ├── index.js
│       └── index.css
├── dashboard/
│   ├── public/
│   └── src/
│       ├── components/
│       └── data/
└── backend/
    ├── models/
    ├── schemas/
    ├── index.js
    └── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB Atlas account or a local MongoDB deployment

### 1. Clone the repository

```bash
git clone https://github.com/ahmed-sufi7/Zerodha.git
cd Zerodha
```

### 2. Configure the backend

Create `backend/.env`:

```env
MONGO_URL=your_mongodb_connection_string
PORT=3002
```

Never commit real credentials or connection strings. The repository already excludes `.env` files through `.gitignore`.

### 3. Install dependencies

Run these commands in separate terminals:

```bash
# Backend
cd backend
npm install
```

```bash
# Trading dashboard
cd dashboard
npm install
```

```bash
# Public website
cd frontend
npm install
```

### 4. Configure the public website

Create `frontend/.env`:

```env
REACT_APP_DASHBOARD_URL=http://localhost:3001
```

### 5. Start the applications

**Terminal 1 - Backend**

```bash
cd backend
npm start
```

**Terminal 2 - Dashboard**

On Windows PowerShell:

```powershell
cd dashboard
$env:PORT=3001
npm start
```

On macOS or Linux:

```bash
cd dashboard
PORT=3001 npm start
```

**Terminal 3 - Public Website**

```bash
cd frontend
npm start
```

Open:

- Website: `http://localhost:3000`
- Dashboard: `http://localhost:3001`
- API: `http://localhost:3002`

---

## Testing

Run the available frontend test suite:

```bash
cd frontend
npm test
```

The project includes React Testing Library coverage for the hero component. Additional unit, integration, and end-to-end tests can be added as the application grows.

---

## Production Builds

Build the two React applications with:

```bash
cd frontend
npm run build
```

```bash
cd dashboard
npm run build
```

The generated build folders are suitable for deployment to static hosting platforms. In production, update the dashboard URL and API URLs to use environment-specific, deployed endpoints.

---

## Engineering Highlights

- Separation of concerns across public site, trading dashboard, and API
- Reusable React components and context-based order-window state
- Schema-based MongoDB data modeling with Mongoose
- RESTful endpoints consumed through Axios
- Data visualization for portfolio and watchlist views
- Route-based dashboard navigation
- Environment-based configuration
- Responsive layout and CRA optimization

---

## Roadmap

- [ ] Add complete authentication and authorization
- [ ] Add order history and order status management
- [ ] Connect watchlist search to live data
- [ ] Replace hard-coded API URLs with centralized environment configuration
- [ ] Add validation and structured error responses
- [ ] Add holdings and positions CRUD operations
- [ ] Add backend unit and integration tests
- [ ] Add end-to-end tests
- [ ] Deploy the frontend, dashboard, API, and database

---

## Contributing

Contributions, bug reports, and feature suggestions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

Please keep configuration secrets out of commits and test changes before submitting them.

---

## Author

**Ahmed Raza**

- GitHub: [@ahmed-sufi7](https://github.com/ahmed-sufi7)
- Repository: [ahmed-sufi7/Zerodha](https://github.com/ahmed-sufi7/Zerodha)

---

## Disclaimer

Zerodha is a registered brand of Zerodha Broking Ltd. This project is not affiliated with, endorsed by, or operated by Zerodha. The repository is an independent educational implementation inspired by the Zerodha interface.
