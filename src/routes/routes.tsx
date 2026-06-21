import React from "react";
import { createBrowserRouter, Outlet, NavLink } from "react-router-dom";
import { useDispatch } from "react-redux";
import NotificationContainer from "../pages/NotificationContainer";
import QuizApp from "../pages/QuizApp";
import {
  addNotification,
  type NotificationType,
} from "../store/slice/notification.slice";

// --- Shared Layout Component ---
const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <nav className="bg-gray-900 text-white p-4 shadow-md flex items-center justify-between">
        <div className="text-xl font-bold tracking-wider">Assignment 5</div>
        <div className="flex gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-blue-400 transition-colors ${isActive ? "text-blue-400 font-semibold" : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/notifications"
            className={({ isActive }) =>
              `hover:text-blue-400 transition-colors ${isActive ? "text-blue-400 font-semibold" : ""}`
            }
          >
            Notifications
          </NavLink>
          <NavLink
            to="/quiz"
            className={({ isActive }) =>
              `hover:text-blue-400 transition-colors ${isActive ? "text-blue-400 font-semibold" : ""}`
            }
          >
            Quiz App
          </NavLink>
        </div>
      </nav>

      {/* Renders global notifications over any page */}
      <NotificationContainer />

      <main className="flex-grow p-6">
        <Outlet />
      </main>
    </div>
  );
};

// --- Page Components ---
const Home: React.FC = () => (
  <div className="text-center mt-20">
    <h1 className="text-4xl font-bold text-gray-800 mb-4">
      Welcome to Assignment 5
    </h1>
    <p className="text-lg text-gray-600">
      Select a project from the navigation bar above.
    </p>
  </div>
);

const NotificationDemo: React.FC = () => {
  const dispatch = useDispatch();

  const handleTrigger = (type: NotificationType, message: string) => {
    dispatch(addNotification({ type, message }));
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Trigger Notifications
      </h2>
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => handleTrigger("success", "Data saved successfully!")}
          className="p-3 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Success
        </button>
        <button
          onClick={() => handleTrigger("error", "Failed to save data.")}
          className="p-3 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Error
        </button>
        <button
          onClick={() =>
            handleTrigger("warning", "Your session is about to expire.")
          }
          className="p-3 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
        >
          Warning
        </button>
        <button
          onClick={() => handleTrigger("info", "New update available.")}
          className="p-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Info
        </button>
      </div>
    </div>
  );
};

// --- Router Configuration ---
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Layout wraps all the pages below
    children: [
      { index: true, element: <Home /> },
      { path: "notifications", element: <NotificationDemo /> },
      { path: "quiz", element: <QuizApp /> },
    ],
  },
]);
