import React from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useState } from 'react';

const Input = ({ value, onChange, label, placeholder, type, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div>
      <label className="text-[13px] font-semibold text-white">{label}</label>
      <div className="input-box">
        <input
          type={
            type == 'password' ? (showPassword ? 'text' : 'password') : type
          }
          value={value}
          onChange={e => onChange(e)}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none"
          {...props}
        />
        {type === 'password' && (
          <>
            {showPassword ? (
              <FaEye
                size={22}
                className="text-primary cursor-pointer"
                onClick={toggleShowPassword}
              />
            ) : (
              <FaEyeSlash
                size={22}
                className="text-slate-400 cursor-pointer"
                onClick={toggleShowPassword}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Input;
