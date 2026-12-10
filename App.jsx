import React, { useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { LogBox } from 'react-native';
import Navigate from './Navigate';

const splashReady = SplashScreen.preventAutoHideAsync();
LogBox.ignoreAllLogs();

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);

  useEffect(() => {
    async function prepare() {
      await splashReady;

      setTimeout(async () => {
        await SplashScreen.hideAsync();

        setAppIsReady(true);
      }, 2000);
    }
    prepare();
  }, []);

  if (!appIsReady) {
    return null;
  }

  return <Navigate />;
}
