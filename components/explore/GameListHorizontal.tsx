// components/explore/GameListHorizontal.tsx

import React from "react";
import {
  FlatList,
  View,
  StyleSheet,
  Text,
  ListRenderItem,
} from "react-native";
import GameCard from "./GameCard";

type Game = {
  id: number;
  name: string;
  background_image: string;
  rating: number;
};

type Props = {
  data: Game[];
};

export default function GameListHorizontal({ data }: Props) {
  const renderItem: ListRenderItem<Game> = ({ item }) => (
    <GameCard game={item} />
  );

  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No games found.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      horizontal
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.listContainer}
      showsHorizontalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingHorizontal: 12,
  },
  emptyContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  emptyText: {
    color: "#888",
    fontSize: 14,
  },
});

