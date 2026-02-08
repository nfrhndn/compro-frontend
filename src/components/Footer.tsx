import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="box-border bg-[#080735] m-0 pt-20 pb-10 px-0">
      <div className="box-border flex justify-between w-[1130px] max-w-[90%] gap-20 mx-auto my-0 p-0 max-md:w-[95%] max-md:flex-col max-md:gap-10">
        <div className="box-border flex flex-col gap-[30px] flex-1 m-0 p-0">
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
            <div className="box-border flex flex-col items-start m-0 p-0">
              <div className="box-border text-white text-xl font-extrabold m-0 p-0">
                ShaynaComp
              </div>
              <div className="box-border text-[#848FA7] text-sm font-normal m-0 p-0">
                Build Futuristic Dreams
              </div>
            </div>
          </div>

          <p className="box-border text-[#848FA7] text-base font-normal leading-[30px] max-w-[400px] m-0 p-0">
            Shayna is an award-winning construction company with a team of
            skilled craftsmen and women who have over 100 years of combined
            experience.
          </p>

          <div className="box-border flex gap-4 m-0 p-0">
            <a
              href="#"
              className="ti ti-brand-facebook box-border text-[#848FA7] text-xl cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
              aria-label="Facebook"
            />
            <a
              href="#"
              className="ti ti-brand-twitter box-border text-[#848FA7] text-xl cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
              aria-label="Twitter"
            />
            <a
              href="#"
              className="ti ti-brand-instagram box-border text-[#848FA7] text-xl cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
              aria-label="Instagram"
            />
            <a
              href="#"
              className="ti ti-brand-linkedin box-border text-[#848FA7] text-xl cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
              aria-label="LinkedIn"
            />
          </div>
        </div>

        <div className="box-border flex gap-20 m-0 p-0 max-md:gap-10 max-sm:flex-col max-sm:gap-[30px]">
          <nav className="box-border flex flex-col gap-5 m-0 p-0">
            <h3 className="box-border text-white text-lg font-bold m-0 p-0">
              Products
            </h3>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Construction
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Architecture
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Interior Design
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Renovation
            </a>
          </nav>

          <nav className="box-border flex flex-col gap-5 m-0 p-0">
            <h3 className="box-border text-white text-lg font-bold m-0 p-0">
              About
            </h3>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Our Story
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Team
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Careers
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Press
            </a>
          </nav>

          <nav className="box-border flex flex-col gap-5 m-0 p-0">
            <h3 className="box-border text-white text-lg font-bold m-0 p-0">
              Resources
            </h3>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Blog
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Case Studies
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Documentation
            </a>
            <a
              href="#"
              className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
            >
              Help Center
            </a>
          </nav>
        </div>
      </div>

      <div className="box-border flex justify-between items-center w-[1130px] max-w-[90%] mt-10 mb-0 mx-auto pt-10 p-0 border-t-[#2a2a3a] border-t border-solid max-md:w-[95%] max-md:flex-col max-md:gap-5 max-md:text-center">
        <div className="box-border text-[#848FA7] text-sm font-normal m-0 p-0">
          © 2024 ShaynaComp. All rights reserved.
        </div>
        <div className="box-border flex gap-[30px] m-0 p-0">
          <a
            href="#"
            className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="box-border text-[#848FA7] text-base font-normal cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-white"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};
