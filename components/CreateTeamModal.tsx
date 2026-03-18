"use client";
import { useState } from "react";
import { Team } from "@/lib/types";

interface Props {
  open: boolean;
  championshipId: string;
  onClose: () => void;
  onTeamAdded?: (newTeam: Team) => void;
}

export default function CreateTeamModal({
  open,
  championshipId,
  onClose,
  onTeamAdded,
}: Props) {
  const [name, setName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  async function handleSubmit() {

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!name.trim()) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append(
        "teamRequest",
        new Blob([JSON.stringify({ name: name.trim() })], {
          type: "application/json",
        }),
      );

      if (image) {
        formData.append("image", image);
      }

      const res = await fetch(
        `${apiUrl}/championships/${championshipId}/teams`,
        {
          method: "POST",
          body: formData,
        },
      );

      if (!res.ok) {
        const text = await res.text();
        console.error(text);
        throw new Error("Erro ao adicionar time");
      }

      const newTeam = await res.json();
      onTeamAdded?.(newTeam);
      onClose();
      setName("");
      setImage(null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center hover:cursor-pointer">
      <div onClick={onClose} className="fixed inset-0 bg-black/50" />

      <div className="z-50 bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4 text-blue-800">Adicionar Time</h2>

        <div className="space-y-4 mb-4">
          <div>
            <label className="block mb-1 font-medium text-gray-800">
              Nome do Time
            </label>
            <input
              type="text"
              className="border p-2 w-full rounded text-black"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite o nome do time"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-800">
              Imagem (opcional)
            </label>
            <input
              type="file"
              className="border p-2 w-full rounded text-black"
              accept="image/*"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="bg-slate-400 px-4 py-2 rounded"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded"
            disabled={loading || !name.trim()}
          >
            {loading ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </div>
    </div>
  );
}
