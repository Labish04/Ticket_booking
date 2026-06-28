import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, Text, View } from "react-native";
import { colors } from "../theme/colors";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background.main }}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Ionicons name="person-circle" size={60} color="#CCC" />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            marginTop: 16,
            color: colors.text.primary,
          }}
        >
          Profile
        </Text>
        <Text
          style={{ fontSize: 14, color: colors.text.tertiary, marginTop: 8 }}
        >
          Your profile information
        </Text>
      </View>
    </SafeAreaView>
  );
}
