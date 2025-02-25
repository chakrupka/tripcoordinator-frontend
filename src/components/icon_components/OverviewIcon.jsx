/* eslint-disable max-len */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';

const OverviewIcon = (props) => {
//   const color = props.active ? props.strokeColor : props.color;
  const widthValue = '2.2vw';
  const heightValue = '2.72vw';

  return (
    <svg
      width={widthValue}
      height={heightValue}
      viewBox="0 0 44 35"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M4.18 12.297l16.065 7.846a4 4 0 003.51 0l16.065-7.846c1.497-.73 1.497-2.863 0-3.594L22.878.429a2 2 0 00-1.756 0L4.18 8.703c-1.497.73-1.497 2.863 0 3.594z"
        fill={props.color}
      />
      <path
        d="M5.321 20.16l14.89 7.446a4 4 0 003.578 0l14.89-7.445a2 2 0 001.078-2.118L39.5 16.5 22 25 4.5 16.5l-.257 1.543A2 2 0 005.32 20.16z"
        fill={props.color}
      />
      <path
        d="M5.321 26.66l14.89 7.446a4 4 0 003.578 0l14.89-7.445a2 2 0 001.078-2.118L39.5 23 22 31.5 4.5 23l-.257 1.543A2 2 0 005.32 26.66z"
        fill={props.color}
      />
    </svg>
  );
};

export default OverviewIcon;
