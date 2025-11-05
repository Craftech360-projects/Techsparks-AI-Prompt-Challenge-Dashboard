import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ozkbnimjuhaweigscdby.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96a2JuaW1qdWhhd2VpZ3NjZGJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTEyODc4NDYsImV4cCI6MjA2Njg2Mzg0Nn0.C4OgN-JEBX9ZqnRDXU9XmGnED2pCh3kI82GrHPXtq8U';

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
  'Create a Logo',
  'Reverse Engineer It',
  'Create a Website',
  'Make a Video'
] as const;

export type Category = typeof CATEGORIES[number];

// Bucket configuration
export const BUCKET_NAME = 'prompt-challenge';
export const FOLDER_NAME = 'submissions';
