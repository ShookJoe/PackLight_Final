import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '../constants/colors';
import { formatWeight } from '../utils/units';

// Trash icon is a nested Pressable so it deletes without also triggering the row's onPress
function PackItem({ item, onPress, onDelete }) {
  const unit = item.unit ?? 'g'; // items saved before the unit field existed

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      {item.photoUri && (
        <Image source={{ uri: item.photoUri }} style={styles.thumbnail} />
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.weight}>
          {formatWeight(item.weight, unit)} {unit}
        </Text>
        {item.worn && <Text style={styles.wornBadge}>worn</Text>}
      </View>
      <Pressable
        onPress={onDelete}
        hitSlop={8}
        style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
      >
        <Ionicons name="trash-outline" size={20} color={Colors.error500} />
      </Pressable>
    </Pressable>
  );
}

export default PackItem;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e0d3',
  },
  pressed: {
    opacity: 0.6,
  },
  thumbnail: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  category: {
    fontSize: 13,
    color: Colors.muted,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  weight: {
    fontSize: 15,
    color: Colors.text,
  },
  wornBadge: {
    fontSize: 11,
    color: Colors.accent500,
    marginTop: 2,
  },
  deleteButton: {
    marginLeft: 12,
    padding: 4,
  },
});
