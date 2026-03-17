"use client"
import { useState } from "react";
import CreateChampModal from "./CreateChampModal";

export default function CreateChampButton() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Criar Campeonato
            </button>
            <CreateChampModal open={isModalOpen} onClose={() => setIsModalOpen(!isModalOpen)} />
        </>
    );
}