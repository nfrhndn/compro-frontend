import React from "react";
import { Navigation } from "./Navigation";

export const Header: React.FC = () => {
  return (
    <header className="box-border w-full h-[683px] bg-[#F6F7FA] m-0 p-0 left-0 top-0 max-sm:w-full">
      <img
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/68d2f778d45bdbf84875dbe039246e21e7dba9f3?placeholderIfAbsent=true"
        alt="Construction banner showing modern building"
        className="box-border w-1/3 h-[683px] absolute object-cover m-0 p-0 right-0 top-0 max-md:w-[400px] max-sm:hidden"
      />

      <Navigation />
    </header>
  );
};
