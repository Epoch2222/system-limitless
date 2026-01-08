import { useState } from "react";
import { FlatList, Text, View, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { QuestCard, Quest } from "@/components/QuestCard";
import { useGameStore } from "@/store/useGameStore";

const DUMMY_QUESTS: Quest[] = [
  {
    id: "1",
    name: "20 Pushups",
    description: "Complete 20 pushups in one set",
    xpReward: 100,
    difficulty: "Easy",
  },
  {
    id: "2",
    name: "1km Run",
    description: "Run 1 kilometer at a steady pace",
    xpReward: 150,
    difficulty: "Medium",
  },
  {
    id: "3",
    name: "50 Squats",
    description: "Complete 50 bodyweight squats",
    xpReward: 120,
    difficulty: "Medium",
  },
  {
    id: "4",
    name: "30 Second Plank",
    description: "Hold a plank position for 30 seconds",
    xpReward: 80,
    difficulty: "Easy",
  },
  {
    id: "5",
    name: "10 Pull-ups",
    description: "Complete 10 pull-ups",
    xpReward: 200,
    difficulty: "Hard",
  },
  {
    id: "6",
    name: "5km Run",
    description: "Run 5 kilometers",
    xpReward: 300,
    difficulty: "Hard",
  },
  {
    id: "7",
    name: "100 Burpees",
    description: "Complete 100 burpees",
    xpReward: 250,
    difficulty: "Hard",
  },
  {
    id: "8",
    name: "Morning Yoga",
    description: "Complete a 20-minute yoga session",
    xpReward: 110,
    difficulty: "Easy",
  },
];

export default function QuestsScreen() {
  const [loadingQuestId, setLoadingQuestId] = useState<string | null>(null);
  const addXP = useGameStore((state) => state.addXP);
  const user = useGameStore((state) => state.user);

  const handleCompleteQuest = async (quest: Quest) => {
    try {
      setLoadingQuestId(quest.id);
      await addXP(quest.xpReward);
      Alert.alert("Quest Complete!", `You earned ${quest.xpReward} XP!`);
    } catch (error) {
      Alert.alert("Error", "Failed to complete quest");
    } finally {
      setLoadingQuestId(null);
    }
  };

  return (
    <ScreenContainer className="bg-background">
      <View className="px-6 py-4 flex-1">
        {/* Header */}
        <View className="mb-4">
          <Text className="text-2xl font-bold text-foreground">Quests</Text>
          <Text className="text-sm text-muted mt-1">Complete workouts to earn XP and level up</Text>
        </View>

        {/* Quests List */}
        <FlatList
          data={DUMMY_QUESTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <QuestCard
              quest={item}
              onComplete={handleCompleteQuest}
              isLoading={loadingQuestId === item.id}
            />
          )}
          scrollEnabled={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />

        {/* Stats Footer */}
        {user && (
          <View className="bg-surface rounded-lg p-4 border border-border mt-4">
            <View className="flex-row justify-between">
              <View>
                <Text className="text-xs text-muted">Current Level</Text>
                <Text className="text-xl font-bold text-primary">{user.level}</Text>
              </View>
              <View>
                <Text className="text-xs text-muted">Current Rank</Text>
                <Text className="text-xl font-bold text-primary">{user.rank}</Text>
              </View>
              <View>
                <Text className="text-xs text-muted">Session XP</Text>
                <Text className="text-xl font-bold text-success">{user.xp}</Text>
              </View>
            </View>
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}
