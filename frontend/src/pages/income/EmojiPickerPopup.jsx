import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';
import { LuImage, LuX } from 'react-icons/lu';

const EmojiPickerPopup = ({ icon, onSelect, name }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row items-start gap-5 mb-6">
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <div className="w-12 h-12 flex items-center justify-center text-2xl bg-purple-100 text-primary rounded-full">
          {icon ? (
            <img src={icon} alt="icon" className="w-12 h-12 rounded-full" />
          ) : (
            <LuImage size={22} className="text-primary" />
          )}
        </div>
        <p className="text-sm bg-secondary/10 border border-secondary/20 p-1 px-2 rounded-md">
          {icon ? 'Change Icon' : 'Pick Icon'}
        </p>
      </div>
      {isOpen && (
        <div className="relative">
          <button
            className="w-7 h-7 flex items-center justify-center bg-primary border border-secondary/20 rounded-full absolute -top-2 -right-2 z-10 cursor-pointer"
            onClick={() => setIsOpen(false)}
          >
            <LuX />
          </button>
          <EmojiPicker
            theme="dark"
            open={isOpen}
            onEmojiClick={emoji =>
              onSelect({ target: { name: name, value: emoji?.imageUrl || '' } })
            }
          />
        </div>
      )}
    </div>
  );
};

export default EmojiPickerPopup;
