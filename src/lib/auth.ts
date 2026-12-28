import { useSyncExternalStore } from "react";

// Demo auth kept in the browser. A real app must also check roles on the server.
export type Role = "admin" | "user";
export type AuthUser = { name: string; role: Role };

const STORAGE_KEY = "demo-auth";
const listeners = new Set<() => void>();

function read(): AuthUser | null {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? (JSON.parse(stored) as AuthUser) : null;
}

let currentUser = read();

function setUser(user: AuthUser | null) {
  currentUser = user;
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEY);
  listeners.forEach((listener) => listener());
}

export const getUser = () => currentUser;

export const login = (role: Role) =>
  setUser({ role, name: role === "admin" ? "Asha Admin" : "Uma User" });

export const logout = () => setUser(null);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// For components that must re-render on login and logout.
export const useUser = () => useSyncExternalStore(subscribe, getUser, getUser);
