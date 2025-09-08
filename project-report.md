# Expense Tracker Application - (Name : SpendWise)

## Project Overview

This is a full-stack expense tracking application built with React (frontend) and Node.js/Express (backend). The application allows users to track their income and expenses, visualize their financial data through various charts, and manage their transactions effectively.

## Backend Structure

### Server Configuration (`server.js`)

- Main entry point for the backend application
- Configures Express server with CORS, middleware, and route handlers
- Sets up database connection and static file serving
- Defines API endpoints for authentication, income, expense, and dashboard data

### Authentication (`authController.js`)

- Handles user registration, login, and user information retrieval
- Implements JWT-based authentication
- Manages user profile data including profile images
- Validates user input and handles error responses

### Dashboard Controller (`dashboardController.js`)

- Aggregates financial data for the dashboard view
- Calculates total income, expenses, and balance
- Retrieves transaction history for the last 30/60 days
- Provides data for various charts and visualizations

### Income Controller (`incomeController.js`)

- Manages income-related operations (add, get, delete)
- Validates income transaction data
- Associates income entries with user accounts
- Handles error cases and responses

### Expense Controller (`expenseController.js`)

- Manages expense-related operations (add, get, delete)
- Validates expense transaction data
- Associates expense entries with user accounts
- Handles error cases and responses

### Models

#### User Model (`user.js`)

- Defines user schema with fields for:
  - Full name
  - Email (unique)
  - Password
  - Profile image URL
  - Timestamps

#### Income Model (`income.js`)

- Defines income transaction schema with fields for:
  - User ID (reference)
  - Income source
  - Amount
  - Date
  - Icon
  - Timestamps

#### Expense Model (`expense.js`)

- Defines expense transaction schema with fields for:
  - User ID (reference)
  - Category
  - Amount
  - Date
  - Icon
  - Timestamps

### Middleware

#### Authentication Middleware (`authMiddleware.js`)

- Verifies JWT tokens
- Handles token expiration
- Protects routes requiring authentication
- Manages user session validation

#### Upload Middleware (`uploadMiddleware.js`)

- Handles file uploads using Multer
- Configures storage for profile images
- Validates file types (images only)
- Manages file naming and storage

## Frontend Structure

### Authentication Components

#### Login (`Login.jsx`)

- Handles user login functionality
- Form validation for email and password
- Error handling and display
- Navigation after successful login

#### SignUp (`SignUp.jsx`)

- Manages user registration
- Handles profile image upload
- Form validation for all fields
- Error handling and display

#### AuthLayout (`AuthLayout.jsx`)

- Common layout for authentication pages
- Responsive design with split view
- Background image and styling
- Stats information display

### Dashboard Components

#### Home (`Home.jsx`)

- Main dashboard view
- Displays financial overview
- Shows recent transactions
- Integrates various charts and statistics

#### Income (`Income.jsx`)

- Manages income transactions
- Add/delete income entries
- Displays income history
- Visualizes income data

#### Expense (`Expense.jsx`)

- Manages expense transactions
- Add/delete expense entries
- Displays expense history
- Visualizes expense data

### Chart Components

#### CustomBarChart (`CustomBarChart.jsx`)

- Displays bar charts for financial data
- Customizable colors and styling
- Interactive tooltips
- Responsive design

#### CustomPieChart (`CustomPiechart.jsx`)

- Displays pie charts for financial distribution
- Customizable colors and labels
- Interactive legend
- Responsive design

#### CustomLineChart (`CustomLineChart.jsx`)

- Displays line charts for trend analysis
- Customizable styling
- Interactive tooltips
- Responsive design

### Utility Components

#### TransactionInfoCard (`TransactionInfoCard.jsx`)

- Displays individual transaction details
- Shows amount, date, and category
- Handles delete operations
- Conditional styling based on transaction type

#### InfoCard (`InfoCard.jsx`)

- Displays summary information
- Customizable icons and colors
- Responsive design
- Used for dashboard statistics

### Context and Hooks

#### UserContext (`UserContext.jsx`)

- Manages global user state
- Handles user authentication state
- Provides user data to components
- Manages user session

#### useUserAuth (`useUserAuth.jsx`)

- Custom hook for authentication
- Handles user session management
- Manages protected routes
- Handles authentication errors

## Technical Stack

### Backend

- Node.js/Express
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads
- CORS for cross-origin requests

### Frontend

- React with Vite
- React Router for navigation
- Recharts for data visualization
- Tailwind CSS for styling
- Axios for API requests
- React Hot Toast for notifications

## Security Features

- JWT-based authentication
- Password encryption
- Protected routes
- Input validation
- Error handling
- Secure file uploads

## UI/UX Features

- Responsive design
- Interactive charts
- Real-time updates
- Toast notifications
- Loading states
- Error feedback
- Modern gradient styling
- Dark theme support

## Data Visualization

- Bar charts for transaction history
- Pie charts for financial distribution
- Line charts for trend analysis
- Custom tooltips and legends
- Responsive chart layouts

## Future Improvements

1. Add data export functionality
2. Implement budget tracking
3. Add recurring transactions
4. Implement data backup
5. Add multi-currency support
6. Implement category management
7. Add transaction search and filtering
8. Implement data analytics
