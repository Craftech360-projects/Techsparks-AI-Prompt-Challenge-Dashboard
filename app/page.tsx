"use client";

import { useState, useEffect } from "react";

// This page should be dynamically rendered
export const dynamic = "force-dynamic";
import Image from "next/image";
import CategoryFilter from "@/components/CategoryFilter";
import ParticipantTable from "@/components/ParticipantTable";
import { Category, Participant } from "@/lib/supabase";
import { getParticipantsByCategory } from "@/lib/utils";

export default function Home() {
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("Design a Poster");
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadParticipants();
  }, [selectedCategory]);

  const loadParticipants = async () => {
    setLoading(true);
    try {
      const data = await getParticipantsByCategory(selectedCategory);
      setParticipants(data);
    } catch (error) {
      console.error("Error loading participants:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          {/* Left decorative elements */}
          

          {/* Center Title */}
          <div className="flex-1 text-center mt-4">
            <h1 className="text-7xl text-black font-bold">
              Challenge Dashboard
            </h1>
          </div>          
        </div>

        {/* Category Filter */}
        <div className="mb-6 flex items-center gap-4">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <ParticipantTable
            participants={participants}
            onPointsUpdate={loadParticipants}
          />
        )}
      </div>
    </div>
  );
}
