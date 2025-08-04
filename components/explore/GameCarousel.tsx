// components/GameCarousel.tsx

import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  StyleSheet,
  FlatList,
} from 'react-native';

const { width } = Dimensions.get('window');

const data = [
  {
    title: 'Grand Theft Auto V',
    image: 'https://media.rawg.io/media/games/20a/20aa03a10cda45239fe22d035c0ebe64.jpg',
  },
  {
    title: 'CS:GO',
    image: 'https://media.rawg.io/media/games/736/73619bd336c894d6941d926bfd563946.jpg',
  },
  {
    title: 'The Witcher 3',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg',
  },
];

export default function GameCarousel() {
  const flatListRef = useRef<FlatList>(null);
  const currentIndex = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      currentIndex.current = (currentIndex.current + 1) % data.length;
      flatListRef.current?.scrollToIndex({ index: currentIndex.current, animated: true });
    }, 3000); // every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.carouselContainer}>
      <FlatList
        ref={flatListRef}
        data={data}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  carouselContainer: {
    backgroundColor: '#000',
    paddingVertical: 10,
  },
  card: {
    width: width,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: width * 0.9,
    height: 180,
    borderRadius: 12,
  },
  title: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#fff',
  },
});
