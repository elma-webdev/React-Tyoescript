import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ToDo from "./components/ToDo.tsx";
import Card from "./components/cards/Card.tsx";
import Title from "./components/pesquisar-nomes/Title.tsx";
import Context from "./components/context/Context.tsx";
import { Input } from "./components/InputsHTML/Input.tsx";
import GenerateColor from "./components/generateColor/GenerateColor.tsx";
import Example from "./components/headless/Checkbox.tsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/todo",
        element: <ToDo />,
      },
      {
        path: "/card",
        element: <Card />,
      },
      {
        path: "/registerName",
        element: <Title />,
      },
      {
        path: "/inputState",
        element: <Input />,
      },
      {
        path: "/generate",
        element: <GenerateColor />,
      },
      {
        path: "/headless",
        element: <Example />,
      },
    ],
  }
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Context>
      <RouterProvider router={routes} />
    </Context>
  </StrictMode>
);
