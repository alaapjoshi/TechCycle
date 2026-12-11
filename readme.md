<p align="center"><img src="docs/images/banner.png" alt="TechCycle, a mobile marketplace for reusable electronics"></p>

TechCycle helps people who repair or resell electronics find spare parts, list their own, and estimate resale prices.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) ![Expo](https://img.shields.io/badge/Expo-49-000020?style=flat&logo=expo&logoColor=white) ![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%2B%20Storage-DD2C00?style=flat&logo=firebase&logoColor=white) ![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

## Highlights

- Built solo by Alaap Joshi at PeddieHacks 2023 and awarded the Solo Prize (USA Address only). [Devpost](https://devpost.com/software/techcycle)
- **7 automated tests** cover listing uploads and the price service, including failure cases.
- **9 fixed map pins** show locations around Cupertino.

## Gallery

<table>
  <tr>
    <td width="50%"><img src="docs/images/gallery-1.png" alt="Home feed with Trending and For You carousels showing an OnePlus 9T speaker and an iPhone 7 digitizer" /><br /><sub>Home feed with Trending and For You carousels of spare parts</sub></td>
    <td width="50%"><img src="docs/images/gallery-2.png" alt="Item detail screen for an iPhone 6 camera module, condition Good, priced at 10 dollars, with a Buy Now button" /><br /><sub>Listing details and asking price</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-3.png" alt="Price estimate screen with the query iPhone 11 Battery and resale ranges listed by condition" /><br /><sub>Price tab returning resale ranges by condition for an iPhone 11 battery</sub></td>
    <td width="50%"><img src="docs/images/gallery-4.png" alt="Native map near Apple Park with a red pin labeled Apple Park Repair Center" /><br /><sub>Fixed map pin near Apple Park</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/gallery-5.png" alt="Upload form filled with title iPhone 11 Battery, condition Like-new, notes, price 25 dollars, and a Choose Image button" /><br /><sub>Upload form with title, condition, notes, price, and photo picker</sub></td>
    <td width="50%"><img src="docs/images/gallery-6.png" alt="Diagram: Expo app connects to Firebase for listings and photos, and to a local Node.js server that calls the OpenAI Responses API" /><br /><sub>Architecture diagram for listings, photos, and price estimates</sub></td>
  </tr>
</table>

The first four images come from the [2023 Devpost demo](https://www.youtube.com/watch?v=VKVpra67uo4). The interface and price service have changed since that recording. The last row shows a local upload-form capture and the current architecture. [Image sources](docs/images/README.md)

## How it works

- The home feed reads the `trending`, `foryou`, and `store` Firestore collections. New listings go to `foryou` after the photo uploads to Firebase Storage and returns a download URL.
- The price tab sends an item description to a local Node.js service. The service validates the request and calls the OpenAI Responses API with its server-side key.

## Run it

Use Node.js 20.12 or newer and an iOS Simulator that supports Expo SDK 49. Enable Firestore and Storage in a Firebase project and configure rules for your development data.

```bash
git clone https://github.com/alaapjoshi/TechCycle.git
cd TechCycle
npm ci
npm run setup
npm run ios
```

Enter the Firebase web app settings when prompted. Keep the optional OpenAI key in `server/.env` as `OPENAI_API_KEY`. Start the price service in a second terminal to enable estimates.

```bash
npm run server
```

Run the tests with `npm test`. They run without Firebase or OpenAI credentials.

## Stack

| Layer | Technology |
| --- | --- |
| Mobile | JavaScript, React 18, React Native 0.72, Expo SDK 49 |
| Navigation and UI | React Navigation, React Native Reanimated, React Native Maps |
| Data and photos | Firebase Firestore and Storage |
| Price estimates | Node.js HTTP server, OpenAI Responses API |

## Notes

- Checkout, messaging, cart actions, and search filtering are unfinished.
- Map pins are hard-coded. Resale estimates are model-generated and can differ from actual sale prices.
- The price service binds to `127.0.0.1:3012` for local development on the simulator host.

## Author and license

Alaap Joshi. [GitHub](https://github.com/alaapjoshi) · [LinkedIn](https://linkedin.com/in/alaapjoshi)

MIT. See [LICENSE](LICENSE).
