// components/explore/ExploreSections/ComingSoon.tsx

import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import GameListHorizontal from "../GameListHorizontal";
import { API_KEY } from "@/constants/api";

export default function ComingSoon() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    const fetchComingSoonGames = async () => {
      try {
        const today = new Date().toISOString().split("T")[0];
        const nextYear = new Date();
        nextYear.setFullYear(nextYear.getFullYear() + 1);
        const nextYearDate = nextYear.toISOString().split("T")[0];

        const response = await fetch(
          `https://api.rawg.io/api/games?key=${API_KEY}&dates=${today},${nextYearDate}&ordering=released&page_size=20`
        );
        const json = await response.json();
        setGames(json.results || []);
      } catch (error) {
        console.error("Failed to fetch Coming Soon games:", error);
      }
    };

    fetchComingSoonGames();
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Coming Soon</Text>
      <GameListHorizontal data={games} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginBottom: 10,
    color: "#fff",
  },
});
