"use client";
import { useEffect, useState } from "react";

interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeScore: number | null;
  awayScore: number | null;
  round: number;
}

interface Props {
  open: boolean;
  match: Match;
  onClose: () => void;
  onUpdated?: (updatedMatch: Match) => void;
}

export default function UpdateScoreModal({
  open,
  match,
  onClose,
  onUpdated,
}: Props) {
  const [homeScore, setHomeScore] = useState(match.homeScore ?? 0);
  const [awayScore, setAwayScore] = useState(match.awayScore ?? 0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setHomeScore(match.homeScore ?? 0);
    setAwayScore(match.awayScore ?? 0);
  }, [match]);

  if (!open) return null;

  async function handleSubmit() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    setLoading(true);

    try {
      const res = await fetch(`${apiUrl}/matches/${match.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ homeScore, awayScore }),
      });

      if (!res.ok) throw new Error("Erro ao atualizar placar");

      const updatedMatch = await res.json();
      onUpdated?.(updatedMatch);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <div onClick={onClose} className="fixed inset-0 bg-black/50" />

      <div className="z-50 bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4 text-blue-800">
          Atualizar placar
        </h2>

        <div className="flex gap-4 mb-4">
          <div className="flex-1">
            <label className="block mb-1 font-medium text-black">{match.homeTeam}</label>
            <input
              type="number"
              className="border p-2 w-full rounded text-black"
              value={homeScore}
              onChange={(e) => setHomeScore(Number(e.target.value))}
            />
          </div>

          <div className="flex-1">
            <label className="block mb-1 font-medium text-black">{match.awayTeam}</label>
            <input
              type="number"
              className="border p-2 w-full rounded text-black"
              value={awayScore}
              onChange={(e) => setAwayScore(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="bg-slate-400 px-4 py-2 rounded hover:cursor-pointer"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:cursor-pointer"
            disabled={loading}
          >
            {loading ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </div>
    </div>
  );
}
