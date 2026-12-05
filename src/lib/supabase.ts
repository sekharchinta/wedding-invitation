import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('https://') &&
    supabaseAnonKey.length > 20
);

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured || !supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return client;
}

export interface RSVPSubmissionInput {
  fullName: string;
  attending: boolean;
  guestCount: number;
  message: string;
  honeypot?: string;
}

export interface RSVPSubmissionResult {
  ok: boolean;
  mode: 'live' | 'demo';
  message: string;
}

const COOLDOWN_KEY = 'wedding_rsvp_last_submit_ms';
const COOLDOWN_WINDOW_MS = 30_000;

export function sanitizeText(value: string, maxLength: number): string {
  return value.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export async function submitRsvp(
  input: RSVPSubmissionInput
): Promise<RSVPSubmissionResult> {
  // Honeypot anti-spam check
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return {
      ok: false,
      mode: isSupabaseConfigured ? 'live' : 'demo',
      message: 'Submission could not be processed. Please try again.',
    };
  }

  // Client-side duplicate submission / rapid-repeat guard
  if (typeof window !== 'undefined') {
    const lastSubmit = Number(window.sessionStorage.getItem(COOLDOWN_KEY) || '0');
    if (Date.now() - lastSubmit < COOLDOWN_WINDOW_MS) {
      return {
        ok: false,
        mode: isSupabaseConfigured ? 'live' : 'demo',
        message: 'A response was just submitted. Please wait a moment before sending another.',
      };
    }
  }

  const cleanName = sanitizeText(input.fullName, 120);
  const cleanMessage = sanitizeText(input.message, 600);
  const safeGuestCount = input.attending ? Math.max(1, input.guestCount) : 0;

  const supabase = getSupabaseClient();

  if (!supabase) {
    // Explicit Demo Preview Mode — never claim the response was persisted!
    await new Promise((resolve) => setTimeout(resolve, 450));
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()));
    }
    return {
      ok: true,
      mode: 'demo',
      message:
        'Demo preview only: your response was validated locally and has not been saved to a backend database yet.',
    };
  }

  const { error } = await supabase.from('rsvps').insert([
    {
      full_name: cleanName,
      attending: input.attending,
      guest_count: safeGuestCount,
      message: cleanMessage || null,
    },
  ]);

  if (error) {
    return {
      ok: false,
      mode: 'live',
      message: 'Unable to save your RSVP right now. Please try again in a moment.',
    };
  }

  if (typeof window !== 'undefined') {
    window.sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()));
  }

  return {
    ok: true,
    mode: 'live',
    message: 'Thank you — your RSVP has been warmly received and recorded.',
  };
}
