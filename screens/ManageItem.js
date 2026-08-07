import { useContext, useLayoutEffect, useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import ItemImagePicker from '../components/ItemImagePicker';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import UnitToggle from '../components/ui/UnitToggle';
import { Colors } from '../constants/colors';
import { addItem, deleteItem, updateItem } from '../services/http';
import { PackContext } from '../store/packContext';
import { formatWeight, toGrams } from '../utils/units';

// Add and Edit share this screen. isEditing just checks route.params.itemId.
// Weight is always stored in grams
// weightUnit is only how it's displayed
function ManageItem({ route, navigation }) {
  const packCtx = useContext(PackContext);
  const editedItemId = route.params?.itemId;
  const isEditing = !!editedItemId;

  const selectedItem = packCtx.items.find((item) => item.id === editedItemId);
  const initialUnit = selectedItem?.unit ?? 'g';

  const [inputs, setInputs] = useState({
    name: { value: selectedItem?.name ?? '', isValid: true },
    weight: {
      value: selectedItem
        ? String(formatWeight(selectedItem.weight, initialUnit))
        : '',
      isValid: true,
    },
    category: { value: selectedItem?.category ?? '', isValid: true },
  });
  const [worn, setWorn] = useState(selectedItem?.worn ?? false);
  const [photoUri, setPhotoUri] = useState(selectedItem?.photoUri);
  const [weightUnit, setWeightUnit] = useState(initialUnit);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? 'Edit Item' : 'Add Item',
    });
  }, [navigation, isEditing]);

  function inputChangedHandler(field, value) {
    setInputs((current) => ({
      ...current,
      [field]: { value, isValid: true },
    }));
  }

  function cancelHandler() {
    navigation.goBack();
  }

  async function deleteHandler() {
    await deleteItem(editedItemId);
    packCtx.deleteItem(editedItemId);
    navigation.goBack();
  }

  async function submitHandler() {
    const enteredWeight = +inputs.weight.value;
    const weightIsValid = !isNaN(enteredWeight) && enteredWeight > 0;

    // Converts back to grams for storage (see utils/units.js)
    const itemData = {
      name: inputs.name.value.trim(),
      weight: weightIsValid ? Math.round(toGrams(enteredWeight, weightUnit)) : 0,
      unit: weightUnit,
      category: inputs.category.value.trim(),
      worn,
      photoUri: photoUri ?? null,
    };

    const nameIsValid = itemData.name.length > 0;
    const categoryIsValid = itemData.category.length > 0;

    // Per field isValid pattern marking which fields failed
    if (!nameIsValid || !weightIsValid || !categoryIsValid) {
      setInputs((current) => ({
        name: { value: current.name.value, isValid: nameIsValid },
        weight: { value: current.weight.value, isValid: weightIsValid },
        category: { value: current.category.value, isValid: categoryIsValid },
      }));
      return;
    }

    if (isEditing) {
      packCtx.updateItem(editedItemId, itemData);
      await updateItem(editedItemId, itemData);
    } else {
      const id = await addItem(itemData);
      packCtx.addItem({ ...itemData, id });
    }

    navigation.goBack();
  }

  const formIsInvalid =
    !inputs.name.isValid || !inputs.weight.isValid || !inputs.category.isValid;

  return (
    <ScrollView style={styles.container}>
      <Input
        label="Name"
        invalid={!inputs.name.isValid}
        textInputConfig={{
          onChangeText: inputChangedHandler.bind(this, 'name'),
          value: inputs.name.value,
        }}
      />
      <View style={styles.weightRow}>
        <Input
          label="Weight"
          style={styles.weightInput}
          invalid={!inputs.weight.isValid}
          textInputConfig={{
            keyboardType: 'decimal-pad',
            onChangeText: inputChangedHandler.bind(this, 'weight'),
            value: inputs.weight.value,
          }}
        />
        <UnitToggle value={weightUnit} onChange={setWeightUnit} />
      </View>
      <Input
        label="Category"
        invalid={!inputs.category.isValid}
        textInputConfig={{
          placeholder: 'e.g. Shelter, Sleep, Cooking',
          onChangeText: inputChangedHandler.bind(this, 'category'),
          value: inputs.category.value,
        }}
      />

      <View style={styles.wornRow}>
        <Text style={styles.wornLabel}>Worn (not carried in pack)</Text>
        <Switch value={worn} onValueChange={setWorn} />
      </View>

      <Text style={styles.wornLabel}>Photo</Text>
      <ItemImagePicker initialUri={photoUri} onTakeImage={setPhotoUri} />

      {formIsInvalid && (
        <Text style={styles.errorText}>
          Please fill in a name, category, and a weight greater than 0.
        </Text>
      )}

      <View style={styles.buttons}>
        <Button style={styles.button} mode="flat" onPress={cancelHandler}>
          Cancel
        </Button>
        <Button style={styles.button} onPress={submitHandler}>
          {isEditing ? 'Update' : 'Add'}
        </Button>
      </View>

      {isEditing && (
        <Button style={styles.deleteButton} mode="flat" onPress={deleteHandler}>
          Delete Item
        </Button>
      )}
    </ScrollView>
  );
}

export default ManageItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.background,
  },
  weightRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  weightInput: {
    flex: 1,
  },
  wornRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  wornLabel: {
    fontSize: 15,
    color: Colors.text,
  },
  errorText: {
    textAlign: 'center',
    color: Colors.error500,
    marginVertical: 8,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  button: {
    minWidth: 120,
    marginHorizontal: 8,
  },
  deleteButton: {
    marginTop: 16,
    alignSelf: 'center',
  },
});
