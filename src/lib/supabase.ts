import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

/**
 * The client is only created when both env variables exist, so the site still
 * works (and the contact form fails gracefully) if Supabase is not configured.
 */
export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export interface ContactPayload {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message: string;
}

export async function submitContactMessage(payload: ContactPayload) {
  if (!supabase) throw new Error('Supabase is not configured');
  const { error } = await supabase.from('contact_messages').insert({
    name: payload.name,
    phone: payload.phone,
    email: payload.email || null,
    service: payload.service || null,
    message: payload.message,
  });
  if (error) throw error;
}
