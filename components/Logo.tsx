
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  // Add animation class to the passed className
  const animationClass = "animate-pulse-slow";
  const finalClassName = [className, animationClass].filter(Boolean).join(' ');

  return (
    <img 
      src="https://i.imgur.com/Z5jlL8Y.png" 
      alt="Pane & Caffè Logo" 
      className={finalClassName}
    />
  );
};

export default Logo;