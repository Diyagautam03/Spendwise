import { useContext, useEffect } from 'react';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axios';
import { API_PATHS } from '../utils/api';

export const useUserAuth = () => {
  const { user, updateUser, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  let isMounted = true;

  useEffect(() => {
    if (user) return;

    const fetchUserInfo = async () => {
      try {
        if (!isMounted) return;

        const response = await axiosInstance.get(API_PATHS.AUTH.GET_USER_INFO);

        if (response.data) {
          updateUser(response.data.user);
          console.log(response.data);
        }
      } catch (error) {
        console.error('Failed to fetch user data', error);
        if (isMounted) {
          clearUser();
          navigate('/login');
        }
      }
    };

    fetchUserInfo();

    return () => {
      isMounted = false;
    };
  }, []);
};
