import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function PokemonCard({
  name,
  image,
  number,
  isFavorite,
  onFavoritePress,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.number}>
          #{number}
        </Text>

        <Text style={styles.name}>
          {name.charAt(0).toUpperCase() + name.slice(1)}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={onFavoritePress}
      >
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={28}
          color={isFavorite ? '#E53935' : '#555'}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginVertical: 8,
    padding: 12,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',

    elevation: 3,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  image: {
    width: 85,
    height: 85,
    resizeMode: 'contain',
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  number: {
    fontSize: 14,
    color: '#777',
    marginBottom: 4,
  },

  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },

  favoriteButton: {
    padding: 8,
  },
});