import CreateChampButton from "@/components/CreateChampButton";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-green-500 to-blue-600 flex flex-col items-center justify-center p-8">
      <header className="text-center mb-12">
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-6">
          <Image src="/img/logo-ligafacil.png" alt="Logo Liga Fácil" width={180} height={120}/>
          <h1 className="text-4xl md:text-5xl font-bold text-white">Liga Fácil</h1>
        </div>
        <p className="text-lg md:text-xl text-white opacity-90">Sistema de Gerenciamento de Campeonatos de Futebol</p>
      </header>

      <main className="bg-white rounded-lg shadow-lg p-8 max-w-4xl w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">Bem-vindo ao Liga Fácil!</h2>
          <p className="text-gray-600">
            Gerencie seus campeonatos de futebol de forma simples e eficiente. Crie torneios, acompanhe jogos e estatísticas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-100 p-6 rounded-lg text-center hover:bg-green-200 transition-colors">
            <h3 className="text-xl font-bold text-green-800 mb-2">Ver Campeonatos</h3>
            <p className="text-green-700 mb-4">Acompanhe os campeonatos ativos e finalizados.</p>
            <Link className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700" href="/dashboard">
              Explorar
            </Link>
          </div>

          <div className="bg-blue-100 p-6 rounded-lg text-center hover:bg-blue-200 transition-colors">
            <h3 className="text-xl font-bold text-blue-800 mb-2">Criar Campeonato</h3>
            <p className="text-blue-700 mb-4">Inicie um novo campeonato e configure as equipes.</p>
            <CreateChampButton />
          </div>

          <div className="bg-yellow-100 p-6 rounded-lg text-center hover:bg-yellow-200 transition-colors">
            <h3 className="text-xl font-bold text-yellow-800 mb-2">Estatísticas</h3>
            <p className="text-yellow-700 mb-4">Veja rankings, artilheiros e muito mais.</p>
            <Link className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700" href="/dashboard">
              Ver
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
