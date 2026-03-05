"use client"
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function Home() {
    const [pokemon, setPokemon] = useState([]);

    useEffect(() => {
        const fetchPokemon = async () => {
            try {
                // Limit is verhoogd naar 2000, maar in de praktijk is een lager nummer beter voor performance!
                const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=151"); // Beperkt tot de eerste generatie voor snelheid
                setPokemon(res.data.results);
            } catch (error) {
                console.error("Error fetching Pokémon:", error);
            }
        }

        fetchPokemon();
    }, []);

    // Laadstatus toevoegen
    if (pokemon.length === 0) {
        return (
            <div className="text-center p-10 text-xl text-gray-700 bg-white">
                Laden van Pokémon data...
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto">
                {/* Titel */}
                <h1 className="text-3xl font-bold mb-8 text-gray-900 border-b-2 pb-2">
                    Pokédex
                </h1>

                {/* Grid Container */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                    {pokemon.map((p, index) => (

                        // Item Card
                        <li
                            key={index}
                            // Geen list-style op de <ul>, maar de <li> style als kaart
                            className="list-none bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden
                                       hover:shadow-lg hover:border-blue-400 transition duration-200"
                        >
                            {/* Link Component */}
                            <Link
                                href={`/pokemon/${p.name}`}
                                className="block p-3 flex flex-col items-center justify-center text-center h-full"
                            >
                                {/* Afbeelding (Met een lichte achtergrond voor contrast) */}
                                <div className="bg-gray-100 p-2 rounded-full mb-3">
                                    <img
                                        src={`https://play.pokemonshowdown.com/sprites/gen5/${p.name}.png`}
                                        alt={p.name}
                                        className="w-16 h-16 object-contain"
                                    />
                                </div>

                                {/* Naam */}
                                <span className="capitalize text-sm font-medium text-gray-800 hover:text-blue-600">
                                    {p.name}
                                </span>
                                {/* Index/ID toevoegen voor meer context */}
                                <span className="text-xs text-gray-500 mt-0.5">
                                    #{index + 1}
                                </span>
                            </Link>
                        </li>
                    ))}
                </div>
            </div>
        </div>
    );
}