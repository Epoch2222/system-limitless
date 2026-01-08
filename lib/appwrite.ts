import { Client, Account, Databases } from "appwrite";

// Initialize Appwrite Client
const client = new Client();

client
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT || "https://cloud.appwrite.io/v1")
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID || "");

// Note: Platform is automatically detected by Appwrite SDK

// Initialize Services
export const account = new Account(client);
export const databases = new Databases(client);

export { client };

// Type definitions for Player document
export interface Player {
  $id?: string;
  ownerId: string;
  name: string;
  email: string;
  level: number;
  xp: number;
  rank: "E" | "D" | "C" | "B" | "A" | "S";
  totalXp: number; // Lifetime XP
  createdAt?: string;
  updatedAt?: string;
}

// Helper function to get rank from level
export function getRankFromLevel(level: number): "E" | "D" | "C" | "B" | "A" | "S" {
  if (level < 10) return "E";
  if (level < 20) return "D";
  if (level < 30) return "C";
  if (level < 40) return "B";
  if (level < 50) return "A";
  return "S";
}

// Helper function to get XP required for next level
export function getXpForLevel(level: number): number {
  return level * 1000;
}
