import React from "react";

const UnitBox = ({ unit, chapters }) => {
  return (
    <div
      data-ui="unit-elem"
      className="bg-gray-700/30 hover:bg-gray-700 hover:scale-155 transition-transform duration-300 ease-in-out w-60 p-4 mx-6 my-4 rounded-2xl border-2 border-white"
    >
      <h1 className="text-center text-white/90 uppercase font-bold">{unit}</h1>
      {chapters.map((chapter, number) => {
        return (
          <>
            <p
              className="hover:scale-125 hover:border-2 border-white hover:bg-gray-800 transition-colors duration-300 ease-in-out hover:text-white cursor-pointer p-1 text-white/70 capitalize"
              key={number}
            >
              <span className="">{number + 1}) </span>
              <span>{chapter}</span>
            </p>
          </>
        );
      })}
    </div>
  );
};

export default UnitBox;
