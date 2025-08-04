import React from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function CustomHeader({
  theme,
}: {
  theme: 'light' | 'dark';
}) {
  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: theme === 'dark' ? '#111' : '#fff' },
      ]}
    >
      <View style={styles.container}>
        <Image source={require('../assets/images/logo.png')} style={styles.logo} />
        <Text style={[styles.title, { color: theme === 'dark' ? '#fff' : '#333' }]}>
          Game Finder
        </Text>
        {/* Remove toggle button for now or keep it if you want to allow manual override */}
        {/* <TouchableOpacity onPress={...}>...</TouchableOpacity> */}
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    height: 60,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    zIndex: 10,
  },
  logo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
});
