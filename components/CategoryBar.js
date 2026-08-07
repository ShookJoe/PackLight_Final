import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '../constants/colors';

// PackSummary.js does the math and hands this already formatted numbers
function CategoryBar({ category, weight, unit, percent }) {
  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.category}>{category}</Text>
        <Text style={styles.stats}>
          {weight} {unit} · {percent.toFixed(0)}%
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percent}%` }]} />
      </View>
    </View>
  );
}

export default CategoryBar;

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  category: {
    fontWeight: '600',
    color: Colors.text,
  },
  stats: {
    color: Colors.muted,
  },
  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: '#e5e0d3',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.primary500,
    borderRadius: 5,
  },
});
