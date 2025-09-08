import React, { useRef, useState } from 'react';
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu';

const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleChange = e => {
    setImage(e.target.files[0]);
    // console.log(e.target.files);
    // console.log(e.target.files[0]);
    const previewUrl = URL.createObjectURL(e.target.files[0]);
    setPreviewUrl(previewUrl);
    inputRef.current.value = null;
  };

  const handleRemove = () => {
    setImage(null);
    setPreviewUrl(null);
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleChange}
        className="hidden"
      />

      {!image ? (
        <div className="w-20 h-20 rounded-full flex justify-center items-center bg-gray-60000 border-[1px] border-gray-400 relative">
          <LuUser className="text-4xl text-white" />
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center cursor-pointer bg-gradient-to-r from-emerald-200 via-indigo-300 to-pink-200  text-gray-600 rounded-full absolute -bottom-1 -right-1"
            onClick={onChooseFile}
          >
            <LuUpload />
          </button>
        </div>
      ) : (
        <div className="relative">
          <img
            src={previewUrl}
            alt="profile"
            className="w-24 h-24 rounded-full object-cover"
          />

          <button
            type="button"
            className=" w-8 h-8 flex items-center justify-center bg-red-500 cursor-pointer text-white rounded-full absolute -bottom-1 -right-1"
            onClick={handleRemove}
          >
            <LuTrash />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilePhotoSelector;
