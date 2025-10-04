import React from 'react';

const MenuIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75h7.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75h7.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 9.75h7.5" />
    <rect x="3" y="8.25" width="10.5" height="9" rx="1.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75V17.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M18.75 6.75V17.25" />
  </svg>
);

export default MenuIcon;
