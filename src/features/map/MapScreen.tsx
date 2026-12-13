import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import MapView from "react-native-maps";

import { useAuth } from "../auth/AuthContext";

export function MapScreen() {
  const { user, signOut } = useAuth();
  const [status, setStatus] = useState("Requesting location permission...");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const { status: permission } =
          await Location.requestForegroundPermissionsAsync();
        if (permission !== "granted") {
          if (!cancelled) setStatus("Location permission denied");
          return;
        }

        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });
        if (cancelled) return;

        const accuracy = Math.round(pos.coords.accuracy ?? 0);
        setStatus(
          `Lat ${pos.coords.latitude.toFixed(5)}, Lng ${pos.coords.longitude.toFixed(5)}, accuracy ${accuracy} m`,
        );
      } catch {
        if (!cancelled) setStatus("Could not get your location");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        showsUserLocation
        initialRegion={{
          latitude: 14.676,
          longitude: 121.0437,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
      />

      <View style={styles.topBar}>
        <View style={styles.greeting}>
          <Text style={styles.greetingText} numberOfLines={1}>
            Hi, {user?.displayName ?? "Explorer"}
          </Text>
        </View>
        <Pressable
          style={styles.signOut}
          onPress={signOut}
          accessibilityRole="button"
          accessibilityLabel="Sign out"
        >
          <Text style={styles.signOutText}>Sign out</Text>
        </Pressable>
      </View>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  topBar: {
    position: "absolute",
    top: 64,
    left: 16,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  greeting: {
    flexShrink: 1,
    backgroundColor: "#16233A",
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  greetingText: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },
  signOut: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#16233A",
    borderRadius: 22,
    minHeight: 44,
    paddingHorizontal: 16,
  },
  signOutText: { color: "#F2B84B", fontSize: 14, fontWeight: "600" },
  badge: {
    position: "absolute",
    top: 120,
    left: 16,
    right: 16,
    backgroundColor: "#16233A",
    borderRadius: 12,
    padding: 12,
  },
  badgeText: { color: "#FFFFFF", fontSize: 13 },
});
