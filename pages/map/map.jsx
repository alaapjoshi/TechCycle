import React from 'react';
import { StyleSheet, View } from 'react-native';

import MapView, { Marker } from 'react-native-maps';
import { colors, ui } from '../../theme';

export default function Map() {
  const mapRegion = {
    latitude: 37.334547282326014,
    longitude: -122.00911805385397,
    latitudeDelta: 0.009,
    longitudeDelta: 0.04,
  };

  return (
    <View style={ui.screen}>
      <MapView style={styles.map} region={mapRegion}>
        <Marker
          pinColor={colors.accent}
          title="uBreakiFix Cupertino"
          description="We're Your Go-To for Mobile Woes"
          coordinate={{
            latitude: 37.327654018629204,
            longitude: -122.03833691344595,
          }}
        />
        <Marker
          pinColor={colors.accent}
          title="M.Y Phone Repairs"
          description="Fixing Phones, One Smile at a Time"
          coordinate={{
            latitude: 37.32892295025781,
            longitude: -122.03317984395478,
          }}
        />

        <Marker
          pinColor={colors.accent}
          title="Cellular Repair Centers"
          description="Cracked Screens, Happy Customers"
          coordinate={{
            latitude: 37.31255933559616,
            longitude: -121.93348405847343,
          }}
        />
        <Marker
          pinColor={colors.accent}
          title="ClickAway Computer + Phone + Network Repair"
          description="Your Phone's Second Chance"
          coordinate={{
            latitude: 37.36843131558033,
            longitude: -122.030101901254,
          }}
        />
        <Marker
          pinColor={colors.accent}
          title="Apple Infinite Loop"
          description="Turning Broken into Like-New"
          coordinate={{
            latitude: 37.334240380876274,
            longitude: -122.03053588908855,
          }}
        />
        <Marker
          pinColor={colors.accent}
          title="Phone Repair Shack Liq Store"
          description="Don't Replace, Repair with Care"
          coordinate={{
            latitude: 37.279943698484715,
            longitude: -121.89220331458017,
          }}
        />
        <Marker
          pinColor={colors.accent}
          title="Apple Park Repair Center"
          description="Revive, Repair, Repeat"
          coordinate={{
            latitude: 37.33369987020252,
            longitude: -122.00538796629121,
          }}
        />
        <Marker
          pinColor={colors.accent}
          title="Bay Area Phone Doctor LLC"
          description="Your Mobile Lifesaver – We Fix It All"
          coordinate={{
            latitude: 37.30818997146299,
            longitude: -121.8991917676322,
          }}
        />
        <Marker
          pinColor={colors.accent}
          title="Clever Tech"
          description="Bringing Life Back to Your Devices"
          coordinate={{
            latitude: 37.38913073147153,
            longitude: -121.89754372307765,
          }}
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    alignSelf: 'stretch',
  },
});
