import React from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import Input from './Input';
import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateEmail } from '../../utils/helper';
import ProfilePhotoSelector from './ProfilePhotoSelector';
import axiosInstance from '../../utils/axios';
import { API_PATHS } from '../../utils/api';
import { UserContext } from '../../context/UserContext';
import { uploadImage } from '../../utils/uploadImage';

const SignUp = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSignUp = async e => {
    e.preventDefault();

    let profileImageUrl = '';
    // console.log(email);
    if (!fullName) {
      setError('Please enter a valid full name');
      return;
    }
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
      if (profilePic) {
        const imgUploadResponse = await uploadImage(profilePic);
        // console.log(imgUploadResponse);
        profileImageUrl = imgUploadResponse.imageUrl || '';
      }

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName,
        email,
        password,
        profileImageUrl,
      });
      console.log(response);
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
      <div className="lg:w-[100%] h-auto md:h-full mt-10 flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-white">Create an Account</h3>

        <form onSubmit={handleSignUp}>
          <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <Input
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              label="Full Name"
              placeholder="Enter your full name"
              type="text"
            />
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
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" className="btn-primary ">
            signup
          </button>
          <p className="text-[13px] font-semibold text-white mt-2">
            Already have an account?{' '}
            <Link
              className="font-semibold bg-gradient-to-r from-emerald-200 via-indigo-300 to-pink-200 bg-clip-text text-transparent underline"
              to="/login"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
