import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import MapView from "react-native-maps";

export default function Index() {
  const [status, setStatus] = useState("Requesting location permission...");

  useEffect(() => {
    (async () => {
      const { status: permission } =
        await Location.requestForegroundPermissionsAsync();
      if (permission !== "granted") {
        setStatus("Location permission denied");
        return;
      }
      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      const accuracy = Math.round(pos.coords.accuracy ?? 0);
      setStatus(
        `Lat ${pos.coords.latitude.toFixed(5)}, Lng ${pos.coords.longitude.toFixed(5)}, accuracy ${accuracy} m`,
      );
    })();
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
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  badge: {
    position: "absolute",
    top: 64,
    left: 16,
    right: 16,
    backgroundColor: "#16233A",
    borderRadius: 12,
    padding: 12,
  },
  badgeText: { color: "#FFFFFF", fontSize: 13 },
});
