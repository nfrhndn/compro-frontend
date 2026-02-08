import React from "react";
import { TeamMember } from "./TeamMember";
import { ViewAllCard } from "./ViewAllCard";
import { useTeams } from "../hooks/useTeam";
import { ErrorBoundary } from "./ErrorBoundary";

const TeamContent: React.FC = () => {
  const { data: teamData, isLoading, error } = useTeams();

  // Loading state
  if (isLoading) {
    return (
      <section className="flex w-full flex-col items-center gap-2.5 min-h-[965px] box-border bg-[#F6F7FA] px-2.5 py-20 max-md:px-5 max-md:py-[60px] max-sm:px-[15px] max-sm:py-10">
        <div className="flex flex-col items-center gap-[30px] w-full max-w-[1130px] max-md:max-w-full">
          <header className="flex flex-col items-center gap-3.5">
            <div className="gap-2.5 text-white text-sm font-bold bg-[#007AFF] px-4 py-2 rounded-[50px] max-sm:text-xs max-sm:px-3 max-sm:py-1.5">
              OUR POWERFUL TEAM
            </div>
            <h1 className="text-[#080735] text-center text-4xl font-bold leading-[45px] max-md:text-[28px] max-md:leading-9 max-sm:text-2xl max-sm:leading-[30px]">
              <span>We Share Same Dreams</span>
              <br />
              <span>Change The World</span>
            </h1>
          </header>

          {/* Loading skeleton */}
          <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
            {[1, 2, 3, 4].map((index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-[30px] flex-[1_0_0] box-border bg-white p-[30px] rounded-[20px] max-md:flex-[1_1_calc(50%_-_10px)] max-md:min-w-[280px] max-sm:flex-[1_1_100%] max-sm:min-w-[unset] max-sm:p-5 animate-pulse"
              >
                <div className="w-[100px] h-[100px] bg-gray-200 rounded-full" />
                <div className="flex flex-col items-center gap-1 w-full">
                  <div className="h-6 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-full mt-1" />
                </div>
                <div className="h-4 bg-gray-200 rounded w-24" />
              </div>
            ))}
          </div>

          <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
            {[1, 2, 3].map((index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-[30px] flex-[1_0_0] box-border bg-white p-[30px] rounded-[20px] max-md:flex-[1_1_calc(50%_-_10px)] max-md:min-w-[280px] max-sm:flex-[1_1_100%] max-sm:min-w-[unset] max-sm:p-5 animate-pulse"
              >
                <div className="w-[100px] h-[100px] bg-gray-200 rounded-full" />
                <div className="flex flex-col items-center gap-1 w-full">
                  <div className="h-6 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-full mt-1" />
                </div>
                <div className="h-4 bg-gray-200 rounded w-24" />
              </div>
            ))}
            <div className="flex flex-col items-center gap-[30px] flex-[1_0_0] box-border bg-gray-100 p-[30px] rounded-[20px] max-md:flex-[1_1_calc(50%_-_10px)] max-md:min-w-[280px] max-sm:flex-[1_1_100%] max-sm:min-w-[unset] max-sm:p-5">
              <div className="w-[100px] h-[100px] bg-gray-200 rounded-full" />
              <div className="h-6 bg-gray-200 rounded w-20" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="flex w-full flex-col items-center gap-2.5 min-h-[965px] box-border bg-[#F6F7FA] px-2.5 py-20 max-md:px-5 max-md:py-[60px] max-sm:px-[15px] max-sm:py-10">
        <div className="flex flex-col items-center gap-[30px] w-full max-w-[1130px] max-md:max-w-full">
          <header className="flex flex-col items-center gap-3.5">
            <div className="gap-2.5 text-white text-sm font-bold bg-[#007AFF] px-4 py-2 rounded-[50px] max-sm:text-xs max-sm:px-3 max-sm:py-1.5">
              OUR POWERFUL TEAM
            </div>
            <h1 className="text-[#080735] text-center text-4xl font-bold leading-[45px] max-md:text-[28px] max-md:leading-9 max-sm:text-2xl max-sm:leading-[30px]">
              <span>We Share Same Dreams</span>
              <br />
              <span>Change The World</span>
            </h1>
          </header>

          <div className="flex w-full items-center justify-center p-8 rounded-[20px] border border-red-200 bg-red-50">
            <div className="text-center">
              <p className="text-red-600 font-medium mb-2">
                Failed to load team members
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
        </div>
      </section>
    );
  }

  const teamMembers = teamData?.teams || [];

  // Show first 7 team members (4 in first row, 3 in second row + ViewAllCard)
  const firstRowMembers = teamMembers.slice(0, 4);
  const secondRowMembers = teamMembers.slice(4, 7);

  return (
    <section className="flex w-full flex-col items-center gap-2.5 min-h-[965px] box-border bg-[#F6F7FA] px-2.5 py-20 max-md:px-5 max-md:py-[60px] max-sm:px-[15px] max-sm:py-10">
      <div className="flex flex-col items-center gap-[30px] w-full max-w-[1130px] max-md:max-w-full">
        <header className="flex flex-col items-center gap-3.5">
          <div className="gap-2.5 text-white text-sm font-bold bg-[#007AFF] px-4 py-2 rounded-[50px] max-sm:text-xs max-sm:px-3 max-sm:py-1.5">
            OUR POWERFUL TEAM
          </div>
          <h1 className="text-[#080735] text-center text-4xl font-bold leading-[45px] max-md:text-[28px] max-md:leading-9 max-sm:text-2xl max-sm:leading-[30px]">
            <span>We Share Same Dreams</span>
            <br />
            <span>Change The World</span>
          </h1>
        </header>

        {/* First row - 4 team members */}
        {firstRowMembers.length > 0 && (
          <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
            {firstRowMembers.map((member) => (
              <TeamMember key={member.id} member={member} />
            ))}
          </div>
        )}

        {/* Second row - 3 team members + ViewAllCard */}
        <div className="flex w-full items-start gap-[30px] max-md:flex-wrap max-md:gap-5 max-sm:flex-col max-sm:gap-[15px]">
          {secondRowMembers.map((member) => (
            <TeamMember key={member.id} member={member} />
          ))}
          <ViewAllCard />
        </div>

        {/* Show total count if available */}
        {teamData?.total_count && teamData.total_count > 7 && (
          <p className="text-[#848FA7] text-sm text-center">
            Showing 7 of {teamData.total_count} team members
          </p>
        )}
      </div>
    </section>
  );
};

export const Team: React.FC = () => {
  return (
    <ErrorBoundary>
      <TeamContent />
    </ErrorBoundary>
  );
};
