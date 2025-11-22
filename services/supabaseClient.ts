import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
// Note: These environment variables must be set in your Vercel project settings
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.warn("Supabase URL or Key is missing. Make sure SUPABASE_URL and SUPABASE_ANON_KEY are set in your .env file.");
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '');