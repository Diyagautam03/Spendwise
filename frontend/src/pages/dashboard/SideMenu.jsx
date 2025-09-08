import React from 'react';
import { SIDE_MENU_DATA } from '../../utils/data';
import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import CharAvatar from './CharAvatar';

const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleClick = path => {
    if (path === 'logout') {
      handleLogout();
      return;
    }
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.clear();
    clearUser();
    navigate('/login');
  };

  return (
    <div className="w-64 h-[calc(100vh-61px)] bg-primary/70 backdrop-blur-[24px] p-5 sticky top-[60px] z-2  ">
      <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-5">
        {user?.profileImageUrl ? (
          //It safely checks user.profileImageUrl only if user is not null or undefined.
          <img
            src={user?.profileImageUrl || ''}
            alt="profile"
            className="w-20 h-20 bg-primary/90 rounded-full"
          />
        ) : (
          <CharAvatar
            fullName={user?.fullName || ''}
            width="w-20"
            height="h-20"
            style="text-xl"
          />
        )}
        <h1 className="font-bold text-2xl capitalize text-secondary/60">
          {user?.fullName || ''}
        </h1>
      </div>
      {SIDE_MENU_DATA.map((item, index) => (
        <button
          key={`menu_${index}`}
          className={`cursor-pointer w-full flex items-center gap-4 text-[15px] ${
            activeMenu == item.label ? 'text-white bg-secondary/10' : ''
          } py-3 px-6 rounded-lg mb-3`}
          onClick={() => handleClick(item.path)}
        >
          <item.icon className="text-xl" />
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default SideMenu;
