import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

import PokemonCard from '../components/PokemonCard';

export default function HomeScreen({ navigation }) {
  const [pokemon, setPokemon] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  const [favorites, setFavorites] = useState({});

  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://pokeapi.co/api/v2/pokemon?limit=30'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch Pokemon');
      }

      const data = await response.json();

      const pokemonWithDetails = await Promise.all(
        data.results.map(async (item) => {
          const detailsResponse = await fetch(item.url);

          const details = await detailsResponse.json();

          return {
            id: details.id,
            name: details.name,

            image:
              details.sprites.other['official-artwork']
                .front_default ||
              details.sprites.front_default,
          };
        })
      );

      setPokemon(pokemonWithDetails);
    } catch (err) {
      setError(
        'Unable to load Pokemon. Please check your internet connection.'
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (id) => {
    setFavorites((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#E53935"
        />

        <Text style={styles.loadingText}>
          Loading Pokemon...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          {error}
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.title}>
          Pokédex
        </Text>

        <Text style={styles.subtitle}>
          Explore your favourite Pokémon
        </Text>

      </View>

      <FlatList
        data={pokemon}

        keyExtractor={(item) =>
          item.id.toString()
        }

        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (
          <PokemonCard

            name={item.name}

            image={item.image}

            number={item.id}

            isFavorite={
              favorites[item.id] || false
            }

            onFavoritePress={() =>
              toggleFavorite(item.id)
            }

            onPress={() =>
              navigation.navigate(
                'PokemonDetails',
                {
                  pokemonId: item.id,
                  pokemonName: item.name,
                }
              )
            }

          />
        )}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    padding: 20,
    backgroundColor: '#E53935',

    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 15,
    color: '#FFFFFF',
    marginTop: 5,
  },

  center: {
    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',

    padding: 20,
  },

  loadingText: {
    marginTop: 12,

    fontSize: 16,

    color: '#555',
  },

  errorText: {
    fontSize: 16,

    color: '#E53935',

    textAlign: 'center',
  },

});