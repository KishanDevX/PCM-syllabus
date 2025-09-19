import React from "react";
import UnitBox from "../../common/UnitBox";

const Phy = () => {
  let part1 = [
    {
      unit: "Physical World and Measurement",
      chapters: ["Units and Measurements"],
    },
    {
      unit: "Kinematics",
      chapters: ["Motion in a Straight Line", "Motion in a Plane"],
    },
    {
      unit: "Laws of Motion",
      chapters: [],
    },
    {
      unit: "Work, Energy and Power",
      chapters: [],
    },
    {
      unit: "Motion of System of Particles and Rigid Body",
      chapters: ["System of Particles and Rotational Motion"],
    },
    {
      unit: "Gravitation",
      chapters: [],
    },
  ];

  let part2 = [
    {
      unit: "Properties of Bulk Matter",
      chapters: [
        "Mechanical Properties of Solids",
        "Mechanical Properties of Fluids",
        "Thermal Properties of Matter",
      ],
    },
    {
      unit: "Thermodynamics",
      chapters: [],
    },
    {
      unit: "Behaviour of Perfect Gas and Kinetic Theory",
      chapters: ["Kinetic Theory"],
    },
    {
      unit: "Oscillations and Waves",
      chapters: ["Oscillations", "Waves"],
    },
  ];

  return (
    <div className="fullBg flex-col z-100 absolute top-0 left-0">
      <h1 className="title underline text-6xl">Physics</h1>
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
              <UnitBox unit={item.unit} chapters={item.chapters} key={index} />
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
              <UnitBox unit={item.unit} chapters={item.chapters} key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Phy;
