import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="box-border flex flex-col justify-center items-start gap-[30px] absolute w-[536px] h-[391px] m-0 p-0 left-[105px] top-[212px] max-md:w-[90%] max-md:left-[50px] max-sm:w-[calc(100%_-_40px)] max-sm:left-5 max-sm:top-[150px]">
      <div className="box-border flex justify-center items-center gap-2.5 bg-white m-0 px-4 py-2 rounded-[50px]">
        <div>
          <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg" className="crown-icon" style={{ margin: 0, padding: 0, boxSizing: 'border-box', width: '20px', height: '20px' }}>
            <path d="M13.9167 16.3167H6.08333C5.73333 16.3167 5.34166 16.0417 5.225 15.7083L1.775 6.05833C1.28333 4.67499 1.85833 4.24999 3.04166 5.09999L6.29166 7.42499C6.83333 7.79999 7.45 7.60833 7.68333 6.99999L9.15 3.09166C9.61666 1.84166 10.3917 1.84166 10.8583 3.09166L12.325 6.99999C12.5583 7.60833 13.175 7.79999 13.7083 7.42499L16.7583 5.24999C18.0583 4.31666 18.6833 4.79166 18.15 6.29999L14.7833 15.725C14.6583 16.0417 14.2667 16.3167 13.9167 16.3167Z" stroke="#312ECB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M5.41666 18.8333H14.5833" stroke="#312ECB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M7.91667 12.1667H12.0833" stroke="#312ECB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </div>
        <div className="box-border text-[#080735] text-sm font-semibold m-0 p-0">
          We reached 10,000 huge buildings in 2024
        </div>
      </div>
      
      <div className="box-border flex flex-col justify-center items-start gap-2.5 m-0 p-0">
        <h1 className="box-border text-[#080735] text-[50px] font-extrabold leading-[65px] m-0 p-0 max-md:text-[40px] max-md:leading-[50px] max-sm:text-[32px] max-sm:leading-10">
          Help Build Biggest Dream From Scratch
        </h1>
        <p className="box-border text-[#848FA7] text-base font-normal leading-[30px] m-0 p-0">
          Shayna is an award-winning construction company with a team of skilled craftsmen and women who have over 100 years of combined experience.
        </p>
      </div>
      
      <div className="box-border flex items-center gap-4 m-0 p-0 max-sm:flex-col max-sm:w-full">
        <button className="box-border text-white text-base font-bold gap-2.5 shadow-[0px_12px_30px_0px_rgba(49,46,203,0.40)] cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#312ECB] m-0 p-5 rounded-xl max-sm:w-full hover:bg-[#2a26b8]">
          Explore Now
        </button>
        <button className="box-border flex justify-center items-center gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#080735] m-0 p-5 rounded-xl max-sm:w-full hover:bg-[#1a1a2e]">
          <div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="play-icon" style={{ margin: 0, padding: 0, boxSizing: 'border-box', width: '24px', height: '24px' }}>
              <path d="M11.97 2C6.45 2 1.97 6.48 1.97 12C1.97 17.52 6.45 22 11.97 22C17.49 22 21.97 17.52 21.97 12C21.97 6.48 17.5 2 11.97 2ZM14.97 14.23L12.07 15.9C11.71 16.11 11.31 16.21 10.92 16.21C10.52 16.21 10.13 16.11 9.77 15.9C9.05 15.48 8.62 14.74 8.62 13.9V10.55C8.62 9.72 9.05 8.97 9.77 8.55C10.49 8.13 11.35 8.13 12.08 8.55L14.98 10.22C15.7 10.64 16.13 11.38 16.13 12.22C16.13 13.06 15.7 13.81 14.97 14.23Z" fill="white"></path>
            </svg>
          </div>
          <div className="box-border text-white text-base font-bold m-0 p-0">
            Watch Video
          </div>
        </button>
      </div>
    </section>
  );
};
