// components/explore/ExploreSections/IndiePicks.tsx

import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import GameListHorizontal from "../GameListHorizontal";
import { API_KEY } from "@/constants/api";

export default function IndiePicks() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    const fetchIndieGames = async () => {
      try {
        const response = await fetch(
          `https://api.rawg.io/api/games?key=${API_KEY}&genres=indie&ordering=-rating&page_size=20`
        );
        const json = await response.json();
        setGames(json.results || []);
      } catch (error) {
        console.error("Failed to fetch Indie Picks:", error);
      }
    };

    fetchIndieGames();
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Indie Picks</Text>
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
