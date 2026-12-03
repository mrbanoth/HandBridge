import { HelpRequest, requests } from "@/lib/data";
const KEY = "handbridge_requests_v1";
const VOLUNTEER_KEY = "handbridge_volunteer_v1";
export type VolunteerProfile = { name: string; email: string; city: string; skills: string[] };
export function getRequests(): HelpRequest[] {
  if (typeof window === "undefined") return requests;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? [...(parsed as HelpRequest[]), ...requests] : requests;
  } catch { return requests; }
}
export function createRequest(request: HelpRequest) {
  const previous = getCustomRequests();
  localStorage.setItem(KEY, JSON.stringify([request, ...previous]));
  window.dispatchEvent(new Event("handbridge:update"));
}
export function getCustomRequests(): HelpRequest[] {
  if (typeof window === "undefined") return [];
  try { const raw: unknown = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(raw) ? raw as HelpRequest[] : []; }
  catch { return []; }
}
export function saveVolunteer(profile: VolunteerProfile) {
  localStorage.setItem(VOLUNTEER_KEY, JSON.stringify(profile));
  window.dispatchEvent(new Event("handbridge:update"));
}
export function getVolunteer(): VolunteerProfile | null {
  if (typeof window === "undefined") return null;
  try { return JSON.parse(localStorage.getItem(VOLUNTEER_KEY) || "null") as VolunteerProfile | null; }
  catch { return null; }
}
