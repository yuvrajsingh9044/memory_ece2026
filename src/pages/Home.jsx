import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleEnter = () => {
    const audio = new Audio("/music.mp3");
    audio.play();
    navigate("/memories");
  };

  return (
    <div className="font-sans text-gray-800 min-h-screen bg-white">
      {/* Welcome Overlay */}
      <div className="fixed inset-0 flex items-center justify-center bg-white z-40">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Welcome to ECE 2022-26 Memories 🎓
          </h1>
          <button
            onClick={handleEnter}
            className="px-6 py-3 bg-gradient-to-r from-purple-400 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform"
          >
            Click to Enter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;