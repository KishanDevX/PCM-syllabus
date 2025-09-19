import React from "react";
import Academics from "./sections/Academics";
import { Route, Routes } from "react-router-dom";
import Subjects from "./sections/Subjects";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Academics />} />
        <Route path="/subjects/*" element={<Subjects />} />
      </Routes>
    </>
  );
};

export default App;
