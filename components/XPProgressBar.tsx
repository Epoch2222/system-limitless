import { View, Text } from "react-native";
import { cn } from "@/lib/utils";

interface XPProgressBarProps {
  currentXP: number;
  maxXP: number;
  level: number;
}

export function XPProgressBar({ currentXP, maxXP, level }: XPProgressBarProps) {
  const percentage = Math.min((currentXP / maxXP) * 100, 100);

  return (
    <View className="w-full gap-2">
      {/* XP Text */}
      <View className="flex-row justify-between items-center">
        <Text className="text-sm font-semibold text-foreground">Level {level}</Text>
        <Text className="text-xs text-muted">
          {currentXP} / {maxXP} XP
        </Text>
      </View>

      {/* Progress Bar */}
      <View className="w-full h-8 bg-surface rounded-full overflow-hidden border border-border">
        <View
          className="h-full bg-primary rounded-full flex-row items-center justify-center"
          style={{ width: `${percentage}%` }}
        >
          {percentage > 20 && (
            <Text className="text-xs font-bold text-background">{Math.round(percentage)}%</Text>
          )}
        </View>
      </View>

      {/* Remaining XP */}
      <Text className="text-xs text-muted text-center">
        {maxXP - currentXP} XP to next level
      </Text>
    </View>
  );
}
