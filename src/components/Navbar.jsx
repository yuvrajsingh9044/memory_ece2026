import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold text-purple-700">ECE 2022–26</h1>
        <div className="space-x-4 hidden md:flex">
          <Link to="/" className="text-sm text-gray-700 hover:text-purple-600">Home</Link>
          <Link to="/memories" className="text-sm text-gray-700 hover:text-purple-600">Memories</Link>
          <Link to="/students" className="text-sm text-gray-700 hover:text-purple-600">Students</Link>
          <Link to="/faculty" className="text-sm text-gray-700 hover:text-purple-600">Faculty</Link>
          <Link to="/footprints" className="text-sm text-gray-700 hover:text-purple-600">Footprints</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
