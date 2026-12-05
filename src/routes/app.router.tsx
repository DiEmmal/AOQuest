import { createBrowserRouter } from "react-router";
import { AppLayout } from "../layouts/AppLayout";
import { HomePage } from "../home/HomePage";

export const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout title="Survey App"/>,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ],
  },
  {
    path: "*",
    element: <div>404 Not Found</div>,
  },
]);
