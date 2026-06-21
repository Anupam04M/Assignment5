import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type{ RootState } from "../store/store"; // Adjust import based on your store setup
import {
  setQuizData,
  answerQuestion,
  nextQuestion,
  resetQuiz,
} from "../store/slice/quiz.slice";

// Sample data to initialize the quiz
const sampleQuestions = [
  {
    id: "1",
    questionText: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: "Paris",
  },
  {
    id: "2",
    questionText: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Screen Styling",
      "Colorful Style Sheets",
    ],
    correctAnswer: "Cascading Style Sheets",
  },
];

const QuizApp: React.FC = () => {
  const dispatch = useDispatch();
  const { questions, currentQuestionIndex, score, isFinished } = useSelector(
    (state: RootState) => state.quiz,
  );

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  // Initialize quiz data on mount
  useEffect(() => {
    dispatch(setQuizData(sampleQuestions));
  }, [dispatch]);

  const handleAnswerSubmit = () => {
    if (selectedAnswer) {
      dispatch(answerQuestion(selectedAnswer));
      dispatch(nextQuestion());
      setSelectedAnswer(null);
    }
  };

  if (questions.length === 0)
    return <div className="p-8 text-center">Loading quiz...</div>;

  if (isFinished) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-200 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Quiz Completed!
        </h2>
        <p className="text-xl mb-6">
          Your Score: <span className="font-bold text-blue-600">{score}</span> /{" "}
          {questions.length}
        </p>
        <button
          onClick={() => dispatch(resetQuiz())}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <div className="mb-6 flex justify-between items-center text-sm font-medium text-gray-500">
        <span>
          Question {currentQuestionIndex + 1} of {questions.length}
        </span>
        <span>Score: {score}</span>
      </div>

      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {currentQuestion.questionText}
      </h2>

      <div className="flex flex-col gap-3 mb-8">
        {currentQuestion.options.map((option) => (
          <label
            key={option}
            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${selectedAnswer === option ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:bg-gray-50"}`}
          >
            <input
              type="radio"
              name="quiz-option"
              value={option}
              checked={selectedAnswer === option}
              onChange={() => setSelectedAnswer(option)}
              className="mr-4 w-4 h-4 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700 text-lg">{option}</span>
          </label>
        ))}
      </div>

      <button
        onClick={handleAnswerSubmit}
        disabled={!selectedAnswer}
        className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${!selectedAnswer ? "bg-gray-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
      >
        {currentQuestionIndex === questions.length - 1
          ? "Finish Quiz"
          : "Next Question"}
      </button>
    </div>
  );
};

export default QuizApp;
