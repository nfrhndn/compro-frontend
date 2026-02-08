import React from 'react';

export const Awards: React.FC = () => {
  const awards = [
    {
      title: "Solid Fundamental Crafter Async",
      location: "Bali, 2020"
    },
    {
      title: "Most Crowded Yet Harmony Place",
      location: "Shanghai, 2021"
    },
    {
      title: "Small Things Made Much Big Impacts",
      location: "Zurich, 2022"
    },
    {
      title: "Teamwork and Solidarity",
      location: "Bandung, 2023"
    }
  ];

  const awardIcon = `<svg width="55" height="55" viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg" class="award-icon" style="margin: 0; padding: 0; box-sizing: border-box; width: 55px; height: 55px"> <path d="M25.7812 41.8231H20.625C18.1042 41.8231 16.0417 43.8856 16.0417 46.4064V46.9794H13.75C12.8104 46.9794 12.0312 47.7585 12.0312 48.6981C12.0312 49.6377 12.8104 50.4169 13.75 50.4169H41.25C42.1896 50.4169 42.9688 49.6377 42.9688 48.6981C42.9688 47.7585 42.1896 46.9794 41.25 46.9794H38.9583V46.4064C38.9583 43.8856 36.8958 41.8231 34.375 41.8231H29.2188V36.5752C28.6458 36.6439 28.0729 36.6669 27.5 36.6669C26.9271 36.6669 26.3542 36.6439 25.7812 36.5752V41.8231Z" fill="#312ECB"></path> <path d="M42.35 26.6752C43.8625 26.1022 45.1917 25.1627 46.2458 24.1085C48.3771 21.7481 49.775 18.9293 49.775 15.6293C49.775 12.3293 47.1854 9.73975 43.8854 9.73975H42.6021C41.1125 6.69183 37.9958 4.5835 34.375 4.5835H20.625C17.0042 4.5835 13.8875 6.69183 12.3979 9.73975H11.1146C7.81458 9.73975 5.225 12.3293 5.225 15.6293C5.225 18.9293 6.62292 21.7481 8.75417 24.1085C9.80833 25.1627 11.1375 26.1022 12.65 26.6752C15.0333 32.5418 20.7625 36.6668 27.5 36.6668C34.2375 36.6668 39.9667 32.5418 42.35 26.6752ZM34.0083 19.3647L32.5875 21.1064C32.3583 21.3585 32.1979 21.8627 32.2208 22.2064L32.3583 24.4522C32.45 25.8272 31.4646 26.5377 30.1812 26.0335L28.0958 25.2085C27.775 25.0939 27.225 25.0939 26.9042 25.2085L24.8188 26.0335C23.5354 26.5377 22.55 25.8272 22.6417 24.4522L22.7792 22.2064C22.8021 21.8627 22.6417 21.3585 22.4125 21.1064L20.9917 19.3647C20.0979 18.3106 20.4875 17.1418 21.8167 16.7981L23.9937 16.2481C24.3375 16.1564 24.75 15.8356 24.9333 15.5377L26.1479 13.6585C26.9042 12.4897 28.0958 12.4897 28.8521 13.6585L30.0667 15.5377C30.25 15.8356 30.6625 16.1564 31.0062 16.2481L33.1833 16.7981C34.5125 17.1418 34.9021 18.3106 34.0083 19.3647Z" fill="#312ECB"></path> </svg>`;

  return (
    <section className="box-border flex flex-col items-start gap-[30px] w-[1130px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%]">
      <div className="box-border flex justify-between items-center w-full m-0 p-0 max-sm:flex-col max-sm:gap-5 max-sm:items-start">
        <div className="box-border flex flex-col items-start gap-3.5 m-0 p-0">
          <div className="box-border text-[#007AFF] text-sm font-bold gap-2.5 bg-[#F2F8FF] m-0 px-4 py-2 rounded-[50px]">
            OUR AWARDS
          </div>
          <h2 className="box-border text-[#080735] text-4xl font-bold leading-[45px] m-0 p-0 max-sm:text-[28px] max-sm:leading-[35px]">
            We've Dedicated Our Best Team Efforts
          </h2>
        </div>
        <button className="box-border text-white text-base font-bold gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#080735] m-0 px-5 py-3.5 rounded-xl hover:bg-[#1a1a2e]">
          Explore More
        </button>
      </div>
      
      <div className="box-border flex w-full items-start gap-[30px] m-0 p-0 max-md:flex-wrap max-sm:flex-col">
        {awards.map((award, index) => (
          <article key={index} className="box-border flex flex-col items-start gap-[30px] flex-1 border transition-all duration-[0.3s] ease-[ease] m-0 p-[30px] rounded-[20px] border-solid border-[#E8EAF2] hover:shadow-lg">
            <div dangerouslySetInnerHTML={{ __html: awardIcon }} />
            <div className="box-border w-[200px] h-px bg-[#E8EAF2] m-0 p-0" />
            <h3 className="box-border text-[#080735] text-xl font-bold w-full m-0 p-0">
              {award.title}
            </h3>
            <div className="box-border w-[200px] h-px bg-[#E8EAF2] m-0 p-0" />
            <p className="box-border text-[#848FA7] text-base font-normal leading-[30px] w-full m-0 p-0">
              {award.location}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};
