import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

import MessagesScreen from "./(tabs)/messages";
import MyTripsScreen from "./(tabs)/my-trips";
import ProfileScreen from "./(tabs)/profile";
import TripsScreen from "./index";

const Tab = createBottomTabNavigator();

const CustomTabBarButton = (props: any) => (
  <TouchableOpacity
    {...props}
    style={{
      top: -30,
      justifyContent: "center",
      alignItems: "center",
      ...props.style,
    }}
  >
    <View
      style={{
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#003D7A",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 10,
      }}
    >
      <Ionicons name="add" size={32} color="white" />
    </View>
  </TouchableOpacity>
);

export default function RootLayout() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#003D7A",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          paddingBottom: 8,
          paddingTop: 8,
          height: 80,
          borderTopWidth: 1,
          borderTopColor: "#EEE",
          backgroundColor: "white",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          marginTop: 6,
          fontWeight: "600",
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: any;

          if (route.name === "index") {
            iconName = "home";
          } else if (route.name === "my-trips") {
            iconName = "briefcase";
          } else if (route.name === "messages") {
            iconName = "chatbubbles";
          } else if (route.name === "profile") {
            iconName = "person";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="index"
        component={TripsScreen}
        options={{
          tabBarLabel: "Home",
        }}
      />
      <Tab.Screen
        name="my-trips"
        component={MyTripsScreen}
        options={{
          tabBarLabel: "My Trips",
        }}
      />
      <Tab.Screen
        name="post-trip"
        component={PostTripScreen}
        options={{
          tabBarButton: (props) => <CustomTabBarButton {...props} />,
          tabBarLabel: "",
        }}
      />
      <Tab.Screen
        name="messages"
        component={MessagesScreen}
        options={{
          tabBarLabel: "Messages",
        }}
      />
      <Tab.Screen
        name="profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: "Profile",
        }}
      />
    </Tab.Navigator>
  );
}

const PostTripScreen = () => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text>Post a Trip Screen</Text>
  </View>
);
