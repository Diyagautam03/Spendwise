import React from 'react';
import { LuTrendingUpDown } from 'react-icons/lu';
const AuthLayout = ({ children }) => {
  return (
    <div className="flex">
      <div className="w-screen h-screen md:w-[50vw] px-12 pt-8 pb-12 shadow-2xl">
        <h6 className="w-fit text-5xl font-semibold bg-gradient-to-r from-emerald-200 via-indigo-300 to-pink-200 bg-clip-text text-transparent">
          SpendWise
        </h6>
        <StatsInfoCard
          icon={<LuTrendingUpDown />}
          label="Track you expenses"
          value="10,000"
          color="bg-emerald-300"
        />
        <div className="flex h-full items-end  pb-12">
          <div className="h-fit w-full">{children}</div>
        </div>
      </div>
      <div className="hidden md:block w-[50vw] h-screen -z-10  bg-auth-bg-img bg-cover bg-no-repeat bg-center overflow-hidden relative">
        <div className="w-48 h-48 rounded-[40px] absolute -top-7 -left-5 blur-2xl"></div>
        {/* <div className='w-48 h-48 rounded-[40px]  bg-gradient-to-r from-violet-500 to-purple-500  absolute top-30 -right-10 blur-2xl '></div> */}
        <div className="w-48 h-48 rounded-[40px] absolute -bottom-7 -right-5 blur-xl  "></div>
        <div className="flex justify-center"></div>
        <img
          src="/background.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default AuthLayout;

const StatsInfoCard = ({ icon, label, value, color }) => {
  return (
    <div className="my-8 flex gap-6 bg-gradient-to-r from-emerald-200 via-indigo-300 to-pink-200 p-4 rounded-lg absolute drop-shadow-lg shadow-indigo-400 w-130 content-center items-center">
      <div
        className={`w-12 h-12 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-xl`}
      >
        {icon}
      </div>
      <div>
        <h6 className="text-xs text-gray-800">{label}</h6>
        <span className="text-[20px] text-gray-700 font-semibold">
          ₹{value}
        </span>
      </div>
    </div>
  );
};
