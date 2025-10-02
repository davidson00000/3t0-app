
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.kousuke.matrixmatch',
  appName: 'Matrix Match',
  webDir: 'dist',
  ios: {
    contentInset: 'always',
    backgroundColor: '#000000',
    scheme: 'capacitor'
  },
};

export default config;
