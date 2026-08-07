import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Colors } from '../../constants/colors';

// textInputConfig spreads straight onto TextInput so any React Native prop works
function Input({ label, invalid, style, textInputConfig }) {
  return (
    <View style={[styles.inputContainer, style]}>
      <Text style={[styles.label, invalid && styles.invalidLabel]}>
        {label}
      </Text>
      <TextInput
        style={[styles.input, invalid && styles.invalidInput]}
        {...textInputConfig}
      />
    </View>
  );
}

export default Input;

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: 8,
  },
  label: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d8d3c4',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    backgroundColor: Colors.white,
  },
  invalidLabel: {
    color: Colors.error500,
  },
  invalidInput: {
    backgroundColor: '#fbe9e7',
    borderColor: Colors.error500,
  },
});
