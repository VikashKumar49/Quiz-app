
export default function ResultCard({ score, total, answers, onRestart }) {
  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-lg mx-4 sm:mx-6 md:mx-0">
      {/* Title */}
      <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">
        Quiz Finished!
      </h2>

      {/* Score */}
      <p className="text-center text-lg mb-2">
        You scored <span className="font-semibold">{score}</span> out of {total}
      </p>
      <p className="text-center text-green-600 font-medium mb-6">
        🏆 High Score: {score}
      </p>

      {/* Answer list */}
      <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
        {answers.map((answer, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg ${
              answer.isCorrect ? "bg-green-100" : "bg-red-100"
            }`}
          >
            <p className="font-semibold">{answer.question}</p>
            <p>
              <span className="font-medium">Your answer:</span> {answer.userAnswer}
            </p>
            <p>
              <span className="font-medium">Correct answer:</span>{" "}
              {answer.correctAnswer}
            </p>
          </div>
        ))}
      </div>

      {/* Restart button */}
      <div className="mt-6 text-center">
        <button
          onClick={onRestart}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition w-full sm:w-auto"
        >
          Restart Quiz
        </button>
      </div>
    </div>
  );
}
