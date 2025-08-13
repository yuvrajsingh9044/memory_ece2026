import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center h-screen text-center px-6 bg-gray-100">
      <div className="text-6xl mb-4">😵</div>
      <h1 className="text-3xl font-bold mb-2">404<br /> Lost in the memories?</h1>
      <p className="mb-4 text-gray-600">
        This page doesn't exist — maybe it graduated early. 😅
      </p>

      <button
        onClick={() => navigate("/")}
        className="px-5 py-2 bg-black text-white rounded hover:bg-gray-800"
      >
        Take Me Home
      </button>

      <p className="text-sm text-gray-500 mt-6">
        If you’re stuck, contact the admin:
      </p>

      <div className="mt-2 flex items-center gap-4 justify-center">
        {/* LinkedIn Icon */}
        <a
          href="https://www.linkedin.com/in/yuvrajsingh001"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <svg
            className="w-6 h-6 text-blue-600 hover:scale-110 transition-transform"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M19 0h-14c-2.761 0-5 2.239-5 
            5v14c0 2.761 2.239 5 5 5h14c2.761 
            0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 
            19h-3v-10h3v10zm-1.5-11.268c-.966 
            0-1.75-.78-1.75-1.732s.784-1.732 
            1.75-1.732 1.75.78 1.75 1.732-.784 
            1.732-1.75 1.732zm13.5 
            11.268h-3v-5.604c0-1.337-.026-3.059-1.865-3.059-1.865 
            0-2.151 1.454-2.151 2.957v5.706h-3v-10h2.884v1.367h.041c.402-.762 
            1.381-1.565 2.841-1.565 3.038 0 3.6 2 3.6 
            4.59v5.608z" />
          </svg>
        </a>

        {/* Email Icon */}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=yuvrajmail9044@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Email"
        >
          <svg
            className="w-6 h-6 text-red-500 hover:scale-110 transition-transform"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M20 4H4c-1.1 0-2 .9-2 
            2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 
            2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 
            5 8-5v2z" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default NotFound;
