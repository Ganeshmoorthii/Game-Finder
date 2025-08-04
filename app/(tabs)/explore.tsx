// app/(tabs)/explore.tsx

import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import GameCarousel from "@/components/explore/GameCarousel";
import TopRated from "@/components/explore/ExploreSections/TopRated";
import NewReleases from "@/components/explore/ExploreSections/NewReleases";
import Trending from "@/components/explore/ExploreSections/Trending";
import ComingSoon from "@/components/explore/ExploreSections/ComingSoon";
import IndiePicks from "@/components/explore/ExploreSections/IndiePicks";
import Genres from "@/components/explore/ExploreSections/Genres";

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Auto-swiping carousel at the top */}
      <GameCarousel />

      {/* Game Sections */}
      <TopRated />
      <NewReleases />
      <Trending />
      <ComingSoon />
      <IndiePicks />
      <Genres />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
});
