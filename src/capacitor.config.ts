import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.thegeekeuhhhhhhh.frontlinerush',
  appName: 'Frontline Rush',
  webDir: 'www',
  backgroundColor: '#101a17',
  plugins: {
    // full screen: the game draws behind the notch and hides the Android bars
    SystemBars: { hidden: true, style: 'DARK', initialViewportFitValueHint: 'cover' }
  }
};

export default config;
