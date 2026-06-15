import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import EmployeeManager from "../components/EmployeeManager.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <EmployeeManager />,
      },
    ],
  },
]);
