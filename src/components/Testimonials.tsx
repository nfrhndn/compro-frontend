import React from "react";

export const Testimonials: React.FC = () => {
  return (
    <section className="box-border flex flex-col items-center gap-[50px] w-[1130px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%]">
      <div className="box-border flex flex-col items-center gap-3.5 m-0 p-0">
        <div className="box-border text-[#007AFF] text-sm font-bold text-center gap-2.5 bg-[#F2F8FF] m-0 px-4 py-2 rounded-[50px]">
          SUCCESS CLIENTS
        </div>
        <h2 className="box-border text-[#080735] text-center text-4xl font-bold leading-[45px] m-0 p-0">
          Our Satisfied Clients From Worldwide Company
        </h2>
      </div>

      <div className="box-border flex w-full justify-between items-center gap-[60px] m-0 p-0 max-md:flex-col max-md:gap-10">
        <div className="box-border flex flex-col items-start gap-[120px] flex-1 m-0 p-0">
          <div className="box-border flex flex-col items-start gap-2.5 w-full m-0 px-[30px] py-0">
            {" "}
            <div>
              <img
                src="https://cdn.builder.io/api/v1/image/assets/91bf7b370980463685484c0b70fbb595/a2f90011d5703a84e003877d9921ce23fc5cb728?placeholderIfAbsent=true"
                alt="Company Logo"
                className="company-logo"
                style={{ width: "148px", height: "37px" }}
              />
            </div>
          </div>

          <div className="box-border w-[565px] h-[211px] relative m-0 p-0">
            <div className="box-border w-[535px] h-[88px] text-[#E8EAF2] text-[300px] font-semibold leading-[300px] absolute m-0 p-0 left-0 top-0">
              "
            </div>
            <blockquote className="box-border w-[535px] text-[#080735] text-2xl font-semibold leading-[46px] absolute h-[184px] m-0 p-0 left-[30px] top-[27px] max-sm:text-xl max-sm:leading-8 max-sm:w-full">
              Shayna is a leading construction company in Melbourne, building
              new homes and commercial projects that are durable, functional and
              beautiful.
            </blockquote>
          </div>

          <div className="box-border flex justify-between items-center w-full m-0 p-0 max-sm:flex-col max-sm:gap-5">
            <div className="box-border flex items-center gap-4 m-0 px-[30px] py-0">
              {" "}
              <div className="box-border w-[60px] h-[60px] relative overflow-hidden rounded-[50%] m-0 p-0">
                <img
                  src="src\images\profile-7.jpg"
                  alt="Sirania, CRO at Kamikapan"
                  className="box-border w-full h-full object-cover m-0 p-0 bg-[#D9D9D9] rounded-[50%] absolute inset-0"
                />
              </div>
              <div className="box-border flex flex-col justify-center items-start gap-1 m-0 p-0">
                <div className="box-border text-[#080735] text-base font-bold m-0 p-0">
                  Sirania
                </div>
                <div className="box-border text-[#848FA7] text-sm font-normal m-0 p-0">
                  CRO Kamikapan
                </div>
              </div>
            </div>

            <div>
              <svg
                width="124"
                height="25"
                viewBox="0 0 124 25"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="stars"
              >
                <path
                  d="M12 0.5L14.6942 8.7918H23.4127L16.3593 13.9164L19.0534 22.2082L12 17.0836L4.94658 22.2082L7.64074 13.9164L0.587322 8.7918H9.30583L12 0.5Z"
                  fill="#FFB64A"
                ></path>
                <path
                  d="M37 0.5L39.6942 8.7918H48.4127L41.3593 13.9164L44.0534 22.2082L37 17.0836L29.9466 22.2082L32.6407 13.9164L25.5873 8.7918H34.3058L37 0.5Z"
                  fill="#FFB64A"
                ></path>
                <path
                  d="M62 0.5L64.6942 8.7918H73.4127L66.3593 13.9164L69.0534 22.2082L62 17.0836L54.9466 22.2082L57.6407 13.9164L50.5873 8.7918H59.3058L62 0.5Z"
                  fill="#FFB64A"
                ></path>
                <path
                  d="M87 0.5L89.6942 8.7918H98.4127L91.3593 13.9164L94.0534 22.2082L87 17.0836L79.9466 22.2082L82.6407 13.9164L75.5873 8.7918H84.3058L87 0.5Z"
                  fill="#FFB64A"
                ></path>
                <path
                  d="M112 0.5L114.694 8.7918H123.413L116.359 13.9164L119.053 22.2082L112 17.0836L104.947 22.2082L107.641 13.9164L100.587 8.7918H109.306L112 0.5Z"
                  fill="#FFB64A"
                ></path>
              </svg>
            </div>
          </div>

          <div className="box-border flex flex-col items-center gap-2.5 w-full m-0 p-0">
            <div className="box-border flex items-center gap-2 m-0 p-0">
              <div className="box-border w-10 h-1 bg-[#E8EAF2] m-0 p-0 rounded-[50px]" />
              <div className="box-border w-10 h-1 bg-[#E8EAF2] m-0 p-0 rounded-[50px]" />
              <div className="box-border w-10 h-1 bg-[#E8EAF2] m-0 p-0 rounded-[50px]" />
              <div className="box-border w-10 h-1 bg-[#E8EAF2] m-0 p-0 rounded-[50px]" />
              <div className="box-border w-10 h-1 bg-[#E8EAF2] m-0 p-0 rounded-[50px]" />
            </div>
          </div>
        </div>
        <div className="box-border w-[470px] h-[550px] relative shrink-0 overflow-hidden rounded-[20px] m-0 p-0 max-md:w-full max-md:max-w-[470px]">
          <img
            src="src/images/testimonial.jpg"
            alt="Client testimonial showcase"
            className="box-border w-full h-full object-cover m-0 p-0"
          />
        </div>
      </div>
    </section>
  );
};
