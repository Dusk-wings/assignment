# Zor Finance Dashboard

Frontend assignment submission for the Zorvyn Frontend Internship screening.

## Overview

Zor Finance is a responsive financial dashboard interface designed to help users visualize and explore their financial activity. The application focuses on presenting financial data in a clear and interactive way using charts, summary cards, and transaction tables.

The dashboard allows users to view financial summaries, explore transaction data, and understand spending patterns through visual analytics. The goal of this project is to demonstrate frontend architecture, component design, and state management without relying on backend services.

All data in the application is mocked locally and processed on the frontend, any changes done are persisted using local storage.

---

## Features

### Dashboard Overview

* Summary cards displaying total balance, income, and expenses
* Cash flow comparison chart to visualize income vs expenses over time
* Responsive dashboard layout

### Transactions Management

* Transaction table displaying:

  * Title
  * Category
  * Amount
  * Date
* Search functionality to filter transactions
* Sorting support for table columns
* Pagination for improved data navigation

### Financial Insights

* Spending frequency visualization by category
* Most frequent spending category insight
* Highest spending category insight
* Average monthly spending calculation

### Role-Based UI

The application simulates simple role-based behavior:

Viewer

* Can view dashboard data and transactions

Admin

* Can access controls such as adding, editing, and removing transaction records

![Profile Section](./screenshots/page_6.png)

Role switching is simulated through UI for demonstration purposes.

### User Experience Enhancements

* Dark mode and light mode support
* Responsive layout for different screen sizes
* Profile settings modal
* Clean dashboard navigation via sidebar
* Data Persistence using Local Storage
* User can change the currency to see the rates in the desired currency

---

## Tech Stack

The application is built using modern frontend tools:

* Next.js – React framework for building the application
* Tailwind CSS – Utility-first CSS framework for styling
* shadcn/ui – Component library used for UI elements
* Redux Toolkit – Global state management
* Recharts – Data visualization for charts

---

## State Management Approach

Global application state is managed using Redux Toolkit.

The Redux store manages:

* Transaction data
* User role
* Dialog State
* Theme State

Derived data such as:

* total income
* total expenses
* total balance
* financial insights

are computed from the transaction dataset.

This keeps the UI components focused on presentation while business logic remains centralized.

---

## Data Handling

The project uses locally mocked transaction data.

All calculations for:

* financial summaries
* spending insights
* chart datasets

are dynamically derived from this data on the frontend.

This approach allows the dashboard to simulate real financial analytics behavior without requiring backend integration.

---

## Setup Instructions

Clone the repository

```
git clone [<repository-url>](https://github.com/Dusk-wings/assignment)
```

Install dependencies

```
npm install
```

Run the development server

```
npm run dev
```

The application will run locally at:

```
http://localhost:3000
```

---

## Screenshots

Dashboard Overview
![Dashboard Overview](./screenshots/page_1.png)

Transactions Table
![Transactions Table](./screenshots/page_2.png)

Analytics Section
![Analytics Section](./screenshots/page_3.png)

Profile Settings Modal
![Profile Settings Modal](./screenshots/page_4.png)

Light Mode Interface
![Light Mode Interface](./screenshots/page_5.png)

---

## Notes

This project focuses on demonstrating frontend development skills including UI design, data visualization, and state management. Backend functionality and persistent data storage were intentionally omitted as the assignment focuses on frontend architecture and interaction design.
