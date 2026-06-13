import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ===== localStorage Helpers for Waitlist =====
// TODO: Replace localStorage with Supabase/Firebase when backend is connected
// Example Supabase integration:
// import { createClient } from '@supabase/supabase-js'
// const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!)

export interface WaitlistEntry {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  userType: string;
  petType: string;
  mainProblem: string;
  submittedAt: string;
}

const WAITLIST_KEY = "pawsphere_waitlist";

export function saveWaitlistEntry(entry: Omit<WaitlistEntry, "id" | "submittedAt">): WaitlistEntry {
  const entries = getWaitlistEntries();
  const newEntry: WaitlistEntry = {
    ...entry,
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
  };
  entries.push(newEntry);
  
  if (typeof window !== "undefined") {
    localStorage.setItem(WAITLIST_KEY, JSON.stringify(entries));
  }
  
  // TODO: Replace with API call
  // await supabase.from('waitlist').insert(newEntry)
  // or
  // await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify(newEntry) })
  
  return newEntry;
}

export function getWaitlistEntries(): WaitlistEntry[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(WAITLIST_KEY);
  return data ? JSON.parse(data) : [];
}

export function getWaitlistCount(): number {
  return getWaitlistEntries().length;
}
