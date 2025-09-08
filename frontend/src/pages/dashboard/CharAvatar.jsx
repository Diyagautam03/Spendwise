import React from 'react';
import { getInitials } from '../../utils/helper';

const CharAvatar = ({ fullName, width, height, style }) => {
  return (
    <div
      className={`${width} ${height} ${style || ''} flex items-center justify-center rounded-full font-medium bg-primary/90`}
    >
      {getInitials(fullName || '')}
    </div>
  );
};

export default CharAvatar;
