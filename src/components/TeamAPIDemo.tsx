import React, { useState } from "react";
import { useTeams, useTeamStats, useTeamMember } from "../hooks/useTeam";
import { TeamMember } from "./TeamMember";

// Example component showcasing different Team API usage patterns
export const TeamAPIDemo: React.FC = () => {
  const [selectedMemberId, setSelectedMemberId] = useState<number | null>(null);
  const [pagination, setPagination] = useState({
    paginate: false,
    per_page: 10,
  });

  // Fetch all teams (non-paginated)
  const { data: allTeams, isLoading: isLoadingAll } = useTeams();

  // Fetch teams with pagination
  const { data: paginatedTeams, isLoading: isLoadingPaginated } = useTeams({
    paginate: pagination.paginate,
    per_page: pagination.per_page,
  });

  // Fetch team statistics
  const { data: teamStats, isLoading: isLoadingStats } = useTeamStats();

  // Fetch single team member (when selected)
  const { data: selectedMember, isLoading: isLoadingMember } = useTeamMember(
    selectedMemberId || 0
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Team API Integration Demo</h1>

      {/* Team Statistics */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Team Statistics</h2>
        {isLoadingStats ? (
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          </div>
        ) : teamStats ? (
          <div className="bg-gray-50 p-4 rounded-lg">
            <p>
              <strong>Total Active:</strong> {teamStats.total_active}
            </p>
            <p>
              <strong>Total Members:</strong> {teamStats.total_members}
            </p>

            <div className="mt-4">
              <h3 className="font-semibold">Positions:</h3>
              <ul className="list-disc list-inside">
                {teamStats.positions.map((pos, index) => (
                  <li key={index}>
                    {pos.position}: {pos.count}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h3 className="font-semibold">Locations:</h3>
              <ul className="list-disc list-inside">
                {teamStats.locations.map((loc, index) => (
                  <li key={index}>
                    {loc.location}: {loc.count}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </section>

      {/* Pagination Controls */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Pagination Controls</h2>
        <div className="flex gap-4 items-center">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={pagination.paginate}
              onChange={(e) =>
                setPagination((prev) => ({
                  ...prev,
                  paginate: e.target.checked,
                }))
              }
            />
            Enable Pagination
          </label>

          {pagination.paginate && (
            <select
              value={pagination.per_page}
              onChange={(e) =>
                setPagination((prev) => ({
                  ...prev,
                  per_page: Number(e.target.value),
                }))
              }
              className="border border-gray-300 rounded px-3 py-1"
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={15}>15 per page</option>
              <option value={20}>20 per page</option>
            </select>
          )}
        </div>
      </section>

      {/* Team Members Display */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Team Members {pagination.paginate ? "(Paginated)" : "(All)"}
        </h2>

        {pagination.paginate ? (
          // Paginated view
          <div>
            {isLoadingPaginated ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse bg-gray-200 h-32 rounded"
                  ></div>
                ))}
              </div>
            ) : paginatedTeams ? (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  {paginatedTeams.teams.map((member) => (
                    <div
                      key={member.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedMemberId(member.id)}
                    >
                      <TeamMember member={member} />
                    </div>
                  ))}
                </div>

                {paginatedTeams.pagination && (
                  <div className="text-sm text-gray-600">
                    Page {paginatedTeams.pagination.current_page} of{" "}
                    {paginatedTeams.pagination.last_page} (
                    {paginatedTeams.pagination.total} total members)
                  </div>
                )}
              </div>
            ) : null}
          </div>
        ) : (
          // All members view
          <div>
            {isLoadingAll ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse bg-gray-200 h-32 rounded"
                  ></div>
                ))}
              </div>
            ) : allTeams ? (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  {allTeams.teams.slice(0, 8).map((member) => (
                    <div
                      key={member.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedMemberId(member.id)}
                    >
                      <TeamMember member={member} />
                    </div>
                  ))}
                </div>

                {allTeams.total_count && (
                  <div className="text-sm text-gray-600">
                    Showing {Math.min(8, allTeams.teams.length)} of{" "}
                    {allTeams.total_count} total members
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )}
      </section>

      {/* Selected Member Details */}
      {selectedMemberId && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Selected Member Details
          </h2>
          {isLoadingMember ? (
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
          ) : selectedMember ? (
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-lg">{selectedMember.name}</h3>
              <p>
                <strong>Position:</strong> {selectedMember.position}
              </p>
              <p>
                <strong>Location:</strong> {selectedMember.location}
              </p>
              <p>
                <strong>Sort Order:</strong> {selectedMember.sort_order}
              </p>
              <p>
                <strong>Active:</strong>{" "}
                {selectedMember.is_active ? "Yes" : "No"}
              </p>
              <p>
                <strong>Created:</strong>{" "}
                {new Date(selectedMember.created_at).toLocaleDateString()}
              </p>
              <p>
                <strong>Updated:</strong>{" "}
                {new Date(selectedMember.updated_at).toLocaleDateString()}
              </p>

              <button
                onClick={() => setSelectedMemberId(null)}
                className="mt-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Close Details
              </button>
            </div>
          ) : null}
        </section>
      )}

      {/* API Usage Examples */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">API Usage Examples</h2>
        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm">
          <pre>{`// Fetch all team members
const { data: teams } = useTeams();

// Fetch with pagination
const { data: paginatedTeams } = useTeams({ 
  paginate: true, 
  per_page: 10 
});

// Fetch team statistics
const { data: stats } = useTeamStats();

// Fetch single member
const { data: member } = useTeamMember(1);`}</pre>
        </div>
      </section>
    </div>
  );
};
