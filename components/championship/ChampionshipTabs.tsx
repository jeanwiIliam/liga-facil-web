import { Trophy, Calendar, Info } from "lucide-react";
import { TabType } from "../../lib/types";

interface Props {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function ChampionshipTabs({ activeTab, setActiveTab }: Props) {
  return (
    <div className="mb-8">
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab("about")}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
              activeTab === "about"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-400"
            }`}
          >
            <Info size={18} />
            <span>Sobre</span>
          </button>
          <button
            onClick={() => setActiveTab("standings")}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
              activeTab === "standings"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-400"
            }`}
          >
            <Trophy size={18} />
            <span>Tabela</span>
          </button>
          <button
            onClick={() => setActiveTab("rounds")}
            className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
              activeTab === "rounds"
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-400"
            }`}
          >
            <Calendar size={18} />
            <span>Rodadas</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
