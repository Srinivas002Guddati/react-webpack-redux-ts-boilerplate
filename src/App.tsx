import React from "react";
import "./styles.css";
import IMAGE from "./logo.jpg";

const App = () => {
  return (
    <>
      <h1 className="title">React TypeScript Webpack Starter Template!</h1>
      <img src={IMAGE} alt="logo" width={"500px"} height={"500px"} />
    </>
  );
};

export default App;
