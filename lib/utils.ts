import { supabase, BUCKET_NAME, FOLDER_NAME, Participant, Category } from './supabase';

/**
 * Fetch all participants from a specific category
 */
export async function getParticipantsByCategory(category: Category): Promise<Participant[]> {
  const { data, error } = await supabase
    .from('prompt-challenge')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching participants:', error);
    throw error;
  }

  return data || [];
}

/**
 * Get a single participant by ID
 */
export async function getParticipantById(id: string): Promise<Participant | null> {
  const { data, error } = await supabase
    .from('prompt-challenge')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching participant:', error);
    return null;
  }

  return data;
}

/**
 * Update participant points
 */
export async function updateParticipantPoints(id: number, points: string): Promise<boolean> {
  const { error } = await supabase
    .from('prompt-challenge')
    .update({ points })
    .eq('id', id);

  if (error) {
    console.error('Error updating points:', error);
    return false;
  }

  return true;
}

/**
 * Get the public URL for a media file from Supabase storage
 */
export function getMediaUrl(mediaPath: string | null): string | null {
  if (!mediaPath) return null;

  // Trim any whitespace
  mediaPath = mediaPath.trim();

  // Check if it's already a full URL
  if (mediaPath.startsWith('http://') || mediaPath.startsWith('https://')) {
    return mediaPath;
  }

  // Check if the path already includes the folder name
  const fullPath = mediaPath.startsWith(FOLDER_NAME + '/')
    ? mediaPath
    : `${FOLDER_NAME}/${mediaPath}`;

  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(fullPath);

  return data.publicUrl;
}

/**
 * Get all media URLs for a participant
 */
export function getParticipantMedia(participant: Participant): string[] {
  const mediaUrls: string[] = [];

  [participant.media1, participant.media2, participant.media3, participant.media4].forEach(media => {
    const url = getMediaUrl(media);
    if (url) mediaUrls.push(url);
  });

  return mediaUrls;
}

/**
 * Check if a URL is a video based on extension
 */
export function isVideoUrl(url: string): boolean {
  const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov', '.avi', '.mkv', '.m4v'];
  const lowerUrl = url.toLowerCase();
  return videoExtensions.some(ext => lowerUrl.endsWith(ext) || lowerUrl.includes(ext + '?'));
}
