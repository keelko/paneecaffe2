import React from 'react';

const PickupIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.25m11.25 0H21.75m-16.5 0V11.625c0-1.02.512-1.948 1.354-2.514l8.25-4.875a1.875 1.875 0 0 1 2.292 0l8.25 4.875c.842.466 1.354 1.394 1.354 2.514V21m-16.5 0h16.5" />
  </svg>
);

export default PickupIcon;
