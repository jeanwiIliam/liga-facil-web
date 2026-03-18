'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateChampionshipModal({open, onClose}: {open: boolean, onClose: () => void}) {

    const [name, setName] = useState("");
    const router = useRouter();

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    async function handleSubmit() {
        await fetch(`${apiUrl}/championships`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name
            })
        });

        onClose();
        setName("");

        router.push("/dashboard");
    }

    if (!open) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center ">
            <div onClick={onClose} className="fixed inset-0 bg-black/50"/>

            <div className="z-50 bg-white p-6 rounded-lg shadow-lg w-96">

                <h2 className="text-xl font-bold mb-4 text-blue-800">
                Criar campeonato
                </h2>

                <input
                className="border p-2 w-full mb-4 rounded text-black"
                placeholder="Nome do campeonato"
                value={name}
                onChange={(e) => setName(e.target.value)}
                />

                <div className="flex justify-end gap-2">
                    <button onClick={onClose} className="bg-slate-400 px-4 py-2 rounded">
                        Cancelar
                    </button>

                    <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded">
                        Salvar
                    </button>
                </div>

            </div>

        </div>

    )
}
