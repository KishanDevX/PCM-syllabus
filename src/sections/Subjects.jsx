import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Phy from "./schlSubjects/Phy";
import Chem from "./schlSubjects/Chem";
import Maths from "./schlSubjects/Maths";

const Subjects = () => {
  return (
    <div className="fullBg">
      <Link to="physics" className="btn text-4xl">
        physics
      </Link>
      <Link to="chemistry" className="btn text-4xl">
        chemistry
      </Link>
      <Link to="maths" className="btn text-4xl">
        maths
      </Link>
      <Routes>
        <Route path="physics" element={<Phy />} />
        <Route path="chemistry" element={<Chem />} />
        <Route path="maths" element={<Maths />} />
      </Routes>
    </div>
  );
};

export default Subjects;
