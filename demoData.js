import { Image } from 'react-native';

// Sample listings shown when Firebase is not configured (demo mode).
const img = (asset) => Image.resolveAssetSource(asset).uri;

const phone = require('./assets/demo/phone.png');
const battery = require('./assets/demo/battery.png');
const screen = require('./assets/demo/screen.png');
const speaker = require('./assets/demo/speaker.png');
const laptop = require('./assets/demo/laptop.png');
const buds = require('./assets/demo/buds.png');
const camera = require('./assets/demo/camera.png');
const cable = require('./assets/demo/cable.png');
const watch = require('./assets/demo/watch.png');

const item = (id, title, asset, price, condition, desc) => ({
  id,
  title,
  imageURL: img(asset),
  price,
  condition,
  date: 'Dec 2026',
  desc,
});

export const demoListings = {
  trending: [
    item('t1', 'iPhone 11 Battery', battery, '28', 'Like new', 'Genuine replacement battery, 94% health. Pulled from a working phone.'),
    item('t2', 'OnePlus 9T Speaker', speaker, '12', 'Good', 'Loudspeaker module, tested and fully working.'),
    item('t3', 'Pixel 6 Screen', screen, '65', 'Good', 'OLED display assembly with a tiny edge scratch.'),
  ],
  foryou: [
    item('f1', 'MacBook Air Fan', laptop, '18', 'Like new', 'Cooling fan for a 2020 MacBook Air.'),
    item('f2', 'AirPods Case', buds, '22', 'Fair', 'Charging case only, charges and pairs normally.'),
    item('f3', 'USB-C Cable Bundle', cable, '9', 'New', 'Five braided 100W-rated USB-C cables.'),
  ],
  store: [
    item('s1', 'Galaxy S21 Camera', camera, '34', 'Good', 'Rear camera module, no cracks.'),
    item('s2', 'Apple Watch Band', watch, '15', 'Like new', 'Sport band, 44mm, barely worn.'),
    item('s3', 'iPhone 12 Digitizer', phone, '40', 'Good', 'Touch digitizer, tested on two phones.'),
  ],
};

export const demoEstimate = `Estimated value: about $40-$60 for this part.

Brand new: $50-$80
Like new: $40-$60
Good: $30-$50
Fair: $20-$40

Prices are rough estimates and vary with seller and location.`;
