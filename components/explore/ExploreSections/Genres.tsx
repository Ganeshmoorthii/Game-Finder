// components/explore/ExploreSections/Genres.tsx

import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import GameListHorizontal from "../GameListHorizontal";
import { API_KEY } from "@/constants/api";

export default function Genres() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    const fetchGenreGames = async () => {
      try {
        const response = await fetch(
          `https://api.rawg.io/api/games?key=${API_KEY}&genres=action&ordering=-added&page_size=20`
        );
        const json = await response.json();
        setGames(json.results || []);
      } catch (error) {
        console.error("Failed to fetch games by genre:", error);
      }
    };

    fetchGenreGames();
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Action Genre</Text>
      <GameListHorizontal data={games} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 94,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginBottom: 10,
    color: "#fff",
  },
});
