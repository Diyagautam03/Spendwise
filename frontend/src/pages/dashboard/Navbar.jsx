import React, { useState ,useContext } from 'react';
import SideMenu from './SideMenu';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import { ModeContext } from '../../context/ModeContext';

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const {mode,toggleMode,toggleTheme} = useContext(ModeContext);

  const handleClick = () => {
    toggleMode();
    toggleTheme();
  };
 
  return (
    <div className="flex gap-5 bg-primary/70 backdrop-blur-[24px] py-4 px-7 top-0 sticky z-50">
      <button
        className="block lg:hidden text-black"
        onClick={() => {
          setOpenSideMenu(!openSideMenu);
        }}
      >
        {openSideMenu ? (
          <HiOutlineX className="text-2xl" />
        ) : (
          <HiOutlineMenu className="text-2xl" />
        )}
      </button>
      <div className="flex justify-between items-center w-full">
        <h2 className="text-2xl font-medium gradient-text">SpendWise</h2>
        {openSideMenu && (
          <div className="fixed top-[61px] -ml-4 bg-primary">
            <SideMenu activeMenu={activeMenu} />
          </div>
        )}
    <button onClick={handleClick}>{mode}</button>
      </div>
    </div>
  );
};

export default Navbar;
