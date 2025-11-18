
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?random=1&grayscale&blur=2')" }}
      >
        <div className="absolute inset-0 bg-brand-dark bg-opacity-70"></div>
      </div>
      
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-brand-dark via-transparent to-brand-dark z-10"></div>
      
      <div className="relative z-20 px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight">
          <span className="block">Upgrade Your Home.</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-teal">
            Elevate Your Life.
          </span>
        </h1>
        <p className="mt-6 max-w-lg mx-auto text-lg md:text-xl text-gray-300">
          Seamlessly transition your home into a smart ecosystem. We provide professional smart device installation and support across Pakistan.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#booking" className="w-full sm:w-auto bg-brand-blue text-white font-bold py-3 px-8 rounded-full text-lg hover:scale-105 transform transition-all duration-300 shadow-lg shadow-brand-blue/40">
            Book Installation
          </a>
          <a href="#services" className="w-full sm:w-auto bg-transparent border-2 border-brand-teal text-brand-teal font-bold py-3 px-8 rounded-full text-lg hover:bg-brand-teal hover:text-white transform transition-all duration-300">
            Explore Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
