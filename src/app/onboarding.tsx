import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { images } from "@/constants/images";

export default function Onboarding() {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Content grows to fill available space */}
      <View className="flex-1">
        {/* Logo header */}
        <View className="flex-row items-center justify-center mt-4 gap-2">
          <Image
            source={images.mascotLogo}
            className="w-10 h-10"
            resizeMode="contain"
          />
          <Text className="font-poppins-semibold text-h3 text-primary">
            lingua
          </Text>
        </View>

        {/* Hero text */}
        <View className="mt-8 px-6">
          <Text className="font-poppins-bold text-h1 leading-[42px] text-primary">
            Your AI language{"\n"}
            <Text className="text-lingua-purple">teacher</Text>
            <Text className="text-primary">.</Text>
          </Text>
          <Text className="font-poppins-regular text-h4 text-secondary mt-3">
            Real conversations, personalized{"\n"}lessons, anytime, anywhere.
          </Text>
        </View>

        {/* Mascot illustration with speech bubbles */}
        <View className="flex-1 items-center justify-center">
          <View className="w-[300px] h-[320px]">
            <Image
              source={images.mascotWelcome}
              className="absolute bottom-0 w-[300px] h-[300px]"
              resizeMode="contain"
            />

            {/* Hello! bubble — left */}
            <View
              className="absolute -left-5 top-[130px] bg-white rounded-[20px] py-2 px-4 border border-border"
              style={styles.shadow}
            >
              <Text className="font-poppins-medium text-body-md text-primary">
                Hello!
              </Text>
            </View>

            {/* ¡Hola! bubble — upper right */}
            <View
              className="absolute -right-5 top-10 bg-white rounded-[20px] py-2 px-4 border border-border"
              style={styles.shadow}
            >
              <Text className="font-poppins-medium text-body-md text-primary">
                ¡Hola!
              </Text>
            </View>

            {/* 你好! bubble — lower right */}
            <View
              className="absolute right-2.5 top-[190px] bg-white rounded-[20px] py-2 px-4 border border-border"
              style={styles.shadow}
            >
              <Text className="font-poppins-medium text-body-md text-error">
                你好!
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Get Started button — sibling of content, always pinned to bottom */}
      <View className="px-6 pb-4 pt-2">
        <Pressable
          className="bg-lingua-purple rounded-2xl flex-row items-center justify-center py-[18px]"
          style={({ pressed }) => pressed && { opacity: 0.85 }}
          onPress={() => router.push("/onboarding")}
        >
          <Text className="font-poppins-semibold text-h4 text-white">
            Get Started
          </Text>
          <Text className="font-poppins-semibold text-h4 text-white">
            {" "}›
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  // Shadow is platform-specific (iOS vs Android) so StyleSheet is required
  shadow: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
});
