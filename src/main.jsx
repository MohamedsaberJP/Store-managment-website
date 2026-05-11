import { createRoot } from "react-dom/client";
import { Contextuserprovider } from "./context/usercontext.jsx";
import { Contextproductprovider } from "./context/productcontext.jsx";
import { Contextcategoryprovider } from "./context/categorycontext.jsx";
import { Contextsaleprovider } from "./context/salecontext.jsx";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <Contextuserprovider>
    <Contextproductprovider>
    <Contextcategoryprovider>
    <Contextsaleprovider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Contextsaleprovider>
    </Contextcategoryprovider>
    </Contextproductprovider>
    </Contextuserprovider>
  </>,
);
