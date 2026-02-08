import React from "react";
import { GlobeIcon } from "./ui/globe-icon";
import { Team } from "../hooks/useTeam";
import { API_CONFIG } from "../lib/api-config";

interface TeamMemberProps {
  member: Team;
}

export const TeamMember: React.FC<TeamMemberProps> = ({ member }) => {
  // Helper function to get the full image URL
  const getImageUrl = (imagePath: string | null, imageUrl: string | null) => {
    // If image_url is provided, use it
    if (imageUrl) return imageUrl;

    // If no image, return null
    if (!imagePath) return null;

    // If it's already a full URL, return as is
    if (imagePath.startsWith("http")) return imagePath;

    // If it's a relative path, prepend the base URL (remove /api/v1 for storage paths)
    const baseUrl = API_CONFIG.BASE_URL.replace("/api/v1", "");
    return `${baseUrl}/storage/${imagePath}`;
  };

  const imageUrl = getImageUrl(member.image, member.image_url);

  return (
    <article className="flex flex-col items-center gap-[30px] flex-[1_0_0] box-border bg-white p-[30px] rounded-[20px] max-md:flex-[1_1_calc(50%_-_10px)] max-md:min-w-[280px] max-sm:flex-[1_1_100%] max-sm:min-w-[unset] max-sm:p-5">
      <div className="w-[100px] h-[100px] overflow-hidden rounded-full">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${member.name} profile`}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Hide image if it fails to load
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500 text-2xl font-bold">
              {member.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-col items-center gap-1 w-full">
        <h3 className="w-full text-[#080735] text-center text-xl font-bold">
          {member.name}
        </h3>
        <p className="w-full text-[#848FA7] text-center text-base font-normal">
          {member.position}
        </p>
      </div>
      <div className="flex items-center gap-2.5">
        <GlobeIcon />
        <span className="text-[#312ECB] text-base font-bold">
          {member.location}
        </span>
      </div>
    </article>
  );
};
