"use client";

import { useState } from "react";
import { Calendar, Shield } from "lucide-react";
import Image from "next/image";
import { Match, Team } from "../../../lib/types";
import { getImageUrl } from "@/lib/api";
import UpdateScoreModal from "@/components/UpdateScoreModal";

interface Props {
  matches: Match[];
  teams: Team[];
  onMatchUpdated?: (updatedMatch: Match) => void;
  onMatchesGenerated?: (newMatches: Match[]) => void;
  championshipId: string;
}

export default function RoundsTab({
  matches,
  teams,
  onMatchUpdated,
  onMatchesGenerated,
  championshipId,
}: Props) {
  const [selectedRound, setSelectedRound] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [generating, setGenerating] = useState(false);

  const handleUpdatedMatch = (updatedMatch: Match) => {
    setSelectedMatch((prev) =>
      prev?.id === updatedMatch.id ? updatedMatch : prev,
    );

    onMatchUpdated?.(updatedMatch);
  };

  const handleGenerateMatches = async () => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (teams.length % 2 !== 0) {
      alert("O número de times deve ser par para gerar as partidas.");
      return;
    }

    setGenerating(true);
    try {
      const res = await fetch(
        `${apiUrl}/championships/${championshipId}/generate-matches`,
        {
          method: "POST",
        },
      );

      if (!res.ok) throw new Error("Erro ao gerar partidas");

      const newMatches = await res.json();
      onMatchesGenerated?.(newMatches);
    } catch (error) {
      console.error(error);
      alert("Erro ao gerar partidas");
    } finally {
      setGenerating(false);
    }
  };

  const findTeamByName = (name: string): Team | undefined => {
    return teams.find((team) => team.name === name);
  };

  if (!matches || matches.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Nenhuma partida encontrada.</p>
          <button
            onClick={handleGenerateMatches}
            disabled={generating || teams.length % 2 !== 0}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
          >
            {generating ? "Gerando..." : "Gerar Partidas"}
          </button>
          {teams.length % 2 !== 0 && (
            <p className="text-red-500 text-sm mt-2">
              O número de times deve ser par para gerar as partidas.
            </p>
          )}
        </div>
      </div>
    );
  }

  const roundsMap = matches.reduce(
    (acc, match) => {
      if (!acc[match.round]) {
        acc[match.round] = [];
      }

      acc[match.round].push(match);

      return acc;
    },
    {} as Record<number, Match[]>,
  );

  const roundNumbers = Object.keys(roundsMap)
    .map(Number)
    .sort((a, b) => a - b);

  const currentRound = selectedRound ?? roundNumbers[0];
  const selectedMatches = roundsMap[currentRound] || [];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 flex items-center mb-4">
            <Calendar size={24} className="mr-2 text-purple-600" />
            Rodadas e Partidas ({roundNumbers.length} rodadas)
          </h3>
          <select
            value={currentRound}
            onChange={(e) => setSelectedRound(Number(e.target.value))}
            className="block w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md text-slate-800"
          >
            {roundNumbers.map((round) => (
              <option key={round} value={round}>
                Rodada {round}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h4 className="text-lg font-semibold text-gray-800">
          Rodada {currentRound}
        </h4>

        <p className="text-gray-700 my-4">
          Selecione a partida para alterar o placar. Somente partidas com placar definido são consideradas como finalizadas.
        </p>

        <div className="space-y-3">
          {selectedMatches.map((match) => {
            const isFinished =
              match.homeScore !== null && match.awayScore !== null;
            let homeResult: "won" | "lost" | "drawn" | null = null;
            let awayResult: "won" | "lost" | "drawn" | null = null;
            if (match.homeScore !== null && match.awayScore !== null) {
              if (match.homeScore > match.awayScore) {
                homeResult = "won";
                awayResult = "lost";
              } else if (match.homeScore < match.awayScore) {
                homeResult = "lost";
                awayResult = "won";
              } else {
                homeResult = "drawn";
                awayResult = "drawn";
              }
            }
            const resultClasses = {
              won: "bg-green-100",
              lost: "bg-red-100",
              drawn: "bg-slate-200",
            };
            return (
              <div
                key={match.id}
                className="grid grid-cols-[2fr_0.5fr_2fr] items-center bg-gray-50 rounded-lg hover:shadow-md hover:cursor-pointer transition-shadow"
                onClick={() => {
                  setSelectedMatch(match);
                  setIsModalOpen(true);
                }}
              >
                <div
                  className={`text-right p-6 font-medium text-slate-800 ${homeResult ? resultClasses[homeResult] : ""} flex items-center justify-end space-x-2`}
                >
                  <span className="text-lg">{match.homeTeam}</span>
                  {(() => {
                    const homeTeam = findTeamByName(match.homeTeam);
                    return homeTeam?.image ? (
                      <Image
                        src={getImageUrl(homeTeam.image)}
                        alt={`Escudo de ${match.homeTeam}`}
                        width={30}
                        height={30}
                        className="rounded-full object-cover"
                        unoptimized
                      />
                    ) : (
                      <Shield size={30} className="text-gray-500" />
                    );
                  })()}
                </div>

                <div className="text-center text-2xl font-bold text-blue-900">
                  {isFinished
                    ? `${match.homeScore} - ${match.awayScore}`
                    : "vs"}
                </div>

                <div
                  className={`text-left p-6 font-medium text-slate-800 ${awayResult ? resultClasses[awayResult] : ""} flex items-center space-x-2`}
                >
                  {(() => {
                    const awayTeam = findTeamByName(match.awayTeam);
                    return awayTeam?.image ? (
                      <Image
                        src={getImageUrl(awayTeam.image)}
                        alt={`Escudo de ${match.awayTeam}`}
                        width={30}
                        height={30}
                        className="rounded-full object-cover"
                        unoptimized
                      />
                    ) : (
                      <Shield size={30} className="text-gray-500" />
                    );
                  })()}
                  <span className="text-lg">{match.awayTeam}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selectedMatch && (
        <UpdateScoreModal
          open={isModalOpen}
          match={selectedMatch}
          onClose={() => setIsModalOpen(false)}
          onUpdated={handleUpdatedMatch}
        />
      )}
    </div>
  );
}
