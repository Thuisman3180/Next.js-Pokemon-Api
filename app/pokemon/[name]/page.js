"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { useRouter } from "next/navigation";

function Page() {
    const params = useParams();
    const [pokemon, setPokemon] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const fetchPokemon = async () => {
            try {
                const res = await axios.get(
                    `https://pokeapi.co/api/v2/pokemon/${params.name}`
                );
                setPokemon(res.data);
            } catch (error) {
                console.error("Fout bij ophalen Pokémon:", error);
            }
        };

        if (params.name) {
            fetchPokemon();
        }
    }, [params.name]);

    // Toon "Laden..."
    if (!pokemon) return (
        <div className="p-8 text-center text-xl text-gray-800 bg-white">
            Laden...
        </div>
    );

    return (
        // Lichte, neutrale achtergrond
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-md mx-auto text-black">

                {/* Terugknop: Duidelijk en functioneel */}
                <button
                    onClick={() => router.back()}
                    className="mb-6 px-4 py-2 bg-gray-700 text-white rounded shadow-md hover:bg-gray-600 transition"
                >
                    &larr; Terug
                </button>

                {/* Hoofd Vlak (De Kaart) */}
                <div className="bg-white p-6 border border-gray-300 shadow-lg space-y-6">

                    {/* Sectie: Titel en Afbeelding */}
                    <div className="border-b pb-4 text-center">
                        <h1 className="text-3xl font-bold capitalize text-gray-900 mb-2">
                            {pokemon.name}
                        </h1>
                        <p className="text-lg text-gray-500 mb-4"># {pokemon.id}</p>

                        <img
                            src={pokemon.sprites.front_default}
                            alt={pokemon.name}
                            className="mx-auto w-32 h-32 bg-gray-100 p-2 border"
                        />
                    </div>

                    {/* Sectie: Basis Details */}
                    <div>
                        <h2 className="text-xl font-semibold mb-2 border-b pb-1">Basis Details</h2>
                        <div className="space-y-1 text-gray-700">
                            <p><span className="font-medium">Hoogte:</span> {pokemon.height} dm</p>
                            <p><span className="font-medium">Gewicht:</span> {pokemon.weight} hg</p>
                        </div>
                    </div>

                    {/* Sectie: Types */}
                    <div>
                        <h2 className="text-xl font-semibold mb-2 border-b pb-1">Types</h2>
                        <div className="flex gap-2">
                            {pokemon.types.map((t, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-gray-600 text-white capitalize text-sm rounded"
                                >
                                    {t.type.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Sectie: Abilities */}
                    <div>
                        <h2 className="text-xl font-semibold mb-2 border-b pb-1">Eigenschappen</h2>
                        <ul className="list-disc list-inside ml-4 space-y-1 text-gray-700">
                            {pokemon.abilities.map((a, index) => (
                                <li key={index} className="capitalize">
                                    {a.ability.name.replace('-', ' ')}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Sectie: Stats */}
                    <div>
                        <h2 className="text-xl font-semibold mb-3 border-b pb-1">Statistieken</h2>
                        <div className="space-y-3">
                            {pokemon.stats.map((s, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="capitalize font-medium w-1/3 text-gray-800">{s.stat.name.replace('-', ' ')}</span>
                                        <span className="font-bold text-gray-900">{s.base_stat}</span>
                                    </div>
                                    {/* Stat Bar */}
                                    <div className="h-2 bg-gray-200">
                                        <div
                                            className="bg-blue-500 h-full"
                                            style={{ width: `${Math.min(s.base_stat, 100)}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Page;