import React from 'react';

export const Products: React.FC = () => {
  const products = [
    {
      badge: "WORLD TRADE CENTER",
      title: "Office Integrated with Biggest Data Server Center",
      description: "Lorem ipsum angga's framework researching amet dolor metrics and perfomance burning rate random says.",
      imagePosition: "left",
      image: "src/images/world-trade-center.jpg"
    },
    {
      badge: "FAMILY HARMONY",
      title: "Beautiful Theme Park Family and Kids Friendly",
      description: "Lorem ipsum angga's framework researching amet dolor metrics and perfomance burning rate random says.",
      imagePosition: "right",
      image: "src/images/family-harmony.jpg"
    },
    {
      badge: "PUBLIC CITY CENTER",
      title: "Public City Center Park with Super Mall & Airport",
      description: "Lorem ipsum angga's framework researching amet dolor metrics and perfomance burning rate random says.",
      imagePosition: "left",
      image: "src/images/public-citycenter.jpg"
    }
  ];

  return (
    <section className="box-border flex flex-col items-start gap-20 relative w-[1130px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%]">
      {products.map((product, index) => (
        <article key={index} className="box-border flex w-full justify-center items-center gap-[60px] m-0 p-0 max-md:flex-col max-md:gap-10">
          {product.imagePosition === "left" ? (
            <>
              <div className="box-border w-[470px] h-[550px] relative shrink-0 m-0 p-0 max-md:w-full max-md:max-w-[470px] max-sm:h-[400px]">                <div className="box-border w-[374px] h-[510px] absolute m-0 p-0 left-[50px] top-[30px]">
                  <div className="box-border w-[354px] h-[490px] border absolute m-0 p-0 rounded-[20px] border-solid border-[#312ECB] left-5 top-5" />
                  <div className="box-border w-[354px] h-[490px] absolute bg-[#D9D9D9] m-0 p-0 rounded-[20px] left-0 top-0" />
                  <img
                    src={product.badge === "WORLD TRADE CENTER" ? "src/images/world-trade-center.jpg" : 
                         product.badge === "FAMILY HARMONY" ? "src/images/family-harmony.jpg" : 
                         "src/images/public-citycenter.jpg"}
                    alt={`${product.title} project showcase`}
                    className="box-border w-[354px] h-[490px] absolute left-0 top-0 object-cover m-0 p-0 rounded-[20px]"
                  />
                </div>
                {index === 0 && (
                  <>
                    <div className="box-border flex items-center gap-2.5 shadow-[0px_12px_30px_0px_rgba(8,7,53,0.18)] absolute w-[198px] h-[76px] bg-white m-0 px-4 py-3.5 rounded-3xl left-[70px] top-[396px]">
                      <div className="box-border flex w-12 justify-center items-center gap-2.5 bg-[#007AFF] m-0 px-3 py-3 rounded-[50px]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="badge-icon">
                          <path d="M2 9V7C2 4 4 2 7 2H17C20 2 22 4 22 7V9" stroke="white" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M2 15V17C2 20 4 22 7 22H17C20 22 22 20 22 17V15" stroke="white" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M6.7 9.26001L12 12.33L17.26 9.28003" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M12 17.7701V12.3201" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M10.76 6.29006L7.56 8.07009C6.84 8.47009 6.24001 9.48008 6.24001 10.3101V13.7001C6.24001 14.5301 6.83 15.5401 7.56 15.9401L10.76 17.7201C11.44 18.1001 12.56 18.1001 13.25 17.7201L16.45 15.9401C17.17 15.5401 17.77 14.5301 17.77 13.7001V10.3101C17.77 9.48008 17.18 8.47009 16.45 8.07009L13.25 6.29006C12.56 5.90006 11.44 5.90006 10.76 6.29006Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </div>
                      <div className="box-border text-[#080735] text-sm font-semibold m-0 p-0">
                        Secure Patent and Scaling Up
                      </div>
                    </div>
                    <div className="box-border flex flex-col justify-center items-start gap-2.5 shadow-[0px_12px_30px_0px_rgba(8,7,53,0.18)] absolute w-[131px] h-32 bg-white m-0 px-4 py-3.5 rounded-3xl left-[368px] top-[85px]">
                      <div className="box-border flex w-12 justify-center items-center gap-2.5 bg-[#312ECB] m-0 py-3 rounded-[50px]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="badge-icon">
                          <path d="M3.17001 7.43994L12 12.5499L20.77 7.46991" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M12 21.61V12.54" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M21.61 12.83V9.17C21.61 7.79 20.62 6.11002 19.41 5.44002L14.07 2.48C12.93 1.84 11.07 1.84 9.92999 2.48L4.59 5.44002C3.38 6.11002 2.39001 7.79 2.39001 9.17V14.83C2.39001 16.21 3.38 17.89 4.59 18.56L9.92999 21.52C10.5 21.84 11.25 22 12 22C12.75 22 13.5 21.84 14.07 21.52" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M19.2 21.4C20.9673 21.4 22.4 19.9673 22.4 18.2C22.4 16.4327 20.9673 15 19.2 15C17.4327 15 16 16.4327 16 18.2C16 19.9673 17.4327 21.4 19.2 21.4Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                          <path d="M23 22L22 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                        </svg>
                      </div>
                      <div className="box-border text-[#080735] text-sm font-semibold m-0 p-0">
                        Research On Market Needs
                      </div>
                    </div>
                  </>
                )}
              </div>
              <div className="box-border flex flex-col items-start gap-[30px] flex-1 m-0 px-0 py-[50px]">
                <div className="box-border text-[#080735] text-sm font-semibold gap-2.5 bg-[#F2F8FF] m-0 px-4 py-2 rounded-[50px]">
                  {product.badge}
                </div>
                <div className="box-border flex flex-col items-start gap-2.5 w-full m-0 p-0">
                  <h3 className="box-border w-[500px] text-[#080735] text-4xl font-bold leading-[45px] m-0 p-0 max-md:w-full max-sm:text-[28px] max-sm:leading-[35px]">
                    {product.title}
                  </h3>
                  <p className="box-border text-[#848FA7] text-base font-normal leading-[30px] w-full m-0 p-0">
                    {product.description}
                  </p>
                </div>
                <button className="box-border text-white text-base font-bold gap-2.5 shadow-[0px_12px_30px_0px_rgba(49,46,203,0.40)] cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#312ECB] m-0 p-5 rounded-xl max-sm:w-full hover:bg-[#2a26b8]">
                  Book Appointment
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="box-border flex flex-col items-start gap-[30px] flex-1 m-0 px-0 py-[50px]">
                <div className="box-border text-[#080735] text-sm font-semibold gap-2.5 bg-[#F2F8FF] m-0 px-4 py-2 rounded-[50px]">
                  {product.badge}
                </div>
                <div className="box-border flex flex-col items-start gap-2.5 w-full m-0 p-0">
                  <h3 className="box-border w-[500px] text-[#080735] text-4xl font-bold leading-[45px] m-0 p-0 max-md:w-full max-sm:text-[28px] max-sm:leading-[35px]">
                    {product.title}
                  </h3>
                  <p className="box-border text-[#848FA7] text-base font-normal leading-[30px] w-full m-0 p-0">
                    {product.description}
                  </p>
                </div>
                <button className="box-border text-white text-base font-bold gap-2.5 shadow-[0px_12px_30px_0px_rgba(49,46,203,0.40)] cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#312ECB] m-0 p-5 rounded-xl max-sm:w-full hover:bg-[#2a26b8]">
                  Book Appointment
                </button>
              </div>
              <div className="box-border w-[470px] h-[550px] relative shrink-0 m-0 p-0 max-md:w-full max-md:max-w-[470px] max-sm:h-[400px]">                <div className="box-border w-[374px] h-[510px] absolute m-0 p-0 left-[50px] top-[30px]">
                  <div className="box-border w-[354px] h-[490px] border absolute m-0 p-0 rounded-[20px] border-solid border-[#312ECB] left-5 top-5" />
                  <div className="box-border w-[354px] h-[490px] absolute bg-[#D9D9D9] m-0 p-0 rounded-[20px] left-0 top-0" />
                  <img
                    src={product.badge === "WORLD TRADE CENTER" ? "src/images/world-trade-center.jpg" : 
                         product.badge === "FAMILY HARMONY" ? "src/images/family-harmony.jpg" : 
                         "src/images/public-citycenter.jpg"}
                    alt={`${product.title} project showcase`}
                    className="box-border w-[354px] h-[490px] absolute left-0 top-0 object-cover m-0 p-0 rounded-[20px]"
                  />
                </div>
              </div>
            </>
          )}
        </article>
      ))}
    </section>
  );
};
