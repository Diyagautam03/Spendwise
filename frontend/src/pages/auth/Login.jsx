import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Input from './Input';
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axios';
import { API_PATHS } from '../../utils/api';
import { UserContext } from '../../context/UserContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { updateUser } = useContext(UserContext);

  const handleLogin = async e => {
    e.preventDefault();
    console.log(email);
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (!password) {
      setError('Please enter a valid password');
      return;
    }
    setError('');

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const { token, user } = response.data;
      if (token) {
        localStorage.setItem('token', token);
        updateUser(user);
        navigate('/dashboard');
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError('Something went wrong. Please try again later');
      }
    }
  };

  return (
    <AuthLayout>
      <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center ">
        <h3 className="text-4xl font-semibold text-white">Welcome Back</h3>
        <p className="text-sm text-white mt-[5px] mb-6">
          Please enter your details to login
        </p>

        <form onSubmit={handleLogin}>
          <Input
            value={email}
            onChange={e => setEmail(e.target.value)}
            label="Email Address"
            placeholder="Enter your email"
            type="text"
          />

          <Input
            value={password}
            onChange={e => setPassword(e.target.value)}
            label="Password"
            placeholder="Enter your password"
            type="password"
          />
          {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
          <button type="submit" className={'btn-primary'}>
            Login
          </button>
          <p className="text-[13px] font-semibold text-white mt-2">
            Don't have an account?{' '}
            <Link
              className="font-semibold bg-gradient-to-r from-emerald-200 via-indigo-300 to-pink-200 bg-clip-text text-transparent underline"
              to="/signup"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
