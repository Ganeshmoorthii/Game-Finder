// components/explore/ExploreSections/NewReleases.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import GameListHorizontal from "../GameListHorizontal";
import { API_KEY } from "@/constants/api";

export default function NewReleases() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    const fetchNewReleases = async () => {
      try {
        const today = new Date();
        const lastMonth = new Date();
        lastMonth.setMonth(today.getMonth() - 1);

        const startDate = lastMonth.toISOString().split("T")[0];
        const endDate = today.toISOString().split("T")[0];

        const response = await fetch(
          `https://api.rawg.io/api/games?key=${API_KEY}&dates=${startDate},${endDate}&ordering=-released&page_size=20`
        );
        const json = await response.json();
        setGames(json.results || []);
      } catch (error) {
        console.error("Failed to fetch New Releases:", error);
      }
    };

    fetchNewReleases();
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>New Releases</Text>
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
