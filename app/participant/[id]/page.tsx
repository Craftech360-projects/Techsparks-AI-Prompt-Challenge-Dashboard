"use client";

import { useEffect, useState } from "react";

// This page should be dynamically rendered
export const dynamic = "force-dynamic";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Mail,
  Phone,
  User,
  Tag,
  FileText,
} from "lucide-react";
import MediaGrid from "@/components/MediaGrid";
import { Participant } from "@/lib/supabase";
import { getParticipantById, getParticipantMedia } from "@/lib/utils";

export default function ParticipantDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [participant, setParticipant] = useState<Participant | null>(null);
  const [loading, setLoading] = useState(true);
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);

  useEffect(() => {
    loadParticipant();
  }, [params.id]);

  const loadParticipant = async () => {
    setLoading(true);
    try {
      const data = await getParticipantById(params.id as string);
      if (data) {
        setParticipant(data);
        const urls = getParticipantMedia(data);
        setMediaUrls(urls);
      }
    } catch (error) {
      console.error("Error loading participant:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!participant) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-3xl font-bold text-white bg-black/50 backdrop-blur-sm px-6 py-3 rounded-lg">
          Participant not found
        </h1>
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 bg-black/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md hover:bg-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        {/* Header */}
        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold mb-6 text-gray-900">
            Participant Details
          </h1>

          {/* Player Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-red-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Player ID</p>
                  <p className="font-mono font-medium text-lg text-black">
                    {participant.unique_id || `ID-${participant.id}`}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-red-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-medium text-lg text-black">
                    {participant.name || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-red-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-black">{participant.email || "N/A"}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-red-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Mobile</p>
                  <p className="font-medium text-black">{participant.mobile || "N/A"}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Tag className="w-5 h-5 text-red-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-medium text-lg text-black">
                    {participant.category || "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-red-600 mt-1" />
                <div>
                  <p className="text-sm text-gray-500">Challenge</p>
                  <p className="font-medium text-lg text-black">
                    {participant.challenge || "N/A"}
                  </p>
                </div>
              </div>

              {participant.link && (
                <div className="flex items-start gap-3">
                  <ExternalLink className="w-5 h-5 text-red-600 mt-1" />
                  <div>
                    <p className="text-sm text-gray-500">Hosted Application</p>
                    <a
                      href={participant.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center gap-1"
                    >
                      View Live Demo
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Prompt Section */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-900">
              Prompt Submitted
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-gray-800 whitespace-pre-wrap">
                {participant.prompt || "No prompt provided"}
              </p>
            </div>
          </div>
        </div>

        {/* Media Assets Section */}
        <div className="bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">
            Submitted Assets
          </h2>
          <MediaGrid mediaUrls={mediaUrls} />
        </div>
      </div>
    </div>
  );
}
