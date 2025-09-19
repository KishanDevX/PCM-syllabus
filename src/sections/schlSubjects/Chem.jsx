import React from "react";
import UnitBox from "../../common/UnitBox";

const Chem = () => {
  let part1 = [
    "Some Basic Concepts of Chemistry",
    "Structure of Atom",
    "Classification of Elements and Periodicity in Properties",
    "Chemical Bonding and Molecular Structure",
    "Chemical Thermodynamics",
    "Equilibrium",
  ];

  let part2 = [
    "Redox Reactions",
    "Organic Chemistry: Some Basic Principles and Techniques",
    "Hydrocarbons",
  ];

  return (
    <div className="fullBg flex-col z-100 absolute top-0 left-0">
      <h1 className="title underline text-6xl">Chemistry</h1>
      <div data-ui="parts" className="flex px-20">
        <div
          data-ui="part1"
          className="flex flex-col border-r-2  border-white justify-center items-center"
        >
          <h1 className="title text-4xl">(Part I)</h1>
          <div
            data-ui="content"
            className="flex justify-center items-center flex-wrap"
          >
            {part1.map((item, index) => (
              <UnitBox unit={item} chapters={[]} key={index} />
            ))}
          </div>
        </div>
        <div
          data-ui="part2"
          className="flex flex-col justify-center items-center"
        >
          <h1 className="title text-4xl">(Part II)</h1>
          <div
            data-ui="content"
            className="flex justify-center items-center flex-wrap"
          >
            {part2.map((item, index) => (
              <UnitBox unit={item} chapters={[]} key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chem;
