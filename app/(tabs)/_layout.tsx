import { Tabs } from "expo-router";
import React from "react";
import { Platform, View, Text } from "react-native";

import { HapticTab } from "@/components/HapticTab";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#ed3434',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: {
          position: "absolute",
          bottom: 16,
          left: 16,
          right: 16,
          height: 75,
          borderRadius: 16,
          paddingBottom: Platform.OS === "android" ? 10 : 20,
          paddingTop: 10,
          backgroundColor: Colors[colorScheme ?? "light"].background,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 8,
          elevation: 5,
        },
      }}
    >
      <Tabs.Screen
        name="explore"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <View style={{ alignItems: "center", width: 60 }}>
              <Ionicons name="home" size={26} color={color} />
              <Text
                style={{ color, fontSize: 11, marginTop: 4 }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Explore
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="trending"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <View style={{ alignItems: "center", width: 60 }}>
              <Ionicons name="flame" size={26} color={color} />
              <Text
                style={{ color, fontSize: 11, marginTop: 4 }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Trending
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <View style={{ alignItems: "center", width: 60 }}>
              <Ionicons name="search" size={26} color={color} />
              <Text
                style={{ color, fontSize: 11, marginTop: 4 }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Search
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <View style={{ alignItems: "center", width: 60 }}>
              <Ionicons name="heart" size={26} color={color} />
              <Text
                style={{ color, fontSize: 11, marginTop: 4 }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Favorites
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <View style={{ alignItems: "center", width: 60 }}>
              <Ionicons name="settings" size={26} color={color} />
              <Text
                style={{ color, fontSize: 11, marginTop: 4 }}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                Settings
              </Text>
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
