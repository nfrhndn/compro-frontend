import React from "react";
import { Navigation } from "../components/Navigation";
import { TeamMember } from "../components/TeamMember";
import { Testimonials } from "../components/Testimonials";
import { Awards } from "../components/Awards";
import { Footer } from "../components/Footer";
import { Statistics } from "@/components/Statistics";
import { ContactForm } from "@/components/ContactForm";
import { Partners } from "@/components/Partners";

const Contact: React.FC = () => {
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
          <section className="box-border w-full relative bg-[#F6F7FA] m-0 p-0 lg:h-[700px] mb-[300px]">
            <Navigation />

            {/* Page Title */}
            <div className="flex w-full flex-row items-start justify-center pt-64 pb-8 px-2.5 max-md:pt-28 max-sm:pt-24 gap-20 max-md:flex-col max-md:items-center max-md:gap-10">
              <div className="inline-flex flex-col items-start gap-[50px] w-[379px] h-[326px] left-[75px] top-[292px] max-md:static max-md:w-full max-md:max-w-[600px] max-md:mt-[150px] max-md:mb-[30px] max-md:px-5 max-sm:mt-[120px] max-sm:px-4">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-[30px] max-sm:flex-wrap max-sm:gap-2.5">
                  <span className="text-[#848FA7] text-base font-normal max-sm:text-sm">
                    Home
                  </span>
                  <span className="text-[#848FA7] text-base font-normal max-sm:text-sm">
                    /
                  </span>
                  <span className="text-[#848FA7] text-base font-normal max-sm:text-sm">
                    Product
                  </span>
                  <span className="text-[#848FA7] text-base font-normal max-sm:text-sm">
                    /
                  </span>
                  <span className="text-[#080735] text-base font-semibold max-sm:text-sm">
                    Appointment
                  </span>
                </nav>

                {/* Hero Title */}
                <h1 className="text-[#080735] text-4xl font-extrabold leading-[45px] max-md:text-center max-sm:text-3xl max-sm:leading-[38px]">
                  <span>We Help You to Build</span>
                  <br />
                  <span>Awesome Project</span>
                </h1>

                {/* Contact Info */}
                <div className="flex flex-col items-start gap-5 max-md:items-center">
                  <div className="flex items-center gap-2.5 max-sm:flex-col max-sm:items-center max-sm:gap-3">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8.0001 3H9.0001C7.0501 8.84 7.0501 15.16 9.0001 21H8.0001"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M15 3C16.95 8.84 16.95 15.16 15 21"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3 16V15C8.84 16.95 15.16 16.95 21 15V16"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M3 8.99998C8.84 7.04998 15.16 7.04998 21 8.99998"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-[#312ECB] text-base font-semibold max-sm:text-center">
                      No 96, Anggapati Jakarta
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 max-sm:flex-col max-sm:items-center max-sm:gap-3">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M21.97 18.33C21.97 18.69 21.89 19.06 21.72 19.42C21.55 19.78 21.33 20.12 21.04 20.44C20.55 20.98 20.01 21.37 19.4 21.62C18.8 21.87 18.15 22 17.45 22C16.43 22 15.34 21.76 14.19 21.27C13.04 20.78 11.89 20.12 10.75 19.29C9.6 18.45 8.51 17.52 7.47 16.49C6.44 15.45 5.51 14.36 4.68 13.22C3.86 12.08 3.2 10.94 2.72 9.81C2.24 8.67 2 7.58 2 6.54C2 5.86 2.12 5.21 2.36 4.61C2.6 4 2.98 3.44 3.51 2.94C4.15 2.31 4.85 2 5.59 2C5.87 2 6.15 2.06 6.4 2.18C6.66 2.3 6.89 2.48 7.07 2.74L9.39 6.01C9.57 6.26 9.7 6.49 9.79 6.71C9.88 6.92 9.93 7.13 9.93 7.32C9.93 7.56 9.86 7.8 9.72 8.03C9.59 8.26 9.4 8.5 9.16 8.74L8.4 9.53C8.29 9.64 8.24 9.77 8.24 9.93C8.24 10.01 8.25 10.08 8.27 10.16C8.3 10.24 8.33 10.3 8.35 10.36C8.53 10.69 8.84 11.12 9.28 11.64C9.73 12.16 10.21 12.69 10.73 13.22C11.27 13.75 11.79 14.24 12.32 14.69C12.84 15.13 13.27 15.43 13.61 15.61C13.66 15.63 13.72 15.66 13.79 15.69C13.87 15.72 13.95 15.73 14.04 15.73C14.21 15.73 14.34 15.67 14.45 15.56L15.21 14.81C15.46 14.56 15.7 14.37 15.93 14.25C16.16 14.11 16.39 14.04 16.64 14.04C16.83 14.04 17.03 14.08 17.25 14.17C17.47 14.26 17.7 14.39 17.95 14.56L21.26 16.91C21.52 17.09 21.7 17.3 21.81 17.55C21.91 17.8 21.97 18.05 21.97 18.33Z"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeMiterlimit="10"
                      />
                    </svg>
                    <span className="text-[#312ECB] text-base font-semibold max-sm:text-center">
                      (021) 22081996
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 max-sm:flex-col max-sm:items-center max-sm:gap-3">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M10 16.95H6.21C2.84 16.95 2 16.11 2 12.74V6.74003C2 3.37003 2.84 2.53003 6.21 2.53003H16.74C20.11 2.53003 20.95 3.37003 20.95 6.74003"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M10 21.47V16.95"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 12.95H10"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6.73999 21.47H9.99999"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M22 12.8V18.51C22 20.88 21.41 21.47 19.04 21.47H15.49C13.12 21.47 12.53 20.88 12.53 18.51V12.8C12.53 10.43 13.12 9.84003 15.49 9.84003H19.04C21.41 9.84003 22 10.43 22 12.8Z"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M17.2445 18.25H17.2535"
                        stroke="#312ECB"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-[#312ECB] text-base font-semibold max-sm:text-center">
                      shaynacomp.com
                    </span>
                  </div>
                </div>
              </div>
              <ContactForm />
            </div>
          </section>
          {/* Partners Component */}
          <Partners />
          {/* Testimonials Component */}
          <Testimonials />
        </main>

        {/* Footer Component */}
        <Footer />
      </div>
    </>
  );
};

export default Contact;
