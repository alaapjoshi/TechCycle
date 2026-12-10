import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import axios from 'axios';
import { demoEstimate } from '../../demoData';
import { firebaseConfigured } from '../../firebase';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors, sizes, spacing, typography, ui } from '../../theme';

const serverURL =
  process.env.EXPO_PUBLIC_AI_SERVER_URL || 'http://127.0.0.1:3012';

export default function Prices() {
  const [description, setDescription] = useState('');
  const [estimatedValue, setEstimatedValue] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleEstimateValue = async () => {
    if (loading) return;
    if (!description.trim()) {
      setError('Describe a device or part first.');
      return;
    }
    setLoading(true);
    setError('');
    setEstimatedValue('');
    if (!firebaseConfigured) {
      setEstimatedValue(demoEstimate);
      setLoading(false);
      return;
    }
    try {
      const response = await axios.post(
        `${serverURL.replace(/\/$/, '')}/estimate`,
        { description: description.trim() },
        { timeout: 65000 }
      );
      if (typeof response.data.text !== 'string' || !response.data.text.trim())
        throw new Error('No estimate returned.');
      setEstimatedValue(response.data.text);
    } catch (error) {
      setError(
        error.response?.data?.error ||
          'Could not reach the local AI server. Run npm run server on your Mac.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={ui.screen} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={typography.title}>Price estimate</Text>
        <Text style={typography.body}>
          Describe the device or part in detail.
        </Text>
        <View style={[ui.card, styles.form]}>
          <View style={[ui.card, styles.search]}>
            <Ionicons name="search" size={sizes.icon} color={colors.muted} />
            <TextInput
              style={[ui.input, styles.searchInput]}
              placeholder="e.g. iPhone 11 battery"
              placeholderTextColor={colors.muted}
              value={description}
              onChangeText={setDescription}
            />
          </View>
          <TouchableOpacity
            accessibilityRole="button"
            style={[ui.button, loading && ui.disabled]}
            disabled={loading}
            onPress={handleEstimateValue}
          >
            <Text style={ui.buttonText}>
              {loading ? 'Estimating...' : 'Estimate Value'}
            </Text>
          </TouchableOpacity>
        </View>
        {error ? (
          <Text accessibilityRole="alert" style={ui.error}>
            {error}
          </Text>
        ) : null}
        {estimatedValue ? (
          <View
            style={[ui.card, styles.result]}
            accessibilityLiveRegion="polite"
          >
            <Text style={typography.heading}>Estimated value</Text>
            <Text selectable style={typography.body}>
              {estimatedValue}
            </Text>
            <Text style={typography.caption}>
              Approximate model estimates, not live market prices.
            </Text>
          </View>
        ) : (
          <Text style={typography.caption}>
            Approximate model estimates, not live market prices.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: sizes.tabClearance,
    gap: spacing.md,
  },
  form: { padding: spacing.lg, gap: spacing.md },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.md,
  },
  searchInput: { flex: 1 },
  result: { padding: spacing.lg, gap: spacing.sm },
});
