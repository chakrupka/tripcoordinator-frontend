/* eslint-disable max-len */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';

const LeaveGroupIcon = (props) => {
//   const color = props.active ? props.strokeColor : props.color;
  const widthValue = '2vw';
  const heightValue = '2.04vw';

  return (
    <svg
      width={widthValue}
      height={heightValue}
      viewBox="0 0 47 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M29.5 21.5H45m0 0l-5.5-6m5.5 6l-5.5 6"
        stroke={props.color}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path d="M22.5 44l-19-3.5" stroke={props.color} />
      <path
        d="M32.748 15a1.5 1.5 0 003 0h-3zM35.5 29a1.5 1.5 0 00-3 0h3zM4 3.5h28.248v-3H4v3zm28.748.5v11h3V4h-3zM24 42h8v-3h-8v3zm11.5-3.5V29h-3v9.5h3zM32 42a3.5 3.5 0 003.5-3.5h-3a.5.5 0 01-.5.5v3zm.248-38.5a.5.5 0 01.5.5h3a3.5 3.5 0 00-3.5-3.5v3z"
        fill={props.color}
      />
      <path
        d="M21.6 45.509l-18-3.682a2 2 0 01-1.6-1.96V4.007a2 2 0 012.443-1.95l18 4.09A2 2 0 0124 8.096V43.55a2 2 0 01-2.4 1.959z"
        stroke={props.color}
        strokeWidth={3}
      />
    </svg>
  );
};

export default LeaveGroupIcon;
