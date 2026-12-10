import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collection, getDocs } from 'firebase/firestore';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Ionicons from '@expo/vector-icons/Ionicons';
import { InterTight_400Regular, useFonts } from '@expo-google-fonts/dev';
import { db, firebaseConfigured } from '../../firebase';
import { demoListings } from '../../demoData';
import {
  colors,
  navigationTheme,
  sizes,
  spacing,
  typography,
  ui,
} from '../../theme';
import ItemDetailsScreen from './itemdetails';
import ListingCarousel from './ListingCarousel';

const Stack = createStackNavigator();
const sections = [
  { collectionName: 'trending', title: 'Trending' },
  { collectionName: 'foryou', title: 'For You' },
  { collectionName: 'store', title: 'Similar to Recently Searched' },
];

function HomeHeader() {
  return (
    <View style={styles.header}>
      <View style={[ui.card, styles.search]}>
        <Ionicons name="search" size={sizes.icon} color={colors.muted} />
        <TextInput
          style={[ui.input, styles.searchInput]}
          placeholder="Search..."
          placeholderTextColor={colors.muted}
        />
      </View>
      <TouchableOpacity style={styles.cart} accessibilityLabel="Cart">
        <Ionicons
          name="cart-outline"
          size={sizes.tabIcon}
          color={colors.muted}
        />
      </TouchableOpacity>
      <Text style={styles.title}>Welcome to TechCycle!</Text>
    </View>
  );
}

function ListingsScreen() {
  const [fontsLoaded] = useFonts({ InterTight_400Regular });
  const [listings, setListings] = useState({});
  const [loadError, setLoadError] = useState('');
  const navigation = useNavigation();

  useEffect(() => {
    if (!firebaseConfigured) {
      setListings(demoListings);
      return;
    }

    async function loadListings(collectionName) {
      try {
        const snapshot = await getDocs(collection(db, collectionName));
        const items = snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));
        setListings((current) => ({ ...current, [collectionName]: items }));
      } catch {
        setLoadError(
          'Could not load listings. Check your Firebase configuration and rules.'
        );
      }
    }

    sections.forEach(({ collectionName }) => loadListings(collectionName));
  }, []);

  function openListing(item) {
    navigation.navigate('ItemDetailsScreen', {
      title: item.title,
      imageUrl: item.imageURL,
      desc: item.desc,
      date2: item.date,
      price: item.price,
      condition: item.condition,
    });
  }

  if (!fontsLoaded) return <View style={ui.screen} />;

  return (
    <SafeAreaView style={ui.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <HomeHeader />
        {loadError ? (
          <Text accessibilityRole="alert" style={[ui.error, styles.message]}>
            {loadError}
          </Text>
        ) : null}
        {sections.map(({ collectionName, title }) => (
          <ListingCarousel
            key={collectionName}
            title={title}
            items={listings[collectionName] ?? []}
            onSelect={openListing}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export default function HomeScreen() {
  return (
    <NavigationContainer independent theme={navigationTheme}>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={ListingsScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="ItemDetailsScreen" component={ItemDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: sizes.tabClearance },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.md,
  },
  searchInput: { flex: 1 },
  cart: { padding: spacing.sm },
  title: {
    ...typography.title,
    width: '100%',
    fontFamily: 'InterTight_400Regular',
    fontWeight: '400',
  },
  message: { marginHorizontal: spacing.lg, marginBottom: spacing.lg },
});
