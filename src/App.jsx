import React from "react";
import { Header, Footer } from "./components";
import { Home } from "./pages";
import "./styles/global.css";

function App() {
  return (
    <>
      <Header />
      <Home />
      <Footer />
    </>
  );
}

export default App;
