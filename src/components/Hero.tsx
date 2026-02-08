import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Grow Your Business with TechCorp
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-blue-100">
          Innovative solutions for the modern enterprise
        </p>
        <button className="bg-white text-blue-700 font-semibold py-4 px-8 rounded-lg hover:bg-blue-50 transition-colors duration-300 text-lg shadow-lg hover:shadow-xl">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;
