// components/explore/ExploreSections/TopRated.tsx

import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import GameListHorizontal from "../GameListHorizontal";
import { API_KEY } from "@/constants/api";

export default function TopRated() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    const fetchTopRatedGames = async () => {
      try {
        const response = await fetch(
          `https://api.rawg.io/api/games?key=${API_KEY}&ordering=-rating&page_size=20`
        );
        const json = await response.json();
        setGames(json.results || []);
      } catch (error) {
        console.error("Failed to fetch Top Rated games:", error);
      }
    };

    fetchTopRatedGames();
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Top Rated</Text>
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
