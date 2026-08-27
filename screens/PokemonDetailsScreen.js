import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Image,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function PokemonDetailsScreen({ route }) {

  const {
    pokemonId,
    pokemonName,
  } = route.params;

  const [pokemon, setPokemon] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  useEffect(() => {
    fetchPokemonDetails();
  }, []);

  const fetchPokemonDetails = async () => {

    try {

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonId}`
      );

      if (!response.ok) {
        throw new Error(
          'Failed to fetch Pokemon details'
        );
      }

      const data = await response.json();

      setPokemon(data);

    } catch (err) {

      setError(
        'Unable to load Pokemon details.'
      );

    } finally {

      setLoading(false);

    }
  };

  if (loading) {

    return (
      <View style={styles.center}>

        <ActivityIndicator
          size="large"
          color="#E53935"
        />

        <Text style={styles.loadingText}>
          Loading details...
        </Text>

      </View>
    );
  }

  if (error) {

    return (
      <View style={styles.center}>

        <Text style={styles.error}>
          {error}
        </Text>

      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>

        <Image
          source={{
            uri:
              pokemon.sprites.other[
                'official-artwork'
              ].front_default,
          }}

          style={styles.image}
        />

        <Text style={styles.number}>
          #{pokemon.id}
        </Text>

        <Text style={styles.name}>
          {pokemonName.charAt(0).toUpperCase() +
            pokemonName.slice(1)}
        </Text>

      </View>

      <View style={styles.detailsCard}>

        <Text style={styles.sectionTitle}>
          Pokemon Information
        </Text>

        <View style={styles.detailRow}>

          <Text style={styles.label}>
            Type
          </Text>

          <Text style={styles.value}>

            {pokemon.types
              .map(
                (type) =>
                  type.type.name
                    .charAt(0)
                    .toUpperCase() +
                  type.type.name.slice(1)
              )
              .join(', ')}

          </Text>

        </View>

        <View style={styles.detailRow}>

          <Text style={styles.label}>
            Height
          </Text>

          <Text style={styles.value}>
            {pokemon.height / 10} m
          </Text>

        </View>

        <View style={styles.detailRow}>

          <Text style={styles.label}>
            Weight
          </Text>

          <Text style={styles.value}>
            {pokemon.weight / 10} kg
          </Text>

        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    backgroundColor: '#E53935',

    alignItems: 'center',

    padding: 25,

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  image: {
    width: 220,
    height: 220,
    resizeMode: 'contain',
  },

  number: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 5,
  },

  detailsCard: {
    backgroundColor: '#FFFFFF',

    margin: 20,

    padding: 20,

    borderRadius: 20,

    elevation: 3,
  },

  sectionTitle: {
    fontSize: 22,

    fontWeight: 'bold',

    marginBottom: 20,

    color: '#222',
  },

  detailRow: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    paddingVertical: 15,

    borderBottomWidth: 1,

    borderBottomColor: '#EEEEEE',
  },

  label: {
    fontSize: 17,

    color: '#777',
  },

  value: {
    fontSize: 17,

    fontWeight: 'bold',

    color: '#222',
  },

  center: {
    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',
  },

  loadingText: {
    marginTop: 10,

    fontSize: 16,
  },

  error: {
    color: '#E53935',

    fontSize: 16,
  },

});