import React from "react";
import ReactDOM from "react-dom/client";
import { createHashRouter, Navigate, RouterProvider } from "react-router-dom";
import "./index.css";
import HomePage from "./routes/HomePage";
import Ideias from "./routes/Ideias";
import { CookieConsent } from "./components";

const router = createHashRouter([
  { path: "/", element: <HomePage /> },
  { path: "/ideias", element: <Ideias /> },
  // Old links (e.g. the removed /websites page) go home instead of to an error.
  { path: "*", element: <Navigate to="/" replace /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
    <CookieConsent />
  </React.StrictMode>
);

console.log(
  "Hi, why are you looking at the console? Nothing to see here! (hopefully?)\nHope you're having a great day! 😄"
);
