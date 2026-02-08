import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="box-border flex w-[1130px] justify-between items-center absolute -translate-x-2/4 h-[92px] z-10 bg-white m-0 px-[30px] py-5 rounded-[20px] left-2/4 top-10 max-md:w-[95%] max-md:px-5 max-md:py-[15px] max-sm:w-[90%] max-sm:p-[15px]">
      <div className="box-border flex items-center gap-3 m-0 p-0">
        <div>
          <svg
            width="55"
            height="44"
            viewBox="0 0 55 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="logo-icon"
            style={{
              margin: 0,
              padding: 0,
              boxSizing: "border-box",
              width: "55px",
              height: "42.9px",
            }}
          >
            <path
              d="M16.9598 4.51285C17.7034 3.41066 18.9461 2.75 20.2757 2.75H33.8149C37.0197 2.75 38.9232 6.33045 37.1308 8.98715L25.4791 26.2573C24.7355 27.3595 23.4928 28.0202 22.1632 28.0202H8.62394C5.41914 28.0202 3.51564 24.4397 5.30804 21.783L16.9598 4.51285Z"
              fill="#007AFF"
            ></path>
            <path
              d="M21.2912 30.3622C19.9616 30.3622 18.7189 31.0229 17.9753 32.1251L16.7691 33.9129C14.9767 36.5696 16.8802 40.15 20.085 40.15H34.7243C36.0539 40.15 37.2966 39.4893 38.0402 38.3871L49.692 21.117C51.4844 18.4603 49.5809 14.8798 46.3761 14.8798H38.0992C36.7696 14.8798 35.5269 15.5405 34.7833 16.6427L26.7164 28.5994C25.9728 29.7015 24.7301 30.3622 23.4005 30.3622H21.2912Z"
              fill="#312ECB"
            ></path>
          </svg>
        </div>
        <Link
          to="/"
          className="box-border flex flex-col items-start m-0 p-0 text-decoration-none"
        >
          <div className="box-border text-[#080735] text-xl font-extrabold m-0 p-0">
            ShaynaComp
          </div>
          <div className="box-border text-[#848FA7] text-sm font-normal m-0 p-0">
            Build Futuristic Dreams
          </div>
        </Link>
      </div>

      <div className="box-border flex items-center gap-[30px] m-0 p-0 max-md:hidden">
        <Link
          to="/"
          className={`box-border text-base font-semibold cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-[#312ECB] ${
            location.pathname === "/" ? "text-[#312ECB]" : "text-[#080735]"
          }`}
        >
          Home
        </Link>
        <Link
          to="/teams"
          className={`box-border text-base font-semibold cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-[#312ECB] ${
            location.pathname === "/teams" ? "text-[#312ECB]" : "text-[#080735]"
          }`}
        >
          Teams
        </Link>
        <a
          href="#products"
          className="box-border text-[#080735] text-base font-semibold cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-[#312ECB]"
        >
          Products
        </a>
        <a
          href="#company"
          className="box-border text-[#080735] text-base font-semibold cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-[#312ECB]"
        >
          Company
        </a>
        <a
          href="#blog"
          className="box-border text-[#080735] text-base font-semibold cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-[#312ECB]"
        >
          Blog
        </a>
        <a
          href="#about"
          className="box-border text-[#080735] text-base font-semibold cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-[#312ECB]"
        >
          About
        </a>
      </div>

      <button
        className="box-border hidden text-2xl text-[#080735] cursor-pointer m-0 p-0 max-md:block"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle mobile menu"
      >
        <i className="ti ti-menu-2 box-border m-0 p-0" />
      </button>

      <Link
        to="/contact"
        className="box-border text-white text-base font-bold gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#312ECB] m-0 px-5 py-3.5 rounded-xl hover:bg-[#2a26b8] max-md:hidden"
      >
        Get a Quote
      </Link>

      {isMobileMenuOpen && (
        <div className="box-border absolute top-[92px] left-0 right-0 bg-white rounded-b-[20px] shadow-lg z-20 p-5 md:hidden">
          <div className="flex flex-col gap-4">
            <Link
              to="/"
              className={`text-base font-semibold py-2 ${
                location.pathname === "/" ? "text-[#312ECB]" : "text-[#080735]"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/teams"
              className={`text-base font-semibold py-2 ${
                location.pathname === "/teams"
                  ? "text-[#312ECB]"
                  : "text-[#080735]"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Teams
            </Link>
            <a
              href="#products"
              className="text-[#080735] text-base font-semibold py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Products
            </a>
            <a
              href="#company"
              className="text-[#080735] text-base font-semibold py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Company
            </a>
            <a
              href="#blog"
              className="text-[#080735] text-base font-semibold py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog
            </a>
            <a
              href="#about"
              className="text-[#080735] text-base font-semibold py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </a>
            <Link
              to="/contact"
              className="box-border text-white text-base font-bold gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#312ECB] m-0 px-5 py-3.5 rounded-xl hover:bg-[#2a26b8] mt-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
