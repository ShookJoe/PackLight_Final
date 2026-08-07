import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

import Button from '../components/ui/Button';
import { Colors } from '../constants/colors';

const RADIUS_METERS = 15000;
const FALLBACK_REGION = {
  // Boulder, CO used if location permission is denied.
  latitude: 40.015,
  longitude: -105.2705,
  latitudeDelta: 0.2,
  longitudeDelta: 0.2,
};

// Labels a marker from its OpenStreetMap tags, Overpass returns tags not a category
function kindFromTags(tags) {
  if (tags.natural === 'peak') return 'Peak';
  if (tags.waterway === 'waterfall') return 'Waterfall';
  if (tags.natural === 'cave_entrance') return 'Cave';
  if (tags.highway === 'trailhead' || tags.information === 'trailhead')
    return 'Trailhead';
  return 'Point of interest';
}

// Overpass API (OpenStreetMap) free, no key. Pulls nearby trailheads,
// peaks, waterfalls, and caves within RADIUS_METERS.
async function fetchPointsOfInterest(latitude, longitude) {
  const query = `
    [out:json][timeout:25];
    (
      node["natural"="peak"](around:${RADIUS_METERS},${latitude},${longitude});
      node["waterway"="waterfall"](around:${RADIUS_METERS},${latitude},${longitude});
      node["natural"="cave_entrance"](around:${RADIUS_METERS},${latitude},${longitude});
      node["highway"="trailhead"](around:${RADIUS_METERS},${latitude},${longitude});
      node["information"="trailhead"](around:${RADIUS_METERS},${latitude},${longitude});
    );
    out body;
  `;

  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: query,
  });
  const json = await response.json();

  return json.elements
    .filter((el) => el.lat && el.lon)
    .map((el) => ({
      id: el.id,
      latitude: el.lat,
      longitude: el.lon,
      name: el.tags?.name || kindFromTags(el.tags || {}),
      kind: kindFromTags(el.tags || {}),
    }));
}

function TrailheadMap() {
  // region is both the camera position and the next search center
  // onRegionChangeComplete keeps it live so Refresh follows wherever you pan
  const [region, setRegion] = useState(null);
  const [pois, setPois] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function locateAndLoad() {
      let startRegion = FALLBACK_REGION;

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        try {
          const position = await Location.getCurrentPositionAsync({});
          startRegion = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            latitudeDelta: 0.2,
            longitudeDelta: 0.2,
          };
        } catch (err) {
          setError(
            'Could not get your location — showing Boulder, CO instead.'
          );
        }
      }

      setRegion(startRegion);
      await loadPois(startRegion.latitude, startRegion.longitude);
    }

    locateAndLoad();
  }, []);

  async function loadPois(latitude, longitude) {
    setIsLoading(true);
    setError(null);
    try {
      const results = await fetchPointsOfInterest(latitude, longitude);
      setPois(results);
    } catch (err) {
      setError('Could not load points of interest right now.');
    } finally {
      setIsLoading(false);
    }
  }

  if (!region) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Finding your location…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}
        onRegionChangeComplete={setRegion}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        showsUserLocation
        showsMyLocationButton
      >
        {pois.map((poi) => (
          <Marker
            key={poi.id}
            coordinate={{ latitude: poi.latitude, longitude: poi.longitude }}
            title={poi.name}
            description={poi.kind}
          />
        ))}
      </MapView>

      <View style={styles.overlay}>
        {error && <Text style={styles.error}>{error}</Text>}
        <Button
          onPress={() => loadPois(region.latitude, region.longitude)}
        >
          {isLoading ? 'Searching…' : `Refresh (${pois.length} found)`}
        </Button>
      </View>
    </View>
  );
}

export default TrailheadMap;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  muted: {
    color: Colors.muted,
  },
  overlay: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  error: {
    textAlign: 'center',
    color: Colors.error500,
    backgroundColor: Colors.white,
    borderRadius: 6,
    padding: 6,
    marginBottom: 8,
  },
});
