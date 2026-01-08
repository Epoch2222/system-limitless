import { View, Text, TouchableOpacity } from "react-native";
import { cn } from "@/lib/utils";

export interface Quest {
  id: string;
  name: string;
  description: string;
  xpReward: number;
  difficulty: "Easy" | "Medium" | "Hard";
}

interface QuestCardProps {
  quest: Quest;
  onComplete: (quest: Quest) => void;
  isLoading?: boolean;
}

const difficultyColors: Record<string, string> = {
  Easy: "bg-green-600",
  Medium: "bg-yellow-600",
  Hard: "bg-red-600",
};

export function QuestCard({ quest, onComplete, isLoading }: QuestCardProps) {
  return (
    <View className="bg-surface rounded-lg p-4 mb-3 border border-border">
      {/* Header */}
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="text-lg font-bold text-foreground">{quest.name}</Text>
          <Text className="text-sm text-muted mt-1">{quest.description}</Text>
        </View>
        <View className={cn("rounded-full px-2 py-1", difficultyColors[quest.difficulty])}>
          <Text className="text-xs font-semibold text-white">{quest.difficulty}</Text>
        </View>
      </View>

      {/* Footer */}
      <View className="flex-row justify-between items-center mt-3">
        <View className="flex-row items-center gap-1">
          <Text className="text-sm font-semibold text-success">+{quest.xpReward}</Text>
          <Text className="text-xs text-muted">XP</Text>
        </View>
        <TouchableOpacity
          onPress={() => onComplete(quest)}
          disabled={isLoading}
          className={cn(
            "bg-primary px-4 py-2 rounded-lg",
            isLoading && "opacity-50"
          )}
        >
          <Text className="text-sm font-semibold text-background">
            {isLoading ? "Completing..." : "Complete"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
