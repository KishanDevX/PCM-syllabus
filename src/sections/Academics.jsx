import React from "react";
import { Link } from "react-router-dom";

const Academics = () => {
  return (
    <div className="fullBg">
      {/* <span className="btn text-4xl">standard: 11th</span> */}
      <Link to="/subjects" className="btn text-4xl">
        standard: 11th
      </Link>
    </div>
  );
};

export default Academics;
