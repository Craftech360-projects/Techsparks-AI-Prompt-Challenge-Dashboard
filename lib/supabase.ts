import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type definitions for the database
export interface Participant {
  id: number;
  created_at: string;
  unique_id: string | null;
  name: string | null;
  email: string | null;
  mobile: string | null;
  challenge: string | null;
  prompt: string | null;
  link: string | null;
  media1: string | null;
  media2: string | null;
  media3: string | null;
  media4: string | null;
  card: string | null;
  category: string | null;
  points: string | null;
}

// Categories
export const CATEGORIES = [
  'Design a Poster',
  'AI Artistry',
  'Video Generation',
] as const;

export type Category = typeof CATEGORIES[number];

// Bucket configuration
export const BUCKET_NAME = 'prompt-challenge';
export const FOLDER_NAME = 'submissions';
