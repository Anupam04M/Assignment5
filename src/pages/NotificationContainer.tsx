import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import type{ RootState } from "../store/store"; // Adjust import based on your store setup
import { removeNotification } from "../store/slice/notification.slice";

const NotificationContainer: React.FC = () => {
  const notifications = useSelector(
    (state: RootState) => state.notifications.notifications,
  );
  const dispatch = useDispatch();

  // Auto-dismiss notifications after 3 seconds
  useEffect(() => {
    notifications.forEach((notif) => {
      const timer = setTimeout(() => {
        dispatch(removeNotification(notif.id));
      }, 3000);
      return () => clearTimeout(timer);
    });
  }, [notifications, dispatch]);

  const getColors = (type: string) => {
    switch (type) {
      case "success":
        return "bg-green-100 text-green-800 border-green-500";
      case "error":
        return "bg-red-100 text-red-800 border-red-500";
      case "warning":
        return "bg-yellow-100 text-yellow-800 border-yellow-500";
      case "info":
        return "bg-blue-100 text-blue-800 border-blue-500";
      default:
        return "bg-gray-100 text-gray-800 border-gray-500";
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {notifications.map((notif) => (
        <div
          key={notif.id}
          className={`flex justify-between items-center p-4 border-l-4 rounded shadow-md min-w-[300px] transition-all ${getColors(notif.type)}`}
        >
          <span className="font-medium">{notif.message}</span>
          <button
            onClick={() => dispatch(removeNotification(notif.id))}
            className="ml-4 font-bold opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationContainer;
