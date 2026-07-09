import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./App.scss";

// BrowserRouter로 감싸서 App 안에서 react-router-dom 라우팅을 사용할 수 있게 한다.
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
