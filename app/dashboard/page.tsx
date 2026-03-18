import Image from "next/image";
import { getImageUrl } from "@/lib/api";
import { Shield } from 'lucide-react';
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import CreateChampButton from "@/components/CreateChampButton";

interface Championship {
  id: number;
  name: string;
}

interface Team {
  id: number;
  name: string;
  image: string;
}

export default async function Dashboard() {

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  const response = await fetch(`${apiUrl}/championships`, {
    cache: "no-store",
  });

  const championships: Championship[] = await response.json();

  const championshipsWithTeams = await Promise.all(
    championships.map(async (championship) => {
      const teamsResponse = await fetch(
        `${apiUrl}/championships/${championship.id}/teams`,
        { cache: "no-store" },
      );

      const teams: Team[] = await teamsResponse.json();

      return {
        ...championship,
        teams,
      };
    }),
  );
  
  return (
    <div className="min-h-screen bg-slate-100  p-8">
      <header className="mb-8">
              <div className="flex items-center mb-4">
        <Link
          href="/"
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar à Home
        </Link>
      </div>
        <h1 className="text-4xl font-bold text-slate-700 mb-2">
            <Image src="/img/logo-ligafacil.png" alt="Logo Liga Fácil" width={80} height={80} className="inline-block mr-2"/>
          Dashboard - Liga Fácil
        </h1>
        <p className="text-gray-800 text-lg">
          Gerencie seus campeonatos, times, partidas e classificações
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {championshipsWithTeams.map((championship) => (
          <Link key={championship.id} href={`/dashboard/${championship.id}`}>
              <div
                className="bg-white rounded-lg shadow-md p-6 hover:scale-101 hover:cursor-pointer hover:shadow-xl transition-all duration-50"
              >
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  {championship.name}
                </h2>

                <div className="mb-4">
                  <h3 className="text-xl font-medium text-gray-700 mb-2">Times</h3>
                  <ul className="list-disc list-inside text-sm text-gray-800 space-y-1">
                    {championship.teams && championship.teams.length > 0 ? (
                      championship.teams.map((team) => (
              
                        <li key={team.id} className="flex items-center gap-1 text-base">
                            {team.image ? (
                            <Image
                              src={getImageUrl(team.image)}
                              alt={team.name}
                              width={25}
                              height={25}
                              className="rounded-full"
                              unoptimized
                            />
                            ) : (
                                <Shield size={25} className="text-gray-500" />
                            )}
                          {team.name}
                        </li>
                      ))
                    ) : (
                      <li>Ainda não há times cadastrados</li>
                    )}
                  </ul>
                </div>
              </div>
          </Link>
        ))}
      </div>

      {championshipsWithTeams.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">Nenhum campeonato encontrado.</p>
          <CreateChampButton />
        </div>
      )}
    </div>
  );
}
