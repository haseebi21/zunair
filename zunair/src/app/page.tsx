// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-blue-500">3D Game Store</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Humari company aapko latest aur high-quality <span className="text-blue-400">3D Games</span> provide karti hai.  
          Buy karein adventure, action, racing aur simulation games ek hi jagah se.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition">
          Buy Now
        </button>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">Action Games</h2>
          <p className="text-gray-300">
            Fast-paced aur thrilling action games jo aapko ek naye world mein le jati hain.
          </p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">Racing Games</h2>
          <p className="text-gray-300">
            High-speed racing aur realistic graphics jo har gamer ka dream hota hai.
          </p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-400 mb-3">Simulation Games</h2>
          <p className="text-gray-300">
            Real-life experiences ke saath ultimate gaming jo aapko ek naya safar karati hai.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} 3D Game Store. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
