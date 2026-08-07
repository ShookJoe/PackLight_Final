import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '../../constants/colors';
import { WEIGHT_UNITS } from '../../utils/units';

// 4 way segmented control for g/kg/oz/lb. Reports which unit is selected
// it never converts anything itself, so what it does with the selection is entirely up to the caller
// ManageItem.js and PackSummary.js each use it differently
function UnitToggle({ value, onChange }) {
  return (
    <View style={styles.row}>
      {WEIGHT_UNITS.map((unit) => (
        <Pressable
          key={unit}
          onPress={() => onChange(unit)}
          style={[styles.option, value === unit && styles.optionActive]}
        >
          <Text style={[styles.text, value === unit && styles.textActive]}>
            {unit}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export default UnitToggle;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    borderRadius: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.primary500,
  },
  option: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  optionActive: {
    backgroundColor: Colors.primary500,
  },
  text: {
    color: Colors.primary500,
    fontWeight: '600',
    fontSize: 13,
  },
  textActive: {
    color: Colors.white,
  },
});
