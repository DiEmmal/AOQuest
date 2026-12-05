import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { AppRouter } from "./routes/app.router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="">
      
    <RouterProvider router={AppRouter} />

    </div>
  </StrictMode>,
);
