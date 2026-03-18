"use client";

import { useEffect, useState } from "react";
import { Championship, Match, TabType, Team } from "@/lib/types";
import Loading from "./loading";
import ChampionshipHeader from "@/components/championship/ChampionshipHeader";
import ChampionshipTabs from "@/components/championship/ChampionshipTabs";
import AboutTab from "@/components/championship/tabs/AboutTab";
import StandingsTab from "@/components/championship/tabs/StandingsTab";
import RoundsTab from "@/components/championship/tabs/RoundsTab";

export default function ChampionshipDashboard({
  params,
}: {
  params: Promise<{ championshipId: string }>;
}) {
  const [championshipId, setChampionshipId] = useState<string>("");
  const [championship, setChampionship] = useState<Championship | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>("about");
  const [loading, setLoading] = useState(true);

  const handleMatchesGenerated = (newMatches: Match[]) => {
    setChampionship((prev) =>
      prev
        ? {
            ...prev,
            matches: newMatches,
          }
        : prev,
    );
  };

  const handleMatchUpdated = async (updatedMatch: Match) => {
    setChampionship((prev) =>
      prev
        ? {
            ...prev,
            matches: prev.matches.map((m) =>
              m.id === updatedMatch.id ? updatedMatch : m,
            ),
          }
        : prev,
    );

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!championshipId) return;
    try {
      const standingsResponse = await fetch(
        `${apiUrl}/championships/${championshipId}/standings`,
      );
      const standings = await standingsResponse.json();
      setChampionship((prev) =>
        prev
          ? {
              ...prev,
              standings: standings || prev.standings,
            }
          : prev,
      );
    } catch (error) {
      console.error("Erro ao atualizar a classificação:", error);
    }
  };

  const handleTeamAdded = (newTeam: Team) => {
    setChampionship((prev) =>
      prev
        ? {
            ...prev,
            teams: [...prev.teams, newTeam],
          }
        : prev,
    );
  };

  const handleTeamUpdated = (updatedTeam: Team) => {
    setChampionship((prev) =>
      prev
        ? {
            ...prev,
            teams: prev.teams.map((t) =>
              t.id === updatedTeam.id ? updatedTeam : t,
            ),
          }
        : prev,
    );
  };

  useEffect(() => {
    const fetchParams = async () => {
      const resolvedParams = await params;
      setChampionshipId(resolvedParams.championshipId);
    };
    fetchParams();
  }, [params]);

  useEffect(() => {
    if (!championshipId) return;

    const fetchChampionshipData = async () => {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      try {
        setLoading(true);

        const champResponse = await fetch(
          `${apiUrl}/championships/${championshipId}`,
        );
        const champData = await champResponse.json();

        const teamsResponse = await fetch(
          `${apiUrl}/championships/${championshipId}/teams`,
        );
        const teams = await teamsResponse.json();

        const standingsResponse = await fetch(
          `${apiUrl}/championships/${championshipId}/standings`,
        );
        const standings = await standingsResponse.json();

        const matchesResponse = await fetch(
          `${apiUrl}/championships/${championshipId}/matches`,
        );
        const matches = await matchesResponse.json();

        setChampionship({
          ...champData,
          teams: teams || [],
          standings: standings || [],
          matches: matches || [],
        });
      } catch (error) {
        console.error("Erro ao buscar dados do campeonato:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchChampionshipData();
  }, [championshipId]);

  if (loading) {
    return <Loading />;
  }

  if (!championship) {
    return (
      <div className="min-h-screen bg-gray-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Campeonato não encontrado.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <ChampionshipHeader name={championship.name} />

      <ChampionshipTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <div>
        {activeTab === "about" && (
          <AboutTab
            championship={championship}
            onTeamAdded={handleTeamAdded}
            onTeamUpdated={handleTeamUpdated}
          />
        )}
        {activeTab === "standings" && (
          <StandingsTab championship={championship} />
        )}
        {activeTab === "rounds" && (
          <RoundsTab
            matches={championship.matches}
            teams={championship.teams}
            onMatchUpdated={handleMatchUpdated}
            onMatchesGenerated={handleMatchesGenerated}
            championshipId={championshipId}
          />
        )}
      </div>
    </div>
  );
}
