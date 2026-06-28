import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView, Text, View } from "react-native";

export default function MyTripsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Ionicons name="briefcase" size={60} color="#CCC" />
        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            marginTop: 16,
            color: "#333",
          }}
        >
          My Trips
        </Text>
        <Text style={{ fontSize: 14, color: "#999", marginTop: 8 }}>
          You haven't created any trips yet
        </Text>
      </View>
    </SafeAreaView>
  );
}
