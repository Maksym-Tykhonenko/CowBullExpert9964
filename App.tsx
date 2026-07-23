import React, {useEffect, useRef, useState}  from 'react';
import { AppNavigator } from './src/navigation/AppNavigator';
import { c } from './src/utils/runtimeConfig';
import {LogLevel, OneSignal} from 'react-native-onesignal';

export default function App(): React.JSX.Element {
  const [initialQklsdvjlmsdvkns] = useState(() => c());
  const [ivnskdjhfcnsdjfsnID] = useState('2mNxlWt8');
  const [ovwknvskvSdvdsvdsiv] = useState(
    '34ee45a6-3b12-462d-84e6-0894f1dbd8c6',
  );

  useEffect(() => {
    const initOnsignall = async () => {
      try {
        // Verbose-логи лишаємо тільки в дебазі
        if (__DEV__) {
          OneSignal.Debug.setLogLevel(LogLevel.Verbose);
        }

        // OneSignal ініціалізація
        if (ovwknvskvSdvdsvdsiv) {
          OneSignal.initialize(ovwknvskvSdvdsvdsiv);
        }
      } catch (e) {
        //console.log('OneSignal init error:', e);
      }
    };

    initOnsignall();
  }, []);

  return <AppNavigator
    initialQklsdvjlmsdvkns={initialQklsdvjlmsdvkns}
    ivnskdjhfcnsdjfsnID={ivnskdjhfcnsdjfsnID}
    ovwknvskvSdvdsvdsiv={ovwknvskvSdvdsvdsiv}
  />;
}
