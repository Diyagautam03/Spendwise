# 📊 SpendWise - Expense Tracker Application  

![License](https://img.shields.io/badge/license-MIT-green) ![Node.js](https://img.shields.io/badge/Backend-Node.js-blue) ![React](https://img.shields.io/badge/Frontend-React-orange) ![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)  

**SpendWise** is a modern full-stack expense tracker application built with **React (frontend)** and **Node.js/Express (backend)**. It empowers users to track income and expenses, visualize financial trends through charts, and manage transactions efficiently.  

## 🚀 Features  

- 🔐 **Authentication & Security** – JWT-based auth, encrypted passwords, secure file uploads  
- 💸 **Transaction Management** – Add, view, and delete income & expense entries  
- 📊 **Interactive Dashboards** – Visualize data with bar, line, and pie charts  
- 🎨 **Modern UI/UX** – Responsive design, toast notifications, loading states  
- 🌙 **Theming** – Supports dark mode for better accessibility  
- ⚡ **Real-Time Updates** – Seamless and dynamic UI updates  

---

## 🏗️ Project Structure  

### 🔹 Backend (Node.js + Express + MongoDB)  
- **`server.js`** → Main entry point, middleware, routes, DB connection  
- **Controllers** → Handle business logic: `authController`, `dashboardController`, `incomeController`, `expenseController`  
- **Models** → `User`, `Income`, `Expense` schemas with Mongoose  
- **Middleware** → JWT authentication & file upload handling  

### 🔹 Frontend (React + Vite + Tailwind)  
- **Authentication** → `Login`, `SignUp`, `AuthLayout`  
- **Dashboard** → `Home`, `Income`, `Expense`  
- **Charts** → `CustomBarChart`, `CustomPieChart`, `CustomLineChart`  
- **Utilities** → `TransactionInfoCard`, `InfoCard`  
- **Context/Hooks** → `UserContext`, `useUserAuth`  

---

## 🛠️ Tech Stack  

**Frontend:**  
- ⚛️ React (Vite)  
- 🎨 Tailwind CSS  
- 📈 Recharts  
- 🔄 Axios  

**Backend:**  
- 🌐 Node.js / Express  
- 🗄️ MongoDB + Mongoose  
- 🔑 JWT Authentication  
- 📂 Multer (file uploads)  

---

## 🔐 Security Highlights  

- JWT-based authentication  
- Password hashing & encryption  
- Route protection with middleware  
- Input validation & error handling  
- Secure file uploads (Multer)  

---

## 📊 Data Visualization  

- 📉 **Line Charts** – Trends & history  
- 📊 **Bar Charts** – Monthly transaction breakdown  
- 🥧 **Pie Charts** – Expense vs Income distribution  
- 📌 Custom tooltips, legends, and responsive layouts  

---

## 🧩 Future Roadmap  

- [ ] Export transactions as CSV/PDF  
- [ ] Budget tracking & reminders  
- [ ] Recurring transactions  
- [ ] Multi-currency support  
- [ ] Transaction filtering & search  
- [ ] Data analytics & insights

---

## ⚡ Getting Started  

### 🔹 Prerequisites  
- Node.js & npm  
- MongoDB installed or cloud instance (MongoDB Atlas)  

### 🔹 Installation  

```bash
# Clone the repository
git clone https://github.com/your-username/spendwise.git

# Backend setup
cd spendwise/backend
npm install
npm start

# Frontend setup
cd ../frontend
npm install
npm run dev
```

## 🔹 Environment Variables

Create a `.env` file in `backend/` with:
```env
PORT=3000
MONGO_URL=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Create a `.env` file in `frontend/` with:
```env
VITE_BACKEND_URL=http://localhost:3000
```
