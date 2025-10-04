import React from 'react';

const BurgerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15m15 4.5h-15m15-9h-15" transform="rotate(90 12 12) scale(0.8)" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75C6.75 5.645 7.645 4.75 8.75 4.75h6.5c1.105 0 2 0.895 2 2v10.5c0 1.105-0.895 2-2 2h-6.5c-1.105 0-2-0.895-2-2V6.75z" />
  </svg>
);

export default BurgerIcon;
