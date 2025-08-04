// components/explore/GameCard.tsx

import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

type Props = {
  game: {
    id: number;
    name: string;
    background_image: string;
    rating: number | null;
  };
};

export default function GameCard({ game }: Props) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <Image
        source={{ uri: game.background_image }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.title} numberOfLines={1}>
        {game.name}
      </Text>
      <Text style={styles.rating}>
        Rating: {game.rating ? game.rating.toFixed(1) : "3.0"}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 120,
    marginRight: 12,
  },
  image: {
    width: "100%",
    height: 110,
    borderRadius: 8,
    backgroundColor: "#222",
  },
  title: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
    textAlign: "center",
  },
  rating: {
    fontSize: 12,
    color: "#ccc",
    textAlign: "center",
    marginTop: 2,
  },
});
