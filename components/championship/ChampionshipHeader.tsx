import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface Props {
  name: string;
}

export default function ChampionshipHeader({ name }: Props) {
  return (
    <header className="mb-8 bg-transparent">
      <div className="flex items-center mb-4">
        <Link
          href="/dashboard"
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar ao Dashboard
        </Link>
      </div>

      <h1 className="text-3xl font-bold text-gray-800 mb-2">{name}</h1>

      <p className="text-gray-700">
        Gerencie e acompanhe todas as informações do campeonato
      </p>
    </header>
  );
}