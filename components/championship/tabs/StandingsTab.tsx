"use client";

import Image from "next/image";
import { Trophy, Shield } from "lucide-react";
import { getImageUrl } from "@/lib/api";
import { Championship } from "../../../lib/types";

interface Props {
  championship: Championship;
}

export default function StandingsTab({ championship }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center">
          <Trophy size={24} className="mr-2 text-yellow-600" />
          Tabela de Classificação
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase">
                Pos
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 uppercase">
                Time
              </th>
              <th className="px-4 py-3 text-center text-sm font-bold text-gray-700 uppercase">
                P
              </th>
              <th className="px-4 py-3 text-center text-sm font-bold text-gray-700 uppercase">
                J
              </th>
              <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 uppercase">
                V
              </th>
              <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 uppercase">
                E
              </th>
              <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 uppercase">
                D
              </th>
              <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 uppercase">
                GP
              </th>
              <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 uppercase">
                GC
              </th>
              <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 uppercase">
                SG
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {championship.standings.map((standing) => {
              const team = championship.teams.find(
                (team) => team.id === standing.teamId,
              );

              return (
                <tr key={standing.teamId} className="hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">
                    {standing.position}º
                  </td>

                  <td className="px-4 py-4 text-sm font-medium text-gray-900 flex items-center gap-2">
                    {team?.image ? (
                      <Image
                        src={getImageUrl(team.image)}
                        alt={team.name}
                        width={24}
                        height={24}
                        unoptimized
                      />
                    ) : (
                      <Shield size={24} className="text-gray-500" />
                    )}

                    {standing.teamName}
                  </td>

                  <td className="px-4 py-4 text-center text-gray-900 font-bold">
                    {standing.points}
                  </td>
                  <td className="px-4 py-4 text-center text-gray-900">
                    {standing.matchesPlayed}
                  </td>
                  <td className="px-4 py-4 text-center text-gray-900">
                    {standing.won}
                  </td>
                  <td className="px-4 py-4 text-center text-gray-900">
                    {standing.drawn}
                  </td>
                  <td className="px-4 py-4 text-center text-gray-900">
                    {standing.lost}
                  </td>
                  <td className="px-4 py-4 text-center text-gray-900">
                    {standing.goalsFor}
                  </td>
                  <td className="px-4 py-4 text-center text-gray-900">
                    {standing.goalsAgainst}
                  </td>
                  <td className="px-4 py-4 text-center text-gray-900">
                    {standing.goalsDifference}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
