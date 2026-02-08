import React from "react";
import { usePrinciples } from "../hooks/usePrinciples";
import { ErrorBoundary } from "./ErrorBoundary";
import { API_CONFIG } from "../lib/api-config";

const PrinciplesContent: React.FC = () => {
  const { data: principles, isLoading, error } = usePrinciples();

  // Helper function to get the full image URL
  const getImageUrl = (imagePath: string | null) => {
    if (!imagePath) return null;
    // If it's already a full URL, return as is
    if (imagePath.startsWith("http")) return imagePath;
    // If it's a relative path, prepend the base URL (remove /api/v1 for storage paths)
    const baseUrl = API_CONFIG.BASE_URL.replace("/api/v1", "");
    return `${baseUrl}${imagePath}`;
  };

  // Loading state
  if (isLoading) {
    return (
      <section className="box-border flex flex-col items-start gap-[30px] relative w-[1130px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%]">
        <div className="box-border flex justify-between items-center w-full m-0 p-0 max-sm:flex-col max-sm:gap-5 max-sm:items-start">
          <div className="box-border flex flex-col items-start gap-3.5 m-0 p-0">
            <div className="box-border text-[#007AFF] text-sm font-bold gap-2.5 bg-[#F2F8FF] m-0 px-4 py-2 rounded-[50px]">
              OUR PRINCIPLES
            </div>
            <h2 className="box-border text-[#080735] text-4xl font-bold leading-[45px] m-0 p-0 max-sm:text-[28px] max-sm:leading-[35px]">
              We Might Best Choice For Your Company
            </h2>
          </div>
          <button className="box-border text-white text-base font-bold gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#080735] m-0 px-5 py-3.5 rounded-xl hover:bg-[#1a1a2e]">
            Explore More
          </button>
        </div>

        <div className="box-border flex w-full items-start gap-[30px] m-0 p-0 max-md:flex-col">
          {[1, 2, 3].map((index) => (
            <div
              key={index}
              className="box-border flex flex-col items-start gap-[30px] flex-1 border m-0 p-0 rounded-[20px] border-solid border-[#E8EAF2] animate-pulse"
            >
              <div className="box-border h-[200px] w-full bg-gray-200 m-0 p-0 rounded-[20px_20px_0_0]" />
              <div className="box-border flex flex-col items-start gap-5 w-full m-0 pt-0 pb-[30px] px-[30px]">
                <div className="w-[55px] h-[55px] bg-gray-200 rounded" />
                <div className="box-border flex flex-col items-start gap-1 w-full m-0 p-0">
                  <div className="h-6 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-4 bg-gray-200 rounded w-5/6" />
                </div>
                <div className="h-4 bg-gray-200 rounded w-20" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="box-border flex flex-col items-start gap-[30px] relative w-[1130px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%]">
        <div className="box-border flex justify-between items-center w-full m-0 p-0 max-sm:flex-col max-sm:gap-5 max-sm:items-start">
          <div className="box-border flex flex-col items-start gap-3.5 m-0 p-0">
            <div className="box-border text-[#007AFF] text-sm font-bold gap-2.5 bg-[#F2F8FF] m-0 px-4 py-2 rounded-[50px]">
              OUR PRINCIPLES
            </div>
            <h2 className="box-border text-[#080735] text-4xl font-bold leading-[45px] m-0 p-0 max-sm:text-[28px] max-sm:leading-[35px]">
              We Might Best Choice For Your Company
            </h2>
          </div>
          <button className="box-border text-white text-base font-bold gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#080735] m-0 px-5 py-3.5 rounded-xl hover:bg-[#1a1a2e]">
            Explore More
          </button>
        </div>

        <div className="box-border flex w-full items-center justify-center p-8 m-0 rounded-[20px] border border-red-200 bg-red-50">
          <div className="text-center">
            <p className="text-red-600 font-medium mb-2">
              Failed to load principles
            </p>
            <p className="text-red-500 text-sm">
              {error instanceof Error
                ? error.message
                : "An unexpected error occurred"}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="box-border flex flex-col items-start gap-[30px] relative w-[1130px] max-w-[90%] mx-auto my-20 p-0 max-md:w-[95%]">
      <div className="box-border flex justify-between items-center w-full m-0 p-0 max-sm:flex-col max-sm:gap-5 max-sm:items-start">
        <div className="box-border flex flex-col items-start gap-3.5 m-0 p-0">
          <div className="box-border text-[#007AFF] text-sm font-bold gap-2.5 bg-[#F2F8FF] m-0 px-4 py-2 rounded-[50px]">
            OUR PRINCIPLES
          </div>
          <h2 className="box-border text-[#080735] text-4xl font-bold leading-[45px] m-0 p-0 max-sm:text-[28px] max-sm:leading-[35px]">
            We Might Best Choice For Your Company
          </h2>
        </div>
        <button className="box-border text-white text-base font-bold gap-2.5 cursor-pointer transition-all duration-[0.3s] ease-[ease] bg-[#080735] m-0 px-5 py-3.5 rounded-xl hover:bg-[#1a1a2e]">
          Explore More
        </button>
      </div>

      <div className="box-border flex w-full items-start gap-[30px] m-0 p-0 max-md:flex-col">
        {principles &&
          principles.map((principle) => (
            <article
              key={principle.id}
              className="box-border flex flex-col items-start gap-[30px] flex-1 border transition-all duration-[0.3s] ease-[ease] m-0 p-0 rounded-[20px] border-solid border-[#E8EAF2] hover:shadow-lg hover:border-[#312ECB]"
            >
              {principle.image && (
                <img
                  src={getImageUrl(principle.image)}
                  alt={`${principle.title} illustration`}
                  className="box-border h-[200px] w-full object-cover m-0 p-0 rounded-[20px_20px_0_0]"
                  onError={(e) => {
                    // Hide image if it fails to load
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
              <div className="box-border flex flex-col items-start gap-5 w-full m-0 pt-0 pb-[30px] px-[30px]">
                {principle.icon && (
                  <div dangerouslySetInnerHTML={{ __html: principle.icon }} />
                )}
                <div className="box-border flex flex-col items-start gap-1 w-full m-0 p-0">
                  <h3 className="box-border text-[#080735] text-xl font-bold w-full m-0 p-0">
                    {principle.title}
                  </h3>
                  <p className="box-border text-[#848FA7] text-base font-normal leading-[30px] w-full m-0 p-0">
                    {principle.description}
                  </p>
                </div>
                <a
                  href="#"
                  className="box-border text-[#312ECB] text-base font-semibold cursor-pointer transition-[color] duration-[0.3s] ease-[ease] m-0 p-0 hover:text-[#2a26b8]"
                >
                  Learn More
                </a>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
};

export const Principles: React.FC = () => {
  return (
    <ErrorBoundary>
      <PrinciplesContent />
    </ErrorBoundary>
  );
};
