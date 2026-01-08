import { create } from "zustand";
import { databases, account, Player, getRankFromLevel, getXpForLevel } from "@/lib/appwrite";

interface GameState {
  // State
  user: Player | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchPlayer: () => Promise<void>;
  addXP: (amount: number) => Promise<void>;
  logout: () => void;
  setUser: (user: Player | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID || "";
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID || "";

export const useGameStore = create<GameState>((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),

  fetchPlayer: async () => {
    set({ isLoading: true, error: null });
    try {
      const currentUser = await account.get();
      
      // Try to fetch existing player document
      let player: Player | null = null;
      try {
        const documents = await databases.listDocuments(DATABASE_ID, COLLECTION_ID, [
          `equal("ownerId", "${currentUser.$id}")`,
        ]);
        
        if (documents.documents.length > 0) {
          player = documents.documents[0] as unknown as Player;
        }
      } catch (error) {
        console.log("No player document found, will create new one");
      }

      // If no player document exists, create one with default stats
      if (!player) {
        const newPlayer: Player = {
          ownerId: currentUser.$id,
          name: currentUser.name || "Player",
          email: currentUser.email,
          level: 1,
          xp: 0,
          rank: "E",
          totalXp: 0,
        };

        const createdDoc = await databases.createDocument(
          DATABASE_ID,
          COLLECTION_ID,
          "unique()",
          newPlayer
        );
        player = createdDoc as unknown as Player;
      }

      set({ user: player, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to fetch player";
      set({ error: errorMessage, isLoading: false });
      console.error("fetchPlayer error:", error);
    }
  },

  addXP: async (amount: number) => {
    const state = get();
    if (!state.user) return;

    const updatedXp = state.user.xp + amount;
    const xpForNextLevel = getXpForLevel(state.user.level);
    
    let newLevel = state.user.level;
    let newXp = updatedXp;

    // Check if leveled up
    if (newXp >= xpForNextLevel) {
      newLevel = state.user.level + 1;
      newXp = newXp - xpForNextLevel; // Carry over excess XP
    }

    const newRank = getRankFromLevel(newLevel);
    const newTotalXp = (state.user.totalXp || 0) + amount;

    // Optimistic update
    const updatedUser: Player = {
      ...state.user,
      xp: newXp,
      level: newLevel,
      rank: newRank,
      totalXp: newTotalXp,
    };
    set({ user: updatedUser });

    // Sync to Appwrite
    try {
      await databases.updateDocument(DATABASE_ID, COLLECTION_ID, state.user.$id || "", {
        xp: newXp,
        level: newLevel,
        rank: newRank,
        totalXp: newTotalXp,
      });
    } catch (error) {
      console.error("Failed to sync XP to Appwrite:", error);
      // Revert optimistic update on error
      set({ user: state.user });
    }
  },

  logout: () => {
    set({ user: null, isLoading: false, error: null });
  },
}));
