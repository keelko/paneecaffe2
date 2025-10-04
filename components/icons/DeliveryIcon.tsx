import React from 'react';

const DeliveryIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}>
    <path d="M15.964 3.964a1.5 1.5 0 0 1 2.122 0l2.828 2.828a1.5 1.5 0 0 1 0 2.122L13.5 16.328a1.5 1.5 0 0 1-2.122 0L3.964 8.914a1.5 1.5 0 0 1 0-2.122l2.828-2.828a1.5 1.5 0 0 1 2.122 0L12 6.879l3.964-2.915Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    <circle cx="7.5" cy="18.5" r="2.5" />
    <circle cx="16.5" cy="18.5" r="2.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 18.5h4" />
  </svg>
);

export default DeliveryIcon;
