import { ScrollView, Text, TouchableOpacity, View, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useGameStore } from "@/store/useGameStore";
import { useAuthContext } from "@/lib/auth-context";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const user = useGameStore((state) => state.user);
  const { logout } = useAuthContext();
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Logout",
        onPress: async () => {
          try {
            await logout();
            router.replace("/");
          } catch (error) {
            Alert.alert("Error", "Failed to logout");
          }
        },
        style: "destructive",
      },
    ]);
  };

  if (!user) {
    return (
      <ScreenContainer className="bg-background justify-center items-center">
        <Text className="text-lg text-muted">Loading...</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-4">
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="items-center gap-2">
            <Text className="text-3xl font-bold text-foreground">Profile</Text>
          </View>

          {/* User Info Card */}
          <View className="bg-surface rounded-lg p-6 border border-border gap-4">
            <View className="gap-2">
              <Text className="text-xs text-muted">Name</Text>
              <Text className="text-xl font-bold text-foreground">{user.name}</Text>
            </View>
            <View className="gap-2">
              <Text className="text-xs text-muted">Email</Text>
              <Text className="text-base text-foreground">{user.email}</Text>
            </View>
          </View>

          {/* Stats Card */}
          <View className="bg-surface rounded-lg p-6 border border-border gap-4">
            <Text className="text-lg font-bold text-foreground">Statistics</Text>
            <View className="gap-3">
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Current Level</Text>
                <Text className="text-sm font-bold text-primary">{user.level}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Current Rank</Text>
                <Text className="text-sm font-bold text-primary">{user.rank}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Lifetime XP</Text>
                <Text className="text-sm font-bold text-success">{user.totalXp || 0}</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Session XP</Text>
                <Text className="text-sm font-bold text-success">{user.xp}</Text>
              </View>
            </View>
          </View>

          {/* Settings Section */}
          <View className="bg-surface rounded-lg p-6 border border-border gap-3">
            <Text className="text-lg font-bold text-foreground">Settings</Text>
            <TouchableOpacity className="py-3 border-b border-border">
              <Text className="text-base text-foreground">Notifications</Text>
            </TouchableOpacity>
            <TouchableOpacity className="py-3 border-b border-border">
              <Text className="text-base text-foreground">Privacy</Text>
            </TouchableOpacity>
            <TouchableOpacity className="py-3">
              <Text className="text-base text-foreground">About</Text>
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-error rounded-lg py-3 items-center mt-4"
          >
            <Text className="text-lg font-bold text-white">Logout</Text>
          </TouchableOpacity>

          {/* Spacer */}
          <View className="h-4" />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
