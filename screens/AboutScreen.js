import React from "react";

import { View, Text, ScrollView, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.pokeball}>
          <View style={styles.pokeballTop} />

          <View style={styles.pokeballLine} />

          <View style={styles.pokeballCenter}>
            <View style={styles.pokeballDot} />
          </View>
        </View>

        <Text style={styles.title}>Pokédex</Text>

        <Text style={styles.subtitle}>Your Pokémon discovery companion</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name="information-circle" size={30} color="#E53935" />
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>About the App</Text>

          <Text style={styles.cardText}>
            Welcome to Pokédex! Explore Pokémon, discover their information, and
            mark your favourite Pokémon as you browse.
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>App Features</Text>

      <View style={styles.featureCard}>
        <View style={styles.featureIcon}>
          <Ionicons name="search" size={24} color="#E53935" />
        </View>

        <View style={styles.featureContent}>
          <Text style={styles.featureTitle}>Explore Pokémon</Text>

          <Text style={styles.featureText}>
            Browse a list of Pokémon using live data from the PokéAPI.
          </Text>
        </View>
      </View>

      <View style={styles.featureCard}>
        <View style={styles.featureIcon}>
          <Ionicons name="heart" size={24} color="#E53935" />
        </View>

        <View style={styles.featureContent}>
          <Text style={styles.featureTitle}>Favourite Pokémon</Text>

          <Text style={styles.featureText}>
            Tap the heart icon to mark your favourite Pokémon.
          </Text>
        </View>
      </View>

      <View style={styles.featureCard}>
        <View style={styles.featureIcon}>
          <Ionicons name="stats-chart" size={24} color="#E53935" />
        </View>

        <View style={styles.featureContent}>
          <Text style={styles.featureTitle}>View Details</Text>

          <Text style={styles.featureText}>
            View each Pokémon's type, height, and weight.
          </Text>
        </View>
      </View>

      <View style={styles.apiCard}>
        <Ionicons name="cloud-download" size={32} color="#FFFFFF" />

        <Text style={styles.apiTitle}>Powered by PokéAPI</Text>

        <Text style={styles.apiText}>
          This application retrieves live Pokémon information from the free
          PokéAPI service.
        </Text>
      </View>

      <View style={styles.courseCard}>
        <Ionicons name="school" size={30} color="#E53935" />

        <Text style={styles.courseTitle}>DCIT 324</Text>

        <Text style={styles.courseSubtitle}>
          Mobile Application Development
        </Text>

        <Text style={styles.courseText}>
          This project demonstrates React Native, Expo, navigation, props,
          state, reusable components, and live API data.
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Built with React Native & by Precious
        </Text>

        <View style={styles.footerTagline}>
          <Ionicons
            name="heart"
            size={14}
            color="#E53935"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.footerText}>
            Explore • Discover • Catch Them All
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    backgroundColor: "#E53935",
    paddingTop: 35,
    paddingBottom: 35,
    alignItems: "center",

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  pokeball: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#FFFFFF",
    borderWidth: 5,
    borderColor: "#222",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  pokeballTop: {
    position: "absolute",
    top: 0,
    width: 90,
    height: 43,
    backgroundColor: "#E53935",
  },

  pokeballLine: {
    position: "absolute",
    width: 90,
    height: 6,
    backgroundColor: "#222",
  },

  pokeballCenter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 5,
    borderColor: "#222",
    justifyContent: "center",
    alignItems: "center",
  },

  pokeballDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#E53935",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 15,
  },

  subtitle: {
    fontSize: 15,
    color: "#FFFFFF",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#FFFFFF",
    margin: 18,
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",

    elevation: 3,
  },

  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#FFEBEE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  cardContent: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 7,
  },

  cardText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 21,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#222",
    marginHorizontal: 18,
    marginBottom: 10,
  },

  featureCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 18,
    marginVertical: 6,
    padding: 15,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",

    elevation: 2,
  },

  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#FFEBEE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  featureContent: {
    flex: 1,
  },

  featureTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 4,
  },

  featureText: {
    fontSize: 14,
    color: "#777",
    lineHeight: 19,
  },

  apiCard: {
    backgroundColor: "#E53935",
    margin: 18,
    padding: 22,
    borderRadius: 20,
    alignItems: "center",
  },

  apiTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },

  apiText: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 8,
  },

  courseCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 18,
    padding: 22,
    borderRadius: 20,
    alignItems: "center",

    elevation: 3,
  },

  courseTitle: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#E53935",
    marginTop: 10,
  },

  courseSubtitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginTop: 4,
  },

  courseText: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 21,
    marginTop: 12,
  },

  footer: {
    alignItems: "center",
    paddingVertical: 30,
  },

  footerText: {
    fontSize: 13,
    color: "#888",
    marginBottom: 5,
  },
  footerTagline: {
    flexDirection: "row",
    alignItems: "center",
  },
});
