import { useContext, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import CategoryBar from '../components/CategoryBar';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import UnitToggle from '../components/ui/UnitToggle';
import { Colors } from '../constants/colors';
import { updateTripDate } from '../services/http';
import { scheduleTripReminder } from '../services/notifications';
import { PackContext } from '../store/packContext';
import { formatWeight } from '../utils/units';
import { groupByCategory, splitByWorn } from '../utils/weight';

function formatDate(date) {
  return date ? date.toISOString().slice(0, 10) : '';
}

// Reads from PackContext only, no fetch of its own 
// displayUnit is just this screen's view separate from each item's own saved unit
function PackSummary() {
  const packCtx = useContext(PackContext);
  const { totalWeight, breakdown } = groupByCategory(packCtx.items);
  const { packWeight, wornWeight } = splitByWorn(packCtx.items);

  const [dateInput, setDateInput] = useState(formatDate(packCtx.tripDate));
  const [status, setStatus] = useState(null);
  const [displayUnit, setDisplayUnit] = useState('g');

  async function setReminderHandler() {
    const tripDate = new Date(dateInput);
    if (tripDate.toString() === 'Invalid Date' || tripDate <= new Date()) {
      setStatus('Enter a future date as YYYY-MM-DD.');
      return;
    }

    await updateTripDate(tripDate);
    packCtx.setTripDate(tripDate);
    // Fires 5 seconds from now as a confirmation
    await scheduleTripReminder(formatDate(tripDate));
    setStatus(`Trip set for ${formatDate(tripDate)} `);
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.totalRow}>
        <Text style={styles.sectionTitle}>Weight</Text>
        <UnitToggle value={displayUnit} onChange={setDisplayUnit} />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {formatWeight(totalWeight, displayUnit)} {displayUnit}
          </Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {formatWeight(packWeight, displayUnit)} {displayUnit}
          </Text>
          <Text style={styles.statLabel}>Pack Weight</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>
            {formatWeight(wornWeight, displayUnit)} {displayUnit}
          </Text>
          <Text style={styles.statLabel}>Worn Weight</Text>
        </View>
      </View>

      {breakdown.length === 0 && (
        <Text style={styles.muted}>Add some gear to see a breakdown.</Text>
      )}
      {breakdown.map((entry) => (
        <CategoryBar
          key={entry.category}
          category={entry.category}
          weight={formatWeight(entry.weight, displayUnit)}
          unit={displayUnit}
          percent={entry.percent}
        />
      ))}

      <View style={styles.reminderSection}>
        <Text style={styles.sectionTitle}>Trip Reminder</Text>
        <Input
          label="Trip date"
          textInputConfig={{
            placeholder: 'YYYY-MM-DD',
            maxLength: 10,
            onChangeText: setDateInput,
            value: dateInput,
          }}
        />
        <Button onPress={setReminderHandler}>Set Reminder</Button>
        {status && <Text style={styles.status}>{status}</Text>}
      </View>
    </ScrollView>
  );
}

export default PackSummary;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: Colors.primary100,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.muted,
    marginTop: 2,
  },
  muted: {
    color: Colors.muted,
  },
  reminderSection: {
    marginTop: 32,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e0d3',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  status: {
    marginTop: 8,
    textAlign: 'center',
    color: Colors.primary500,
  },
});
