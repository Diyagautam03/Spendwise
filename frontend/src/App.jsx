import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Login from './pages/auth/Login';
import SignUp from './pages/auth/SignUp';
import Home from './pages/dashboard/Home';
import Income from './pages/dashboard/Income';
import Expense from './pages/dashboard/Expense';
import UserProvider from './context/UserContext';
import ThemeProvider from './context/ModeContext';

const App = () => {
  return (
    <UserProvider>
      <ThemeProvider>
        <div>
          <Router>
            <Routes>
              <Route path="/" element={<Root />} />
              <Route path="/login" exact element={<Login />} />
              <Route path="/signup" exact element={<SignUp />} />
              <Route path="/dashboard" exact element={<Home />} />
              <Route path="/income" exact element={<Income />} />
              <Route path="/expense" exact element={<Expense />} />
            </Routes>
          </Router>
        </div>
        <Toaster
          toastOptions={{
            className: 'toast-container',
            style: {
              fontSize: '13px',
            },
          }}
        />
      </ThemeProvider>
    </UserProvider>
  );
};

export default App;

const Root = () => {
  //check if token exists in local storage
  const isAuthenticated = localStorage.getItem('token');
  //redirect to dashboard if authenticated,otherwise redirect to login
  return isAuthenticated ? (
    <Navigate to="/dashboard" />
  ) : (
    <Navigate to="/login" />
  );
};
