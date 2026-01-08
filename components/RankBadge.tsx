import { Text, View } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

interface RankBadgeProps {
  rank: "E" | "D" | "C" | "B" | "A" | "S";
  size?: "small" | "medium" | "large";
}

const rankColors: Record<string, string> = {
  E: "bg-gray-600",
  D: "bg-blue-500",
  C: "bg-purple-500",
  B: "bg-orange-500",
  A: "bg-red-600",
  S: "bg-yellow-400",
};

const rankLabels: Record<string, string> = {
  E: "E-Rank",
  D: "D-Rank",
  C: "C-Rank",
  B: "B-Rank",
  A: "A-Rank",
  S: "S-Rank",
};

const sizeClasses = {
  small: "px-2 py-1 text-xs",
  medium: "px-3 py-2 text-sm",
  large: "px-4 py-3 text-lg",
};

export function RankBadge({ rank, size = "medium" }: RankBadgeProps) {
  return (
    <View className={cn("rounded-full", rankColors[rank])}>
      <Text className={cn("font-bold text-white", sizeClasses[size])}>
        {rankLabels[rank]}
      </Text>
    </View>
  );
}
