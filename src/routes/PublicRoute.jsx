import DashboardLayout from "../components/layouts/DashboardLayout";
import Home from "../pages/Home";
import { createBrowserRouter } from "react-router-dom";

export const Element = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Home />
      }
    ]
  }
])

