import React from "react";
import { Navigation } from "../components/Navigation";
import { TeamMember } from "../components/TeamMember";
import { Testimonials } from "../components/Testimonials";
import { Awards } from "../components/Awards";
import { Footer } from "../components/Footer";
import { Statistics } from "@/components/Statistics";

const Teams: React.FC = () => {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap"
      />
      <div
        className="box-border w-full overflow-x-hidden bg-white m-0 p-0"
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        <main>
          {" "}
          {/* Navigation Section */}
          <section className="box-border w-full relative bg-[#F6F7FA] m-0 p-0">
            <Navigation />

            {/* Page Title */}
            <div className="flex w-full flex-col items-center justify-center pt-64 pb-8 px-2.5 max-md:pt-28 max-sm:pt-24">
              <nav
                className="flex items-center gap-[30px] max-sm:gap-[15px] mb-10"
                aria-label="Breadcrumb"
              >
                <span className="text-[#848FA7] text-base font-normal max-sm:text-sm">
                  Home
                </span>
                <span className="text-[#848FA7] text-base font-normal max-sm:text-sm">
                  /
                </span>
                <span className="text-[#080735] text-base font-bold max-sm:text-sm">
                  Our Team
                </span>
              </nav>
              <h1 className="text-[#080735] text-center text-4xl font-bold leading-[45px] max-md:text-[28px] max-md:leading-9 max-sm:text-2xl max-sm:leading-8">
                <span>We're Here to Build</span>
                <br />
                <span>Your Awesome Projects</span>
              </h1>
            </div>
          </section>{" "}
          {/* Team Members Section */}
          <section className="flex w-full flex-col items-center gap-2.5 box-border bg-[#F6F7FA] px-2.5 py-20 max-md:px-5 max-md:py-[60px] max-sm:px-[15px] max-sm:py-10">
            <div className="flex flex-col items-center gap-[30px] w-full max-w-[1130px] max-md:max-w-full">
              <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
                <TeamMember
                  name="Angga Setiawan"
                  position="Chief Executive Officer"
                  location="Shanghai, China"
                  image="src/images/profile-1.jpg"
                />
                <TeamMember
                  name="Shayna Liza"
                  position="Product Manager"
                  location="Bali, Indonesia"
                  image="src/images/profile-2.jpg"
                />
                <TeamMember
                  name="Bruno Oleo"
                  position="Customer Relations"
                  location="Orchard, Singapore"
                  image="src/images/profile-3.jpg"
                />
                <TeamMember
                  name="Sami Kimi"
                  position="Senior 3D Designer"
                  location="Ho Chi Min, Vietnam"
                  image="src/images/profile-4.jpg"
                />
              </div>
              <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
                <TeamMember
                  name="Wibowo Putra"
                  position="Senior 3D Designer"
                  location="Ho Chi Min, Vietnam"
                  image="src/images/profile-5.jpg"
                />
                <TeamMember
                  name="Putri Emily"
                  position="Chief Executive Officer"
                  location="Shanghai, China"
                  image="src/images/profile-6.jpg"
                />{" "}
                <TeamMember
                  name="Yuyan Chin"
                  position="Product Manager"
                  location="Bali, Indonesia"
                  image="src/images/profile-7.jpg"
                />
                <TeamMember
                  name="Angga Setiawan"
                  position="Chief Executive Officer"
                  location="Shanghai, China"
                  image="src/images/profile-1.jpg"
                />
              </div>
              <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
                <TeamMember
                  name="Angga Setiawan"
                  position="Chief Executive Officer"
                  location="Shanghai, China"
                  image="src/images/profile-1.jpg"
                />
                <TeamMember
                  name="Shayna Liza"
                  position="Product Manager"
                  location="Bali, Indonesia"
                  image="src/images/profile-2.jpg"
                />
                <TeamMember
                  name="Bruno Oleo"
                  position="Customer Relations"
                  location="Orchard, Singapore"
                  image="src/images/profile-3.jpg"
                />
                <TeamMember
                  name="Sami Kimi"
                  position="Senior 3D Designer"
                  location="Ho Chi Min, Vietnam"
                  image="src/images/profile-4.jpg"
                />
              </div>
            </div>
          </section>
          {/* Statistics Component */}
          <Statistics />
          {/* Awards Component */}
          <Awards />
        </main>

        {/* Footer Component */}
        <Footer />
      </div>
    </>
  );
};

export default Teams;
