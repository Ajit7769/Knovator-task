import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';
import './App.css';
import reportWebVitals from "./reportWebVitals";
import { BrowserRouter as Router } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./app/redux/store";
import { ToastContainer } from "react-toastify";

const App = React.lazy(() => import("./App"));

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.Suspense fallback={<React.Fragment />}>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Router>
          <ToastContainer />
          <App />
        </Router>
      </PersistGate>
    </Provider>
  </React.Suspense>
);

reportWebVitals();
