"use client";

import Image from "next/image";
import { PencilIcon, Shield, ShieldCheck } from "lucide-react";
import { getImageUrl } from "@/lib/api";
import { Championship, Team } from "@/lib/types";
import { useState } from "react";
import CreateTeamModal from "@/components/CreateTeamModal";
import UpdateTeamModal from "@/components/UpdateTeamModal";

interface Props {
  championship: Championship;
  onTeamAdded?: (newTeam: Team) => void;
  onTeamUpdated?: (updatedTeam: Team) => void;
}

export default function AboutTab({
  championship,
  onTeamAdded,
  onTeamUpdated,
}: Props) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);

  const handleTeamAdded = (newTeam: Team) => {
    onTeamAdded?.(newTeam);
  };

  const handleTeamUpdated = (updatedTeam: Team) => {
    onTeamUpdated?.(updatedTeam);
  };
  return (
    <div className="space-y-8">
      {/* Descrição do Campeonato */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Sobre o Campeonato
        </h3>

        <p className="text-gray-600">
          Bem-vindo ao {championship.name}! Aqui você encontra todas as
          informações sobre os times participantes, tabela de classificação e
          rodadas.
        </p>
        <p className="text-gray-600">
          Para gerar partidas, adicione uma quantidade par de times no
          campeonato.
        </p>
      </div>

      {/* Times Participantes */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-800 flex items-center">
            <ShieldCheck size={24} className="mr-2 text-blue-600" />
            Times Participantes ({championship.teams.length})
          </h3>
          {championship.matches.length === 0 && (
            <button
              onClick={() => {
                if (championship.matches.length === 0) {
                  setIsModalOpen(true);
                }
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:cursor-pointer hover:bg-blue-700"
            >
              Adicionar Time
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {championship.teams.map((team) => (
            <div
              key={team.id}
              className="bg-gray-100 rounded-lg p-4 flex items-center space-x-4 hover:bg-gray-200 transition-colors relative"
            >
              {team.image ? (
                <Image
                  src={getImageUrl(team.image)}
                  alt={team.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                  unoptimized
                />
              ) : (
                <Shield size={48} className="text-gray-500" />
              )}

              <h4 className="font-semibold text-gray-800">{team.name}</h4>
              <PencilIcon
                size={28}
                className="absolute top-0 right-0 bg-blue-500 p-1 rounded hover:cursor-pointer"
                onClick={() => {
                  setSelectedTeam(team);
                  setIsEditModalOpen(true);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {championship.teams.length}
          </div>
          <div className="text-gray-600">Times</div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {new Set(championship.matches.map((m) => m.round)).size}
          </div>
          <div className="text-gray-600">Rodadas</div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {championship.matches.length}
          </div>
          <div className="text-gray-600">Partidas</div>
        </div>
      </div>

      <CreateTeamModal
        open={isModalOpen}
        championshipId={championship.id.toString()}
        onClose={() => setIsModalOpen(false)}
        onTeamAdded={handleTeamAdded}
      />

      <UpdateTeamModal
        open={isEditModalOpen}
        team={selectedTeam}
        championshipId={championship.id.toString()}
        onClose={() => setIsEditModalOpen(false)}
        onTeamUpdated={handleTeamUpdated}
      />
    </div>
  );
}
