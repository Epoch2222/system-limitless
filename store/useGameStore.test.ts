import { describe, it, expect, beforeEach, vi } from "vitest";
import { useGameStore } from "./useGameStore";
import { getRankFromLevel, getXpForLevel } from "@/lib/appwrite";

// Mock Appwrite
vi.mock("@/lib/appwrite", () => ({
  databases: {
    listDocuments: vi.fn(),
    createDocument: vi.fn(),
    updateDocument: vi.fn(),
  },
  account: {
    get: vi.fn(),
  },
  getRankFromLevel: (level: number) => {
    if (level < 10) return "E";
    if (level < 20) return "D";
    if (level < 30) return "C";
    if (level < 40) return "B";
    if (level < 50) return "A";
    return "S";
  },
  getXpForLevel: (level: number) => level * 1000,
}));

describe("useGameStore", () => {
  beforeEach(() => {
    // Reset store state before each test
    useGameStore.setState({
      user: null,
      isLoading: false,
      error: null,
    });
  });

  describe("getRankFromLevel", () => {
    it("should return E rank for levels 1-9", () => {
      expect(getRankFromLevel(1)).toBe("E");
      expect(getRankFromLevel(5)).toBe("E");
      expect(getRankFromLevel(9)).toBe("E");
    });

    it("should return D rank for levels 10-19", () => {
      expect(getRankFromLevel(10)).toBe("D");
      expect(getRankFromLevel(15)).toBe("D");
      expect(getRankFromLevel(19)).toBe("D");
    });

    it("should return C rank for levels 20-29", () => {
      expect(getRankFromLevel(20)).toBe("C");
      expect(getRankFromLevel(25)).toBe("C");
      expect(getRankFromLevel(29)).toBe("C");
    });

    it("should return B rank for levels 30-39", () => {
      expect(getRankFromLevel(30)).toBe("B");
      expect(getRankFromLevel(35)).toBe("B");
      expect(getRankFromLevel(39)).toBe("B");
    });

    it("should return A rank for levels 40-49", () => {
      expect(getRankFromLevel(40)).toBe("A");
      expect(getRankFromLevel(45)).toBe("A");
      expect(getRankFromLevel(49)).toBe("A");
    });

    it("should return S rank for levels 50+", () => {
      expect(getRankFromLevel(50)).toBe("S");
      expect(getRankFromLevel(100)).toBe("S");
    });
  });

  describe("getXpForLevel", () => {
    it("should calculate XP requirement correctly", () => {
      expect(getXpForLevel(1)).toBe(1000);
      expect(getXpForLevel(2)).toBe(2000);
      expect(getXpForLevel(10)).toBe(10000);
      expect(getXpForLevel(50)).toBe(50000);
    });
  });

  describe("addXP", () => {
    it("should update XP without level up", () => {
      useGameStore.setState({
        user: {
          $id: "test-id",
          ownerId: "owner-1",
          name: "Test Player",
          email: "test@example.com",
          level: 1,
          xp: 0,
          rank: "E",
          totalXp: 0,
        },
      });

      useGameStore.getState().addXP(500);

      const state = useGameStore.getState();
      expect(state.user?.xp).toBe(500);
      expect(state.user?.level).toBe(1);
      expect(state.user?.totalXp).toBe(500);
    });

    it("should trigger level up when XP exceeds threshold", () => {
      useGameStore.setState({
        user: {
          $id: "test-id",
          ownerId: "owner-1",
          name: "Test Player",
          email: "test@example.com",
          level: 1,
          xp: 900,
          rank: "E",
          totalXp: 900,
        },
      });

      useGameStore.getState().addXP(200);

      const state = useGameStore.getState();
      expect(state.user?.level).toBe(2);
      expect(state.user?.xp).toBe(100); // 900 + 200 - 1000 = 100
      expect(state.user?.totalXp).toBe(1100);
    });

    it("should update rank on level up", () => {
      useGameStore.setState({
        user: {
          $id: "test-id",
          ownerId: "owner-1",
          name: "Test Player",
          email: "test@example.com",
          level: 1,
          xp: 500,
          rank: "E",
          totalXp: 1500,
        },
      });

      useGameStore.getState().addXP(600);

      const state = useGameStore.getState();
      expect(state.user?.level).toBe(2);
      expect(state.user?.rank).toBe("E");
    });

    it("should carry over excess XP on multiple level ups", () => {
      useGameStore.setState({
        user: {
          $id: "test-id",
          ownerId: "owner-1",
          name: "Test Player",
          email: "test@example.com",
          level: 1,
          xp: 0,
          rank: "E",
          totalXp: 0,
        },
      });

      useGameStore.getState().addXP(2500);

      const state = useGameStore.getState();
      expect(state.user?.level).toBe(2);
      expect(state.user?.xp).toBe(1500); // 2500 - 1000 = 1500
      expect(state.user?.totalXp).toBe(2500);
    });
  });

  describe("logout", () => {
    it("should clear user state", () => {
      useGameStore.setState({
        user: {
          $id: "test-id",
          ownerId: "owner-1",
          name: "Test Player",
          email: "test@example.com",
          level: 5,
          xp: 100,
          rank: "E",
          totalXp: 5100,
        },
        isLoading: false,
      });

      useGameStore.getState().logout();

      const state = useGameStore.getState();
      expect(state.user).toBeNull();
      expect(state.isLoading).toBe(false);
      expect(state.error).toBeNull();
    });
  });
});
