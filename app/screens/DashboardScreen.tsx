import { useEffect } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { ScreenContainer } from "@/components/screen-container";
import { RankBadge } from "@/components/RankBadge";
import { XPProgressBar } from "@/components/XPProgressBar";
import { useGameStore } from "@/store/useGameStore";
import { getXpForLevel } from "@/lib/appwrite";
import { useRouter } from "expo-router";

export default function DashboardScreen() {
  const user = useGameStore((state) => state.user);
  const isLoading = useGameStore((state) => state.isLoading);
  const fetchPlayer = useGameStore((state) => state.fetchPlayer);
  const router = useRouter();

  // Refresh player data when screen is focused
  useFocusEffect(() => {
    fetchPlayer();
  });

  if (isLoading || !user) {
    return (
      <ScreenContainer className="bg-background justify-center items-center">
        <Text className="text-lg text-muted">Loading...</Text>
      </ScreenContainer>
    );
  }

  const xpForNextLevel = getXpForLevel(user.level);

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-4">
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="items-center gap-2">
            <Text className="text-3xl font-bold text-foreground">Welcome, {user.name}</Text>
            <Text className="text-sm text-muted">Keep grinding, warrior!</Text>
          </View>

          {/* Rank Badge */}
          <View className="items-center">
            <RankBadge rank={user.rank} size="large" />
          </View>

          {/* Stats Overview */}
          <View className="bg-surface rounded-lg p-4 border border-border gap-3">
            <View className="flex-row justify-between">
              <View className="gap-1">
                <Text className="text-xs text-muted">Current Level</Text>
                <Text className="text-2xl font-bold text-primary">{user.level}</Text>
              </View>
              <View className="gap-1">
                <Text className="text-xs text-muted">Total XP</Text>
                <Text className="text-2xl font-bold text-success">{user.totalXp || 0}</Text>
              </View>
              <View className="gap-1">
                <Text className="text-xs text-muted">Rank</Text>
                <Text className="text-2xl font-bold text-primary">{user.rank}</Text>
              </View>
            </View>
          </View>

          {/* XP Progress Bar */}
          <View className="bg-surface rounded-lg p-4 border border-border">
            <XPProgressBar currentXP={user.xp} maxXP={xpForNextLevel} level={user.level} />
          </View>

          {/* Motivational Message */}
          <View className="bg-primary rounded-lg p-4 items-center">
            <Text className="text-sm font-semibold text-background text-center">
              {user.level < 10
                ? "You're just getting started! Keep pushing!"
                : user.level < 30
                  ? "You're climbing the ranks! Stay focused!"
                  : user.level < 50
                    ? "You're reaching elite status! Don't stop now!"
                    : "You've reached the peak! You are limitless!"}
            </Text>
          </View>

          {/* Start Quest Button */}
          <TouchableOpacity
            onPress={() => router.push("../QuestsScreen")}
            className="bg-success rounded-lg py-4 items-center"
          >
            <Text className="text-lg font-bold text-background">Start Quest</Text>
          </TouchableOpacity>

          {/* Spacer */}
          <View className="h-4" />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
