import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, Text, View } from "react-native";
import { colors } from "../theme/colors";

export default function MessagesScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.main }}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Ionicons name="chatbubbles" size={60} color="#CCC" />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            marginTop: 16,
            color: colors.text.primary,
          }}
        >
          Messages
        </Text>
        <Text
          style={{ fontSize: 14, color: colors.text.tertiary, marginTop: 8 }}
        >
          No messages yet
        </Text>
      </View>
    </SafeAreaView>
  );
}
