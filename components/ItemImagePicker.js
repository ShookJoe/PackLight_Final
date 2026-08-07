import {
  launchCameraAsync,
  PermissionStatus,
  useCameraPermissions,
} from 'expo-image-picker';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, View } from 'react-native';

import { Colors } from '../constants/colors';
import OutlinedButton from './ui/OutlinedButton';

// Camera capture for a gear photo
function ItemImagePicker({ initialUri, onTakeImage }) {
  const [pickedImage, setPickedImage] = useState(initialUri);
  const [cameraPermissionInfo, requestPermission] = useCameraPermissions();

  // Returns null on first render, before it's checked anything
  if (!cameraPermissionInfo) {
    return (
      <View style={styles.container}>
        <View style={styles.imagePreview}>
          <ActivityIndicator size="large" color={Colors.primary500} />
        </View>
      </View>
    );
  }

  async function verifyPermissions() {
    if (cameraPermissionInfo.status === PermissionStatus.UNDETERMINED) {
      const permissionResponse = await requestPermission();
      return permissionResponse.granted;
    }

    if (cameraPermissionInfo.status === PermissionStatus.DENIED) {
      Alert.alert(
        'Insufficient Permissions!',
        'You need to grant camera permissions to photograph gear.'
      );
      return false;
    }

    return true;
  }

  async function takeImageHandler() {
    const hasPermission = await verifyPermissions();
    if (!hasPermission) {
      return;
    }

    const image = await launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!image.canceled) {
      setPickedImage(image.assets[0].uri);
      onTakeImage(image.assets[0].uri);
    }
  }

  let imagePreview = <Text style={styles.previewText}>No photo yet.</Text>;
  if (pickedImage) {
    imagePreview = <Image style={styles.image} source={{ uri: pickedImage }} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.imagePreview}>{imagePreview}</View>
      <OutlinedButton icon="camera" onPress={takeImageHandler}>
        {pickedImage ? 'Retake Photo' : 'Take Photo'}
      </OutlinedButton>
    </View>
  );
}

export default ItemImagePicker;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  imagePreview: {
    width: 120,
    height: 120,
    marginVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary100,
    borderRadius: 8,
    overflow: 'hidden',
  },
  previewText: {
    color: Colors.muted,
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
