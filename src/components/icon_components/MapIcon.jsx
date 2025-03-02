/* eslint-disable max-len */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';

const MapIcon = (props) => {
//   const color = props.active ? props.strokeColor : props.color;
  const heightValue = '2.2vw';
  const widthValue = '2.61vw';

  return (
    <svg
      width={widthValue}
      height={heightValue}
      viewBox="0 0 45 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M30 11l6.5 12.5 7-12.5c1.5-3.5 0-10-7-10s-8 6.5-6.5 10z"
        fill="#333"
        stroke="#333"
      />
      <path
        d="M14 22.5L8.5 17l-7 14.5 9.5 5m3-14l-3 14m3-14l8.5-5M11 36.5L22.5 31m0-13.5V31m0-13.5l8.5 5M22.5 31L34 36.5m0 0l-3-14m3 14l8.633-4.544a1 1 0 00.429-1.332L40 24.5m-9-2l1.5-1"
        stroke="#333"
        strokeWidth={2}
        strokeLinecap="round"
      />
      <circle cx={36.5} cy={8.5} r={4.5} fill="#E8EFF5" />
    </svg>
  );
};

export default MapIcon;
