import React from "react";

const QuestionCard = ({ question, options, selected, onSelect }) => {
  return (
    <div className="p-6 rounded-xl border shadow-md bg-gray-50">
      <h3 className="text-lg font-semibold mb-4">{question}</h3>
      <div className="flex flex-col gap-3">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => onSelect(opt)}
            className={`px-4 py-2 rounded-lg border transition duration-200 font-medium
              ${
                selected === opt
                  ? "bg-blue-500 text-white border-blue-600"
                  : "bg-white hover:bg-blue-100"
              }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
