import React from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';

import { CurvedBottomBarExpo } from 'react-native-curved-bottom-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import { NavigationContainer } from '@react-navigation/native';

import Map from './pages/map/map';
import Prices from './pages/price/prices';
import HomeScreen from './pages/Home/Home';
import Upload from './pages/upload/upload';
import { colors, navigationTheme, radius, sizes, spacing, ui } from './theme';

const tabLabels = {
  Home: 'Home',
  Saved: 'Saved',
  Notifications: 'Repair map',
  Chat: 'Price estimate',
};

export default function Navigate() {
  const renderIcon = (routeName, selectedTab) => {
    let icon = '';

    switch (routeName) {
      case 'Saved':
        icon = 'bookmark-outline';
        break;
      case 'Home':
        icon = 'home-outline';
        break;
      case 'Notifications':
        icon = 'map-outline';
        break;
      case 'Chat':
        icon = 'pricetag-outline';
        break;
    }

    return (
      <Ionicons
        name={icon}
        size={sizes.tabIcon}
        color={routeName === selectedTab ? colors.accent : colors.muted}
      />
    );
  };
  const renderTabBar = ({ routeName, selectedTab, navigate }) => {
    return (
      <TouchableOpacity
        onPress={() => navigate(routeName)}
        style={styles.tabItem}
        accessibilityRole="tab"
        accessibilityState={{ selected: routeName === selectedTab }}
        accessibilityLabel={tabLabels[routeName]}
      >
        {renderIcon(routeName, selectedTab)}
      </TouchableOpacity>
    );
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <CurvedBottomBarExpo.Navigator
        type="DOWN"
        screenOptions={{ headerShown: false }}
        shadowStyle={styles.shadow}
        height={sizes.tabBar}
        circleWidth={sizes.tabCutout}
        bgColor={colors.surface}
        initialRouteName="Home"
        borderTopLeftRight
        renderCircle={({ navigate }) => (
          <Animated.View style={styles.uploadCircle}>
            <TouchableOpacity
              style={styles.button}
              accessibilityRole="button"
              accessibilityLabel="Upload an item"
              onPress={() => navigate('Upload')}
            >
              <Ionicons
                name="add-outline"
                color={colors.onAccent}
                size={sizes.tabIcon}
              />
            </TouchableOpacity>
          </Animated.View>
        )}
        tabBar={renderTabBar}
      >
        <CurvedBottomBarExpo.Screen
          name="Home"
          component={() => <HomeScreen />}
          position="LEFT"
          options={{ headerShown: false }}
        />

        <CurvedBottomBarExpo.Screen
          name="Saved"
          component={() => <View style={ui.screen} />}
          position="LEFT"
          options={{ headerShown: false }}
        />
        <CurvedBottomBarExpo.Screen
          name="Notifications"
          position="RIGHT"
          options={{ headerShown: false }}
          component={() => <Map />}
        />
        <CurvedBottomBarExpo.Screen
          name="Chat"
          component={() => <Prices />}
          position="RIGHT"
          options={{ headerShown: false }}
        />
        <CurvedBottomBarExpo.Screen
          name="Upload"
          component={() => <Upload />}
        />
      </CurvedBottomBarExpo.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: colors.border,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 1,
    shadowRadius: spacing.sm,
  },
  button: {
    flex: 2,
    justifyContent: 'center',
  },
  uploadCircle: {
    width: sizes.uploadButton,
    height: sizes.uploadButton,
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    bottom: radius.round,
    shadowColor: colors.text,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: spacing.xs,
    elevation: 1,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
