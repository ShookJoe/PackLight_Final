import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '../../constants/colors';

// Shared filled/flat button used everywhere 
// used for Cancel/Delete actions
function Button({ children, onPress, mode, style }) {
  return (
    <View style={style}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          mode === 'flat' && styles.flat,
          pressed && styles.pressed,
        ]}
      >
        <Text style={[styles.buttonText, mode === 'flat' && styles.flatText]}>
          {children}
        </Text>
      </Pressable>
    </View>
  );
}

export default Button;

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: Colors.primary500,
    alignItems: 'center',
  },
  flat: {
    backgroundColor: 'transparent',
  },
  buttonText: {
    color: Colors.white,
    fontWeight: '600',
  },
  flatText: {
    color: Colors.primary500,
  },
  pressed: {
    opacity: 0.7,
  },
});
