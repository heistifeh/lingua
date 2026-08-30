import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Index() {
  return (
    <View className="flex-1 bg-white items-center justify-center gap-6">
      <Text className="h1">Lingua</Text>
      <Pressable
        style={({ pressed }) => [styles.link, pressed && styles.linkPressed]}
        onPress={() => router.push("/onboarding")}
      >
        <Text className="font-poppins-medium text-body-lg text-lingua-purple">
          View Onboarding →
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  link: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  linkPressed: {
    opacity: 0.6,
  },
});
