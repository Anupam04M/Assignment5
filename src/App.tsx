import React from "react";
import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { router } from "./routes/routes";

const App: React.FC = () => {
  return (
    <React.StrictMode>
      {/* Provides Redux store to the entire application */}
      <Provider store={store}>
        {/* Provides the routing structure and links the pages */}
        <RouterProvider router={router} />
      </Provider>
    </React.StrictMode>
  );
};

export default App;
