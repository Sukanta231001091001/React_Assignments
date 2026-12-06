# React & Redux Toolkit Assignments Repository

A complete, production-deployed collection of **13 React.js & Redux Toolkit projects** covering React fundamentals, props/state, hooks, routing, authentication, REST APIs, data visualization, and enterprise state management with Redux Toolkit.

Every assignment is built with **Vite + React 18**, verified locally, hosted in this repository, and deployed live on **Vercel**.

---

## 📁 Assignments & Live Deployments (01 – 13)

| # | Assignment | Description & Key Concepts | Source Folder | Live Vercel Deployment |
|---|---|---|---|---|
| 01 | **Personal Portfolio** | Responsive portfolio with 8 JSX components & external CSS | [Assignment_01_Portfolio](./Assignment_01_Portfolio) | [assignment-01-portfolio-kohl.vercel.app](https://assignment-01-portfolio-kohl.vercel.app) |
| 02 | **Student Management** | Student info cards, props-driven architecture, CGPA sorting | [Assignment_02_Student_Management](./Assignment_02_Student_Management) | [assignment-02-student-management-tawny.vercel.app](https://assignment-02-student-management-tawny.vercel.app) |
| 03 | **Employee Directory** | CRUD directory, search, department filter, modal forms | [Assignment_03_Employee_Directory](./Assignment_03_Employee_Directory) | [assignment-03-employee-directory-two.vercel.app](https://assignment-03-employee-directory-two.vercel.app) |
| 04 | **Weather Dashboard** | OpenWeatherMap API integration, async/await, loading & error handling | [Assignment_04_Weather_Dashboard](./Assignment_04_Weather_Dashboard) | [assignment-04-weather-dashboard-seven.vercel.app](https://assignment-04-weather-dashboard-seven.vercel.app) |
| 05 | **Online Shopping Cart** | Context API + `useReducer`, quantity controls, coupon & GST calculation | [Assignment_05_Shopping_Cart](./Assignment_05_Shopping_Cart) | [assignment-05-shopping-cart-two.vercel.app](https://assignment-05-shopping-cart-two.vercel.app) |
| 06 | **Task Manager** | React Router v6, nested/dynamic routes, protected routes, task lifecycle | [Assignment_06_Task_Manager](./Assignment_06_Task_Manager) | [assignment-06-task-manager-five.vercel.app](https://assignment-06-task-manager-five.vercel.app) |
| 07 | **Authentication System** | JWT simulation, password strength meter, remember user, protected dashboard | [Assignment_07_Authentication_System](./Assignment_07_Authentication_System) | [assignment-07-authentication-system-ashy.vercel.app](https://assignment-07-authentication-system-ashy.vercel.app) |
| 08 | **Expense Tracker** | Recharts (Pie/Bar/Line), monthly summary, CSV export, `localStorage` | [Assignment_08_Expense_Tracker](./Assignment_08_Expense_Tracker) | [assignment-08-expense-tracker-blond.vercel.app](https://assignment-08-expense-tracker-blond.vercel.app) |
| 09 | **Blog CRUD App** | Axios REST CRUD, JSON Server (`db.json`) + fallback, 1000-word limit | [Assignment_09_Blog_CRUD](./Assignment_09_Blog_CRUD) | [assignment-09-blog-crud-iota.vercel.app](https://assignment-09-blog-crud-iota.vercel.app) |
| 10 | **Movie Search App** | Debounced search (`useDebounce`), OMDb API, pagination, favorites | [Assignment_10_Movie_Search](./Assignment_10_Movie_Search) | [assignment-10-movie-search-xi.vercel.app](https://assignment-10-movie-search-xi.vercel.app) |
| 11 | **React Analytics Dashboard** | Material UI + Recharts KPI widgets, order status charts & filters | [Assignment_11_React_Dashboard](./Assignment_11_React_Dashboard) | [assignment-11-react-dashboard-nu.vercel.app](https://assignment-11-react-dashboard-nu.vercel.app) |
| 12 | **E-Commerce App (Redux Toolkit)** | `configureStore`, `createEntityAdapter`, `createAsyncThunk`, memoized selectors, custom middleware, persistence, Vitest | [Assignment_12_Ecommerce_Redux](./Assignment_12_Ecommerce_Redux) | [assignment-12-ecommerce-redux.vercel.app](https://assignment-12-ecommerce-redux.vercel.app) |
| 13 | **Student Attendance System (Redux Toolkit)** | Multi-slice RTK store, duplicate guard, threshold alerts, daily/monthly reports, Recharts, CSV export, Vitest | [Assignment_13_Attendance_Redux](./Assignment_13_Attendance_Redux) | [assignment-13-attendance-redux.vercel.app](https://assignment-13-attendance-redux.vercel.app) |

See [DEPLOYMENTS.md](./DEPLOYMENTS.md) for full copy-paste repository & Vercel URLs and project metadata.

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sukanta231001091001/React_Assignments.git
   cd React_Assignments
   ```

2. **Open any assignment folder:**
   ```bash
   cd Assignment_12_Ecommerce_Redux
   ```

3. **Install dependencies & run:**
   ```bash
   npm install
   npm run dev
   ```

4. **Run automated tests (Assignments 12 & 13) or production build:**
   ```bash
   npm test
   npm run build
   ```

---

## 🛠 Tech Stack

- **Core:** React 18, JavaScript (ES6+), Vite 6
- **State Management:** Redux Toolkit (`configureStore`, `createSlice`, `createAsyncThunk`, `createEntityAdapter`, `createSelector`, custom middleware), Context API, `useReducer`
- **Routing:** React Router v6 (with `vercel.json` SPA rewrites where needed)
- **UI & Charts:** CSS3, Material UI (`@mui/material`), Lucide Icons, Recharts
- **Testing & Hosting:** Vitest, GitHub, Vercel
