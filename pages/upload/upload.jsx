import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  Alert,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, sizes, spacing, typography, ui } from '../../theme';
import SelectDropdown from 'react-native-select-dropdown';
import * as ImagePicker from 'expo-image-picker';
import { collection, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, firebaseConfigured } from '../../firebase';
import { createListing } from './listing.mjs';

const conditions = [
  'New',
  'Like-new',
  'Good',
  'Fair',
  'Poor',
  'Used',
  'Refurbished',
  'Other',
];

export default function Upload() {
  const [uploading, setUploading] = useState(false);
  const [image, setImage] = useState(null);
  const [deviceName, setDeviceName] = useState('');
  const [notes, setNotes] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('');
  const [error, setError] = useState('');

  const pickImage = async () => {
    if (uploading) return;
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });
      if (!result.canceled && result.assets?.[0]?.uri) {
        setImage(result.assets[0].uri);
        setError('');
      }
    } catch {
      setError('Could not open the image library. Please try again.');
    }
  };

  const handleSubmit = async () => {
    if (uploading) return;
    if (!firebaseConfigured) {
      setError(
        'Demo mode: listings are not saved. Run npm run setup to connect Firebase.'
      );
      return;
    }
    if (
      !deviceName.trim() ||
      !image ||
      !condition ||
      !price.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      setError('Add a title, condition, image and a valid nonnegative price.');
      return;
    }
    setUploading(true);
    setError('');
    try {
      await createListing(
        {
          title: deviceName.trim(),
          desc: notes.trim(),
          price: price.trim(),
          condition: condition,
          image,
        },
        {
          uploadImage: async (uri) => {
            const response = await fetch(uri);
            const blob = await response.blob();
            try {
              const imageRef = ref(
                storage,
                `Pictures/${Date.now()}-${Math.random()
                  .toString(36)
                  .slice(2)}.jpg`
              );
              await uploadBytes(imageRef, blob);
              return await getDownloadURL(imageRef);
            } finally {
              if (typeof blob.close === 'function') blob.close();
            }
          },
          saveDocument: (listing) => addDoc(collection(db, 'foryou'), listing),
        }
      );
      setDeviceName('');
      setNotes('');
      setPrice('');
      setImage(null);
      Alert.alert('Successful', 'Uploaded item to server!');
    } catch {
      setError(
        'Could not save this item. Check your connection and Firebase Storage/Firestore rules. No success was reported.'
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <SafeAreaView style={ui.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.title}>Upload an item</Text>
        {!firebaseConfigured ? (
          <Text style={ui.error}>
            Demo mode: add your Firebase keys (npm run setup) to save listings.
          </Text>
        ) : null}
        <View style={[ui.card, styles.form]}>
          <Text style={typography.heading}>Title</Text>
          <TextInput
            style={[ui.card, ui.input]}
            placeholder="Title"
            placeholderTextColor={colors.muted}
            value={deviceName}
            onChangeText={setDeviceName}
            editable={!uploading}
          />
          <Text style={typography.heading}>Condition</Text>
          <SelectDropdown
            data={conditions}
            defaultButtonText="Select condition"
            disabled={uploading}
            onSelect={setCondition}
            buttonTextAfterSelection={(item) => item}
            rowTextForSelection={(item) => item}
            buttonStyle={StyleSheet.flatten([ui.card, styles.dropdownButton])}
            buttonTextStyle={typography.body}
            dropdownStyle={ui.card}
            rowStyle={styles.dropdownRow}
            rowTextStyle={typography.body}
          />
          <Text style={typography.heading}>Notes</Text>
          <TextInput
            style={[ui.card, ui.input]}
            placeholder="Description"
            placeholderTextColor={colors.muted}
            value={notes}
            onChangeText={setNotes}
            editable={!uploading}
          />
          <Text style={typography.heading}>Price</Text>
          <TextInput
            style={[ui.card, ui.input]}
            placeholder="Price in USD"
            placeholderTextColor={colors.muted}
            value={price}
            onChangeText={setPrice}
            keyboardType="decimal-pad"
            editable={!uploading}
          />
          <TouchableOpacity
            accessibilityRole="button"
            style={[
              ui.button,
              ui.card,
              styles.imageButton,
              uploading && ui.disabled,
            ]}
            onPress={pickImage}
            disabled={uploading}
          >
            <Text style={styles.imageButtonText}>Choose Image</Text>
          </TouchableOpacity>
          {image ? (
            <Image source={{ uri: image }} style={styles.image} />
          ) : null}
          {error ? (
            <Text accessibilityRole="alert" style={ui.error}>
              {error}
            </Text>
          ) : null}
          {uploading ? (
            <ActivityIndicator
              accessibilityLabel="Uploading item"
              color={colors.accent}
            />
          ) : null}
          <TouchableOpacity
            accessibilityRole="button"
            style={[ui.button, uploading && ui.disabled]}
            onPress={handleSubmit}
            disabled={uploading}
          >
            <Text style={ui.buttonText}>
              {uploading ? 'Uploading...' : 'Add Item'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: sizes.tabClearance,
    gap: spacing.lg,
  },
  form: { padding: spacing.lg, gap: spacing.md },
  dropdownButton: { width: '100%', height: sizes.control },
  dropdownRow: {
    backgroundColor: colors.surface,
    borderBottomColor: colors.border,
  },
  imageButton: { borderColor: colors.accent },
  imageButtonText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.accent,
  },
  image: { width: '100%', height: sizes.preview, borderRadius: radius.card },
});
