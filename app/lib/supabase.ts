import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Returns null if keys aren't configured yet — app falls back to demo mode
export const supabase =
  supabaseUrl && supabaseUrl !== 'https://your-project.supabase.co'
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const DEMO_EMAIL    = process.env.NEXT_PUBLIC_DEMO_EMAIL    || 'demo@balmitramandal.com';
export const DEMO_PASSWORD = process.env.NEXT_PUBLIC_DEMO_PASSWORD || 'Ganesh@2026';

export type AuthUser = {
  id: string;
  email: string;
  name?: string;
};

// Sign in — uses Supabase if configured, otherwise demo mode
export async function signIn(email: string, password: string): Promise<{ user: AuthUser | null; error: string | null }> {
  // Demo mode
  if (!supabase) {
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      return { user: { id: 'demo-user', email, name: 'Demo Admin' }, error: null };
    }
    return { user: null, error: 'Invalid credentials. Use the demo account.' };
  }
  // Supabase
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { user: null, error: error.message };
  return { user: { id: data.user.id, email: data.user.email!, name: data.user.user_metadata?.name }, error: null };
}

export async function signOut() {
  if (supabase) await supabase.auth.signOut();
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (!supabase) {
    // Check localStorage for demo session
    if (typeof window === 'undefined') return null;
    const s = localStorage.getItem('bmm_demo_session');
    return s ? JSON.parse(s) : null;
  }
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  return { id: data.user.id, email: data.user.email!, name: data.user.user_metadata?.name };
}
