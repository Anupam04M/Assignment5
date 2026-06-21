import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Question {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
}

interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
}

const initialState: QuizState = {
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  isFinished: false,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    setQuizData: (state, action: PayloadAction<Question[]>) => {
      state.questions = action.payload;
    },
    answerQuestion: (state, action: PayloadAction<string>) => {
      const currentQuestion = state.questions[state.currentQuestionIndex];
      if (currentQuestion && action.payload === currentQuestion.correctAnswer) {
        state.score += 1;
      }
    },
    nextQuestion: (state) => {
      if (state.currentQuestionIndex < state.questions.length - 1) {
        state.currentQuestionIndex += 1;
      } else {
        state.isFinished = true;
      }
    },
    resetQuiz: (state) => {
      state.currentQuestionIndex = 0;
      state.score = 0;
      state.isFinished = false;
    },
  },
});

export const { setQuizData, answerQuestion, nextQuestion, resetQuiz } =
  quizSlice.actions;
export default quizSlice.reducer;
