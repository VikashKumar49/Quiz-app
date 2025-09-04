import React, { useState } from "react";

const LandingPage = ({ onStart }) => {
  const [difficulty, setDifficulty] = useState("easy");

  const handleStart = () => {
    onStart(difficulty);
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-2xl shadow-lg p-8 w-full max-w-md text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-6">
          🎉 Welcome to Quiz App
        </h1>
        <p className="mb-6 text-base sm:text-lg">
          Select difficulty level to begin:
        </p>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="p-3 w-full border border-gray-300 dark:border-gray-600 rounded-lg mb-6 focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
        >
          <option value="easy">🟢 Easy</option>
          <option value="medium">🟡 Medium</option>
          <option value="hard">🔴 Hard</option>
        </select>

        <button
          onClick={handleStart}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition duration-300 shadow-md"
        >
          🚀 Start Quiz
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
