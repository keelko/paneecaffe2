import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-64 md:h-80 w-full overflow-hidden shadow-lg">
      <div
        className="absolute inset-0 bg-cover bg-center animate-ken-burns"
        style={{ backgroundImage: "url('https://i.imgur.com/Z9SaWnl.png')" }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative h-full flex flex-col justify-center items-center text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg animate-pulse-slow">Pane & Caffè</h1>
      </div>
    </div>
  );
};

export default Hero;