import React from "react";

export const Statistics: React.FC = () => {
  const stats = [
    { number: "109,409", label: "Projects", icon: "src/images/cup.svg" },
    { number: "199", label: "Teams", icon: "src/images/buildings.svg" },
    { number: "$912bn", label: "Revenue", icon: "src/images/status-up.svg" },
    { number: "4.9/5", label: "Rating", icon: "src/images/star.svg" },
  ];

  return (
    <section className="box-border flex justify-center items-center gap-20 bg-[#080735] mx-0 px-0 py-[60px] max-md:flex-wrap max-md:gap-10 max-sm:flex-col max-sm:gap-[30px]">
      {" "}
      {stats.map((stat, index) => (
        <div
          key={index}
          className="box-border flex flex-col items-center gap-2.5 m-0 p-0"
        >
          <img
            src={stat.icon}
            alt={`${stat.label} icon`}
            className="box-border w-12 h-12 mb-2 m-0 p-0"
          />
          <div className="box-border text-[#FFEDD1] text-5xl font-extrabold m-0 p-0">
            {stat.number}
          </div>
          <div className="box-border text-[#848FA7] text-base font-normal m-0 p-0">
            {stat.label}
          </div>
        </div>
      ))}
    </section>
  );
};
