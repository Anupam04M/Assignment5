import { configureStore } from "@reduxjs/toolkit";
import notificationReducer from "./slice/notification.slice";
import quizReducer from "./slice/quiz.slice";

export const store = configureStore({
  reducer: {
    notifications: notificationReducer,
    quiz: quizReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
