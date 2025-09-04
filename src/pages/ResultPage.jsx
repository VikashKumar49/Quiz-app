
import React, { useEffect, useState } from "react";

const ResultPage = ({ score, total, answers, questions, onRestart }) => {
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const storedHighScore = localStorage.getItem("quizHighScore") || 0;
    const newHighScore = Math.max(score, storedHighScore);
    setHighScore(newHighScore);
    localStorage.setItem("quizHighScore", newHighScore);
  }, [score]);

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-2xl text-center">
        {/* Title */}
        <h1 className="text-3xl font-bold mb-4 text-blue-700">
          Quiz Finished!
        </h1>

        {/* Score */}
        <p className="text-lg mb-2">
          You scored <span className="font-semibold">{score}</span> out of {total}
        </p>
        <p className="text-md mb-6 text-green-600 font-medium">
          🏆 High Score: {highScore}
        </p>

        {/* Answers */}
        <div className="text-left mb-6 max-h-80 overflow-y-auto space-y-3 pr-2">
          {questions.map((q, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg ${
                answers[idx] === q.answer ? "bg-green-100" : "bg-red-100"
              }`}
            >
              <p className="font-semibold mb-1">{q.question}</p>
              <p className="text-sm">
                <span className="font-medium">Your answer:</span>{" "}
                {answers[idx] || "Not answered"}
              </p>
              <p className="text-sm">
                <span className="font-medium">Correct answer:</span> {q.answer}
              </p>
            </div>
          ))}
        </div>

        {/* Restart Button */}
        <button
          onClick={onRestart}
          className="w-full sm:w-auto px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow transition"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
};

export default ResultPage;
