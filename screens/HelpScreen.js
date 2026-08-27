import React from "react";

import { View, Text, ScrollView, StyleSheet } from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function HelpScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.helpIcon}>
          <Ionicons name="help" size={45} color="#E53935" />
        </View>

        <Text style={styles.title}>Help & Support</Text>

        <Text style={styles.subtitle}>Need help using Pokédex?</Text>

        <Text style={styles.headerText}>
          Find helpful information about navigating and using the app.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Getting Started</Text>

      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name="home" size={25} color="#E53935" />
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>Browse Pokémon</Text>

          <Text style={styles.cardText}>
            Open the Home tab to view a list of Pokémon fetched from the live
            PokéAPI.
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.iconContainer}>
          <Ionicons name="hand-left" size={25} color="#E53935" />
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>View Pokémon Details</Text>

          <Text style={styles.cardText}>
            Tap any Pokémon card to open its details page and view its type,
            height, and weight.
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Favourites</Text>

      <View style={styles.favoriteCard}>
        <View style={styles.heartCircle}>
          <Ionicons name="heart" size={28} color="#E53935" />
        </View>

        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>Add a Favourite</Text>

          <Text style={styles.cardText}>
            Tap the heart icon on a Pokémon card to mark it as a favourite. Tap
            it again to remove the favourite.
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Navigation Guide</Text>

      <View style={styles.navigationCard}>
        <View style={styles.navigationRow}>
          <Ionicons name="home-outline" size={25} color="#E53935" />

          <View style={styles.navigationInfo}>
            <Text style={styles.navigationTitle}>Home</Text>

            <Text style={styles.navigationText}>
              Browse the available Pokémon.
            </Text>
          </View>
        </View>

        <View style={styles.navigationRow}>
          <Ionicons
            name="information-circle-outline"
            size={25}
            color="#E53935"
          />

          <View style={styles.navigationInfo}>
            <Text style={styles.navigationTitle}>About</Text>

            <Text style={styles.navigationText}>
              Learn about this Pokédex application.
            </Text>
          </View>
        </View>

        <View style={styles.navigationRow}>
          <Ionicons name="settings-outline" size={25} color="#E53935" />

          <View style={styles.navigationInfo}>
            <Text style={styles.navigationTitle}>Settings</Text>

            <Text style={styles.navigationText}>
              Manage your application preferences.
            </Text>
          </View>
        </View>

        <View style={styles.navigationRow}>
          <Ionicons name="menu-outline" size={25} color="#E53935" />

          <View style={styles.navigationInfo}>
            <Text style={styles.navigationTitle}>Drawer Menu</Text>

            <Text style={styles.navigationText}>
              Open the menu to access more application options.
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Troubleshooting</Text>

      <View style={styles.troubleCard}>
        <View style={styles.troubleHeader}>
          <Ionicons name="warning" size={28} color="#E53935" />

          <Text style={styles.troubleTitle}>Pokémon are not loading?</Text>
        </View>

        <Text style={styles.troubleText}>
          Make sure your device has an active internet connection because the
          app retrieves Pokémon information from the PokéAPI.
        </Text>
      </View>

      <View style={styles.supportCard}>
        <Ionicons name="chatbubbles" size={35} color="#FFFFFF" />

        <Text style={styles.supportTitle}>Need More Help?</Text>

        <Text style={styles.supportText}>
          If you experience a problem while using the application, check your
          internet connection and restart the app.
        </Text>
      </View>

      <View style={styles.footer}>
        <Ionicons name="heart" size={20} color="#E53935" />

        <Text style={styles.footerText}>Thanks for using Pokédex!</Text>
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

    paddingBottom: 30,

    paddingHorizontal: 20,

    alignItems: "center",

    borderBottomLeftRadius: 30,

    borderBottomRightRadius: 30,
  },

  helpIcon: {
    width: 75,

    height: 75,

    borderRadius: 38,

    backgroundColor: "#FFFFFF",

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 12,
  },

  title: {
    fontSize: 30,

    fontWeight: "bold",

    color: "#FFFFFF",
  },

  subtitle: {
    fontSize: 17,

    fontWeight: "bold",

    color: "#FFFFFF",

    marginTop: 5,
  },

  headerText: {
    fontSize: 14,

    color: "#FFFFFF",

    textAlign: "center",

    lineHeight: 20,

    marginTop: 8,

    opacity: 0.9,
  },

  sectionTitle: {
    fontSize: 22,

    fontWeight: "bold",

    color: "#222",

    marginHorizontal: 18,

    marginTop: 22,

    marginBottom: 10,
  },

  card: {
    backgroundColor: "#FFFFFF",

    marginHorizontal: 18,

    marginVertical: 6,

    padding: 16,

    borderRadius: 16,

    flexDirection: "row",

    alignItems: "center",

    elevation: 2,
  },

  iconContainer: {
    width: 52,

    height: 52,

    borderRadius: 26,

    backgroundColor: "#FFEBEE",

    justifyContent: "center",

    alignItems: "center",

    marginRight: 15,
  },

  cardContent: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,

    fontWeight: "bold",

    color: "#222",

    marginBottom: 5,
  },

  cardText: {
    fontSize: 14,

    color: "#777",

    lineHeight: 20,
  },

  favoriteCard: {
    backgroundColor: "#FFFFFF",

    marginHorizontal: 18,

    padding: 18,

    borderRadius: 18,

    flexDirection: "row",

    alignItems: "center",

    elevation: 2,
  },

  heartCircle: {
    width: 58,

    height: 58,

    borderRadius: 29,

    backgroundColor: "#FFEBEE",

    justifyContent: "center",

    alignItems: "center",

    marginRight: 15,
  },

  navigationCard: {
    backgroundColor: "#FFFFFF",

    marginHorizontal: 18,

    padding: 18,

    borderRadius: 18,

    elevation: 2,
  },

  navigationRow: {
    flexDirection: "row",

    alignItems: "center",

    paddingVertical: 12,

    borderBottomWidth: 1,

    borderBottomColor: "#EEEEEE",
  },

  navigationInfo: {
    flex: 1,

    marginLeft: 15,
  },

  navigationTitle: {
    fontSize: 16,

    fontWeight: "bold",

    color: "#222",
  },

  navigationText: {
    fontSize: 13,

    color: "#777",

    marginTop: 3,

    lineHeight: 18,
  },

  troubleCard: {
    backgroundColor: "#FFFFFF",

    marginHorizontal: 18,

    padding: 18,

    borderRadius: 18,

    elevation: 2,
  },

  troubleHeader: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 10,
  },

  troubleTitle: {
    fontSize: 17,

    fontWeight: "bold",

    color: "#222",

    marginLeft: 10,
  },

  troubleText: {
    fontSize: 14,

    color: "#666",

    lineHeight: 21,
  },

  supportCard: {
    backgroundColor: "#E53935",

    margin: 18,

    padding: 22,

    borderRadius: 20,

    alignItems: "center",
  },

  supportTitle: {
    fontSize: 21,

    fontWeight: "bold",

    color: "#FFFFFF",

    marginTop: 10,
  },

  supportText: {
    fontSize: 14,

    color: "#FFFFFF",

    textAlign: "center",

    lineHeight: 21,

    marginTop: 8,
  },

  footer: {
    alignItems: "center",

    paddingVertical: 30,
  },

  footerText: {
    fontSize: 14,

    color: "#888",

    marginTop: 8,
  },
});
