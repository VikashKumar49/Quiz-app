// import React, { useState, useEffect } from "react";
// import questionsData from "../utils/questions.json";
// import QuestionCard from "../components/QuestionCard";

// const QuizPage = ({ onFinish, difficulty }) => {
//   const [questions, setQuestions] = useState([]);
//   const [currentQ, setCurrentQ] = useState(0);
//   const [answers, setAnswers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [timeLeft, setTimeLeft] = useState(30);

//   useEffect(() => {
//     fetch(
//       `https://opentdb.com/api.php?amount=5&difficulty=${difficulty}&type=multiple`
//     )
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.results && data.results.length > 0) {
//           const formatted = data.results.map((q) => ({
//             question: q.question,
//             options: [...q.incorrect_answers, q.correct_answer].sort(
//               () => Math.random() - 0.5
//             ),
//             answer: q.correct_answer,
//           }));
//           setQuestions(formatted);
//         } else {
//           setQuestions(questionsData);
//         }
//         setLoading(false);
//       })
//       .catch(() => {
//         setQuestions(questionsData);
//         setLoading(false);
//       });
//   }, [difficulty]);

//   // Timer
//   useEffect(() => {
//     if (timeLeft <= 0) {
//       handleNext();
//       return;
//     }
//     const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
//     return () => clearTimeout(timer);
//   }, [timeLeft]);

//   useEffect(() => {
//     setTimeLeft(30);
//   }, [currentQ]);

//   const handleSelect = (selected) => {
//     const newAnswers = [...answers];
//     newAnswers[currentQ] = selected;
//     setAnswers(newAnswers);
//   };

//   const handleNext = () => {
//     if (currentQ < questions.length - 1) {
//       setCurrentQ(currentQ + 1);
//     } else {
//       handleFinish();
//     }
//   };

//   const handlePrev = () => {
//     if (currentQ > 0) {
//       setCurrentQ(currentQ - 1);
//     }
//   };

//   const handleFinish = () => {
//     let score = 0;
//     questions.forEach((q, idx) => {
//       if (answers[idx] === q.answer) score++;
//     });
//     onFinish(score, answers, questions);
//   };

//   if (loading)
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
//         <p className="text-white text-lg font-semibold animate-pulse">
//           Loading questions...
//         </p>
//       </div>
//     );

//   return (
//     <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-4">
//       {/* Quiz Card */}
//       <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-xl text-center">
//         <h1 className="text-2xl font-bold mb-2 text-gray-800">
//           Question {currentQ + 1} of {questions.length}
//         </h1>
//         <p className="text-sm text-red-500 mb-6 font-medium">
//           ⏳ Time left: {timeLeft}s
//         </p>

//         <QuestionCard
//           question={questions[currentQ].question}
//           options={questions[currentQ].options}
//           selected={answers[currentQ]}
//           onSelect={handleSelect}
//         />

//         <div className="flex justify-between mt-6">
//           <button
//             onClick={handlePrev}
//             disabled={currentQ === 0}
//             className={`px-5 py-2 rounded-lg font-medium transition ${
//               currentQ === 0
//                 ? "bg-gray-200 text-gray-400 cursor-not-allowed"
//                 : "bg-gray-100 hover:bg-gray-200"
//             }`}
//           >
//             Previous
//           </button>

//           {currentQ === questions.length - 1 ? (
//             <button
//               onClick={handleFinish}
//               disabled={!answers[currentQ]}
//               className="px-5 py-2 rounded-lg font-medium bg-green-500 text-white hover:bg-green-600 disabled:opacity-50"
//             >
//               Finish
//             </button>
//           ) : (
//             <button
//               onClick={handleNext}
//               disabled={!answers[currentQ]}
//               className="px-5 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50"
//             >
//               Next
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default QuizPage;
import React, { useState, useEffect } from "react";
import he from "he"; // ✅ new dependency to decode HTML entities
import questionsData from "../utils/questions.json";
import QuestionCard from "../components/QuestionCard";

const QuizPage = ({ onFinish, difficulty }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    fetch(
      `https://opentdb.com/api.php?amount=10&difficulty=${difficulty}&type=multiple` // ✅ fetch 10 by default
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.results && data.results.length > 0) {
          const formatted = data.results.map((q) => ({
            question: he.decode(q.question), // ✅ decode HTML entities
            options: [...q.incorrect_answers, q.correct_answer]
              .map((opt) => he.decode(opt))
              .sort(() => Math.random() - 0.5),
            answer: he.decode(q.correct_answer),
          }));
          setQuestions(formatted);
        } else {
          setQuestions(questionsData); // ✅ fallback to local JSON
        }
        setLoading(false);
      })
      .catch(() => {
        setQuestions(questionsData); // ✅ fallback if API fails
        setLoading(false);
      });
  }, [difficulty]);

  // Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      handleNext();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft]);

  useEffect(() => {
    setTimeLeft(30);
  }, [currentQ]);

  const handleSelect = (selected) => {
    const newAnswers = [...answers];
    newAnswers[currentQ] = selected;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

  const handleFinish = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.answer) score++;
    });
    onFinish(score, answers, questions);
  };

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
        <p className="text-white text-lg font-semibold animate-pulse">
          Loading questions...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-4">
      {/* Quiz Card */}
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-xl text-center">
        <h1 className="text-2xl font-bold mb-2 text-gray-800">
          Question {currentQ + 1} of {questions.length}
        </h1>
        <p className="text-sm text-red-500 mb-6 font-medium">
          ⏳ Time left: {timeLeft}s
        </p>

        <QuestionCard
          question={questions[currentQ].question}
          options={questions[currentQ].options}
          selected={answers[currentQ]}
          onSelect={handleSelect}
        />

        <div className="flex justify-between mt-6">
          <button
            onClick={handlePrev}
            disabled={currentQ === 0}
            className={`px-5 py-2 rounded-lg font-medium transition ${
              currentQ === 0
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            Previous
          </button>

          {currentQ === questions.length - 1 ? (
            <button
              onClick={handleFinish}
              disabled={!answers[currentQ]}
              className="px-5 py-2 rounded-lg font-medium bg-green-500 text-white hover:bg-green-600 disabled:opacity-50"
            >
              Finish
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!answers[currentQ]}
              className="px-5 py-2 rounded-lg font-medium bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
