'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, Edit2, Check } from 'lucide-react';
import { Participant } from '@/lib/supabase';
import { updateParticipantPoints } from '@/lib/utils';

interface ParticipantTableProps {
  participants: Participant[];
  onPointsUpdate?: () => void;
}

export default function ParticipantTable({ participants, onPointsUpdate }: ParticipantTableProps) {
  const [editingPoints, setEditingPoints] = useState<{ [key: number]: string }>({});
  const [savingIds, setSavingIds] = useState<Set<number>>(new Set());

  const handlePointsChange = (id: number, value: string) => {
    setEditingPoints(prev => ({ ...prev, [id]: value }));
  };

  const handleSavePoints = async (id: number) => {
    const points = editingPoints[id];
    if (points === undefined) return;

    setSavingIds(prev => new Set(prev).add(id));

    try {
      const success = await updateParticipantPoints(id, points);
      if (success) {
        setEditingPoints(prev => {
          const newState = { ...prev };
          delete newState[id];
          return newState;
        });
        onPointsUpdate?.();
      } else {
        alert('Failed to save points. Please try again.');
      }
    } catch (error) {
      console.error('Error saving points:', error);
      alert('An error occurred while saving points.');
    } finally {
      setSavingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-gray/95 backdrop-blur-sm shadow-lg overflow-hidden">
        <thead>
          <tr className="bg-red-600 text-white">
            <th className="px-6 py-4 text-left font-semibold">Player ID</th>
            <th className="px-6 py-4 text-left font-semibold">Name</th>
            <th className="px-6 py-4 text-left font-semibold">Category</th>
            <th className="px-6 py-4 text-left font-semibold">Points</th>
            <th className="px-6 py-4 text-left font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {participants.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                No participants found for this category
              </td>
            </tr>
          ) : (
            participants.map((participant, index) => {
              const currentPoints = editingPoints[participant.id] ?? participant.points ?? '';
              const isSaving = savingIds.has(participant.id);
              const hasChanges = editingPoints[participant.id] !== undefined;

              return (
                <tr
                  key={participant.id}
                  className={`border-b border-gray-200 text-black hover:bg-gray-50 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                  }`}
                >
                  <td className="px-6 py-4 font-mono text-sm">{participant.unique_id || `ID-${participant.id}`}</td>
                  <td className="px-6 py-4 font-medium">{participant.name || 'N/A'}</td>
                  <td className="px-6 py-4">{participant.category}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={currentPoints}
                        onChange={(e) => handlePointsChange(participant.id, e.target.value)}
                        className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="0"
                        min="0"
                      />
                      <span className="text-sm text-gray-500">PTS</span>
                      {hasChanges && (
                        <button
                          onClick={() => handleSavePoints(participant.id)}
                          disabled={isSaving}
                          className="ml-2 p-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                          title="Save points"
                        >
                          {isSaving ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Check className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      href={`/participant/${participant.id}`}
                      className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      View Assets
                    </Link>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
