'use client';

import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { isVideoUrl } from '@/lib/utils';

interface MediaGridProps {
  mediaUrls: string[];
}

export default function MediaGrid({ mediaUrls }: MediaGridProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);

  const openLightbox = (url: string) => {
    setSelectedMedia(url);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedMedia(null);
  };

  if (mediaUrls.length === 0) {
    return (
      <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-lg">
        <p className="text-gray-500">No media assets uploaded</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mediaUrls.map((url, index) => (
          <div
            key={index}
            className="relative group bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transition-transform hover:scale-105"
            onClick={() => openLightbox(url)}
          >
            {isVideoUrl(url) ? (
              <div className="relative aspect-video bg-black">
                <video
                  className="w-full h-full object-contain"
                  controls
                  preload="metadata"
                  playsInline
                  onClick={(e) => e.stopPropagation()}
                >
                  <source src={url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute top-2 right-2 bg-black/60 text-white px-2 py-1 rounded text-xs">
                  Video {index + 1}
                </div>
              </div>
            ) : (
              <>
                <div className="relative aspect-video bg-gray-100">
                  <img
                    src={url}
                    alt={`Media ${index + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxOpen && selectedMedia && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center">
            {isVideoUrl(selectedMedia) ? (
              <video
                className="max-w-full max-h-full object-contain"
                controls
                autoPlay
                playsInline
                preload="auto"
                onClick={(e) => e.stopPropagation()}
              >
                <source src={selectedMedia} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <img
                src={selectedMedia}
                alt="Full size media"
                className="max-w-full max-h-full object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
