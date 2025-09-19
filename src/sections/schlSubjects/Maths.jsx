import React from "react";
import UnitBox from "../../common/UnitBox";

const Maths = () => {
  // Unit I — Sets and Functions
  let setsFunc = ["sets", "relations & functions", "trigonometric functions"];

  // Unit II — Algebra
  let algebra = [
    "complex numbers and quadratic equations",
    "linear inequalities",
    "permutations and combinations",
    "binomial theorem",
    "sequence and series",
  ];

  // Unit III — Coordinate Geometry
  let coordinateGeometry = [
    "straight lines",
    "conic sections",
    "introduction to three-dimensional geometry",
  ];

  // Unit IV — Calculus
  let calculus = ["limits and derivatives"];

  // Unit V — Statistics and Probability
  let statsProbability = ["statistics", "probability"];

  return (
    <main className="flex flex-col fullBg z-100 absolute top-0 left-0">
      <h1 className="title text-4xl underline">mathematics</h1>
      <div className="flex flex-wrap w-250 justify-center items-center">
        <UnitBox unit="sets and functions" chapters={setsFunc} />
        <UnitBox unit="algebra" chapters={algebra} />
        <UnitBox unit="coordinate geometry" chapters={coordinateGeometry} />
        <UnitBox unit="calculus" chapters={calculus} />
        <UnitBox
          unit="statistics and probability"
          chapters={statsProbability}
        />
      </div>
    </main>
  );
};

export default Maths;
