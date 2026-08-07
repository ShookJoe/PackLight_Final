import { useContext, useEffect, useState } from 'react';
import { Alert, FlatList, Image, StyleSheet, Text, View } from 'react-native';

import PackItem from '../components/PackItem';
import Button from '../components/ui/Button';
import { Colors } from '../constants/colors';
import { deleteItem, fetchItems, fetchPack } from '../services/http';
import { PackContext } from '../store/packContext';
import { groupByCategory } from '../utils/weight';

// Loads the pack once on mount
// everything else comes from PackContext
function Dashboard({ navigation }) {
  const packCtx = useContext(PackContext);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadPack() {
      try {
        const [items, pack] = await Promise.all([fetchItems(), fetchPack()]);
        packCtx.setItems(items);
        packCtx.setTripDate(pack.tripDate ? new Date(pack.tripDate) : null);
      } catch (err) {
        setError('Could not load your pack. Check your Firebase config.');
      } finally {
        setIsLoading(false);
      }
    }

    loadPack();
  }, []);

  const { totalWeight } = groupByCategory(packCtx.items);

  // Confirm then delete: hits Firebase, then updates context to drop the row
  function deleteHandler(item) {
    Alert.alert('Delete Item', `Remove "${item.name}" from your pack?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteItem(item.id);
          packCtx.deleteItem(item.id);
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('../assets/images/packlight_backpack_icon.png')}
          style={styles.logo}
        />
        <View>
          <Text style={styles.title}>Your Pack</Text>
          <Text style={styles.subtitle}>{totalWeight} g total</Text>
        </View>
      </View>

      {error && <Text style={styles.error}>{error}</Text>}
      {isLoading && <Text style={styles.muted}>Loading...</Text>}

      {!isLoading && (
        <FlatList
          data={packCtx.items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PackItem
              item={item}
              onPress={() =>
                navigation.navigate('ManageItem', { itemId: item.id })
              }
              onDelete={() => deleteHandler(item)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Image
                source={require('../assets/images/icon.png')}
                style={styles.emptyImage}
              />
              <Text style={styles.muted}>
                No gear yet — add your first item below.
              </Text>
            </View>
          }
        />
      )}

      <Button
        style={styles.addButton}
        onPress={() => navigation.navigate('ManageItem')}
      >
        Add Item
      </Button>
    </View>
  );
}

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 24,
  },
  emptyImage: {
    width: 48,
    height: 48,
    borderRadius: 10,
    marginBottom: 8,
    opacity: 0.6,
  },
  muted: {
    textAlign: 'center',
    color: Colors.muted,
  },
  error: {
    textAlign: 'center',
    color: Colors.error500,
    marginHorizontal: 16,
  },
  addButton: {
    margin: 16,
  },
});
