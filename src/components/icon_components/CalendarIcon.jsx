/* eslint-disable max-len */
/* eslint-disable react/jsx-props-no-spreading */
import React from 'react';

const CalendarIcon = (props) => {
  const color = props.active ? props.strokeColor : props.color;

  return (
    <svg
      width="2vw"
      height="2vw"
      viewBox="0 0 34 34"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M1 29.132V7.268a4 4 0 014-4h.177v3.387a3.417 3.417 0 006.835 0V3.268h6.455v3.387a3.418 3.418 0 006.835 0V3.268h.557a4 4 0 014 4v21.864a4 4 0 01-4 4H5a4 4 0 01-4-4z"
        stroke={props.strokecolor}
        strokeWidth={2}
        fill="none"
        transform="translate(1.5, 0)"
      />
      <path
        d="M7.835 6.667V1.759a.76.76 0 011.519 0v4.908a.76.76 0 11-1.519 0zM21.125 6.667V1.759a.76.76 0 111.52 0v4.908a.76.76 0 11-1.52 0z"
        stroke={props.strokecolor}
        fill={color}
        transform="translate(1.5, 0)"
      />
      <path
        d="M29.86 13.853H1V7.445a4.177 4.177 0 014.177-4.177v3.447a3.357 3.357 0 006.715 0V3.268h6.575v3.387a3.418 3.418 0 006.835 0V3.268a4.557 4.557 0 014.557 4.557v6.028z"
        stroke={props.strokecolor}
        strokeWidth={2}
        fill={color}
        transform="translate(1.5, 0)"
      />
      <path
        d="M11.14 18.389a.76.76 0 001.518 0 .759.759 0 00-1.518 0zM11.14 23.466a.76.76 0 001.518 0 .759.759 0 00-1.518 0zM4.49 23.466a.759.759 0 001.518 0 .759.759 0 00-1.519 0zM17.575 23.466a.759.759 0 001.518 0 .759.759 0 00-1.518 0zM17.575 28.677a.759.759 0 001.518 0 .759.759 0 00-1.518 0zM24.009 23.466a.759.759 0 001.519 0 .759.759 0 00-1.519 0zM11.14 28.544a.76.76 0 001.518 0 .759.759 0 00-1.518 0zM4.49 28.544a.759.759 0 001.518 0 .759.759 0 00-1.519 0zM17.575 18.389a.759.759 0 001.518 0 .759.759 0 00-1.518 0zM24.009 18.389a.759.759 0 001.519 0 .759.759 0 00-1.519 0z"
        fill={props.strokecolor}
        stroke={props.strokecolor}
        strokeWidth={2}
        transform="translate(1.5, 0)"
      />
    </svg>
  );
};

export default CalendarIcon;
