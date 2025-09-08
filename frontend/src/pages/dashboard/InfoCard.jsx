import React from 'react';

function InfoCard({ title, value, icon, color }) {
  return (
    <div className="flex gap-6  p-6 rounded-2xl shadow-lg bg-primary">
      <div
        className={`w-14 h-14 flex items-center justify-center text-[26px] text-primary ${color} rounded-full drop-shadow-xl`}
      >
        {icon}
      </div>
      <div>
        <h6 className="text-s mb-1">{title}</h6>
        <span className="text-[22px] ">₹{value}</span>
      </div>
    </div>
  );
}

export default InfoCard;
