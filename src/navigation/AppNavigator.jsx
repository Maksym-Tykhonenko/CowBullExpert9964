import React, { useEffect, useState, useRef } from 'react';
import { AppState} from 'react-native';
import {ArticleScreen} from '../screens/Article/ArticleScreen';
import {BreedGameScreen} from '../screens/BreedGame/BreedGameScreen';
import {BreedsScreen} from '../screens/Breeds/BreedsScreen';
import {CareScreen} from '../screens/Care/CareScreen';
import {FeedCalculatorScreen} from '../screens/FeedCalculator/FeedCalculatorScreen';
import {LoadingScreen} from '../screens/Loading/LoadingScreen';
import {OnboardingScreen} from '../screens/Onboarding/OnboardingScreen';
import {QuizScreen} from '../screens/Quiz/QuizScreen';
import {WallpapersScreen} from '../screens/Wallpapers/WallpapersScreen';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import {LogLevel, OneSignal} from 'react-native-onesignal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
import GameView from '../screens/GameView';
import ProdView from '../screens/ProdView';


export function AppNavigator({
  initialQklsdvjlmsdvkns,
  ivnskdjhfcnsdjfsnID,
  ovwknvskvSdvdsvdsiv,
}) {
  const [route, setRoute] = useState(false);
  //console.log('route===>', route);
  const [isLoading, setIsLoading] = useState(false);
  const [responseToPushPermition, setResponseToPushPermition] = useState(false);
  ////('Дозвіл на пуши прийнято? ===>', responseToPushPermition);
  const [uniqVisit, setUniqVisit] = useState(true);
  ////console.log('uniqVisit===>', uniqVisit);
  const [addPartToLinkOnce, setAddPartToLinkOnce] = useState(true);
  ////console.log('addPartToLinkOnce in App==>', addPartToLinkOnce);
  const [oneSignalId, setOneSignalId] = useState(null);
  ////console.log('oneSignalId==>', oneSignalId);
  const [sab1, setSab1] = useState();
  const [atribParam, setAtribParam] = useState(null);
  //console.log('atribParam==>', atribParam);
  //console.log('sab1==>', sab1);
  const [idfa, setIdfa] = useState(null);
  //console.log('idfa==>', idfa);
  const [aceptTransperency, setAceptTransperency] = useState(false);
  const [adServicesAtribution, setAdServicesAtribution] = useState(null);
  const [isDataReady, setIsDataReady] = useState(false);
  const [completeLink, setCompleteLink] = useState(false);
  const [finalLink, setFinalLink] = useState('');
  const [pushOpenWebview, setPushOpenWebview] = useState(false);
  ////console.log('pushOpenWebview==>', pushOpenWebview);
  const [timeStampUserId, setTimeStampUserId] = useState(false);
  //console.log('timeStampUserId==>', timeStampUserId);
  const [checkAsaData, setCheckAsaData] = useState(null);
  const [cloacaPass, setCloacaPass] = useState(null);
  //console.log('cloacaPass==>', cloacaPass);
  const [customUserAgent, setCustomUserAgent] = useState(null);
  const [extinfo, setExtinfo] = useState(null);
  ////console.log('extinfoData==>', extinfo);
  const [idfv, setIdfv] = useState(null);
  //console.log('idfv==>', idfv);
  const [uid, setUid] = useState(null);
  //console.log('uid==>', uid);

  const pushOpenWebviewRef = useRef(false);

  const HBJYBJBJB_BJL = initialQklsdvjlmsdvkns;
  const YHBKJNBUKN_ID = ivnskdjhfcnsdjfsnID;

  const GHJJFMGYHJH_ATAD = new Date(2026, 5, 5, 8, 8, 0);

  useEffect(() => {
    //const targetData = GHJJFMGYHJH_ATAD; //дата з якої поч працювати webView
    //const currentData = new Date(); //текущая дата
    //
    //if (currentData <= targetData) {
    //requestTrackingPermission();
    //setAceptTransperency(true);
    //setIdfa('00000000-0000-0000-0000-000000000000');
    ////console.log('ATT статус:', trackingStatus);
    //}
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([checkUniqVisit(), getData()]); // Виконуються одночасно
      //onInstallConversionDataCanceller(); // Виклик до зміни isDataReady
      setIsDataReady(true); // Встановлюємо, що дані готові
    };

    fetchData();
  }, []); ///

  useEffect(() => {
    const finalizeProcess = async () => {
      if (isDataReady) {
        await fdjkvndfjvbfkdLIN(); // Викликати fdjkvndfjvbfkdLIN, коли всі дані готові
        //console.log('Фінальна лінка сформована!');
      }
    };

    finalizeProcess();
  }, [isDataReady, pushOpenWebview, timeStampUserId]); // Викликати, коли isDataReady або uid змінюється

  // uniq_visit
  const checkUniqVisit = async () => {
    const uniqVisitStatus = await AsyncStorage.getItem('uniqVisitStatus');
    let storedTimeStampUserId = await AsyncStorage.getItem('timeStampUserId');

    // додати діставання таймштампу з асінк сторідж

    if (!uniqVisitStatus) {
      // Генеруємо унікальний ID користувача з timestamp
      /////////////Timestamp + user_id generation
      const timestamp_user_id = `${new Date().getTime()}-${Math.floor(
        1000000 + Math.random() * 9000000,
      )}`;
      setTimeStampUserId(timestamp_user_id);
      //console.log('timeStampUserId==========+>', timeStampUserId);

      // Зберігаємо таймштамп у AsyncStorage
      await AsyncStorage.setItem('timeStampUserId', timestamp_user_id);

      await fetch(
        `${HBJYBJBJB_BJL}${YHBKJNBUKN_ID}?utretg=uniq_visit&jthrhg=${timestamp_user_id}`,
      );
      OneSignal.User.addTag('timestamp_user_id', timestamp_user_id);
      //console.log('унікальний візит!!!');
      setUniqVisit(false);
      await AsyncStorage.setItem('uniqVisitStatus', 'sent');

      // додати збереження таймштампу в асінк сторідж
    } else {
      if (storedTimeStampUserId) {
        setTimeStampUserId(storedTimeStampUserId);
        //console.log('Відновлений timeStampUserId:', storedTimeStampUserId);
      }
    }
  };

  const getData = async () => {
    try {
      const jsonData = await AsyncStorage.getItem('App');
      if (jsonData !== null) {
        const parsedData = JSON.parse(jsonData);
        //console.log('Дані дістаються в AsyncStorage');
        setRoute(parsedData.route);
        setResponseToPushPermition(parsedData.responseToPushPermition);
        setUniqVisit(parsedData.uniqVisit);
        setOneSignalId(parsedData.oneSignalId);
        setSab1(parsedData.sab1);
        setAtribParam(parsedData.atribParam);
        setAdServicesAtribution(parsedData.adServicesAtribution);
        setCheckAsaData(parsedData.checkAsaData);
        //setCompleteLink(parsedData.completeLink);
        //setFinalLink(parsedData.finalLink);
        setCloacaPass(parsedData.cloacaPass);
        setCustomUserAgent(parsedData.customUserAgent);
        setIdfa(parsedData.idfa ?? null);
        setIdfv(parsedData.idfv ?? null);
        setAceptTransperency(parsedData.aceptTransperency ?? false);
        setUid(parsedData.uid);
        setIsDataReady(parsedData.isDataReady);
        setTimeStampUserId(parsedData.timeStampUserId);
      } else {
        const uniqueId = await DeviceInfo.getUniqueId();
        setIdfv(uniqueId);

        await waitForAppActive();
        await delay(1200);

        // Якщо дані не знайдені в AsyncStorage
        const results = await Promise.all([
          //fdjdvhksfhvfkvvkdslnsJHJKHKnjnvdskvjns(),
          fkdlvndfknvfdknvdfkvn(),
        ]);

        // Результати виконаних функцій
        //console.log('Результати функцій:', results);
      }
    } catch (e) {
      ////console.log('Помилка отримання даних в getData:', e);
    }
  };

  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

  const waitForAppActive = () => {
    return new Promise(resolve => {
      if (AppState.currentState === 'active') {
        //Alert.alert('Додаток активний, продовжуємо виконання', AppState.currentState);
        resolve();
        return;
      }

      const sub = AppState.addEventListener('change', state => {
        if (state === 'active') {
          sub.remove();
          resolve();
        }
      });
    });
  };

  const setData = async () => {
    try {
      const data = {
        route,
        responseToPushPermition,
        uniqVisit,
        oneSignalId,
        sab1,
        atribParam,
        adServicesAtribution,
        //finalLink,
        //completeLink,
        checkAsaData,
        cloacaPass,
        customUserAgent,
        idfa,
        aceptTransperency,
        uid,
        isDataReady,
        timeStampUserId,
      };
      const jsonData = JSON.stringify(data);
      await AsyncStorage.setItem('App', jsonData);
      //console.log('Дані збережено в AsyncStorage');
    } catch (e) {
      //console.log('Помилка збереження даних:', e);
    }
  };

  useEffect(() => {
    setData();
  }, [
    route,
    responseToPushPermition,
    uniqVisit,
    oneSignalId,
    sab1,
    atribParam,
    adServicesAtribution,
    //finalLink,
    //completeLink,
    checkAsaData,
    cloacaPass,
    customUserAgent,
    idfa,
    aceptTransperency,
    uid,
    isDataReady,
    timeStampUserId,
  ]);
  {
    /** 
  const fdjdvhksfhvfkvvkdslnsJHJKHKnjnvdskvjns = async () => {
    try {
      const adServicesAttributionData =
        await AppleAdsAttribution.getAdServicesAttributionData();
      ////console.log('adservices' + adServicesAttributionData);

      // Извлечение значений из объекта
      ({attribution} = adServicesAttributionData); // Присваиваем значение переменной attribution
      ({keywordId} = adServicesAttributionData);

      setAdServicesAtribution(attribution);

      setAtribParam(attribution ? 'asa' : '');
      setCheckAsaData(JSON.stringify(adServicesAttributionData));

      //console.log(`Attribution: ${attribution}` + `KeywordId:${keywordId}`);
    } catch (error) {
      const {message} = error;
      //Alert.alert(message); // --> Some error message
    } finally {
      //console.log('Attribution');
    }
  };
*/
  }
  ///////// OneSignall
  const jkdsvbdsjkvndskvndskj = () => {
    return new Promise((resolve, reject) => {
      try {
        OneSignal.Notifications.requestPermission(true).then(res => {
          setResponseToPushPermition(res);

          const maxRetries = 5; // Кількість повторних спроб
          let attempts = 0;

          const fetchOneSignalId = () => {
            OneSignal.User.getOnesignalId()
              .then(deviceState => {
                if (deviceState) {
                  setOneSignalId(deviceState);
                  resolve(deviceState); // Розв'язуємо проміс, коли отримано ID
                } else if (attempts < maxRetries) {
                  attempts++;
                  setTimeout(fetchOneSignalId, 1000); // Повторна спроба через 1 секунду
                } else {
                  reject(new Error('Failed to retrieve OneSignal ID'));
                }
              })
              .catch(error => {
                if (attempts < maxRetries) {
                  attempts++;
                  setTimeout(fetchOneSignalId, 1000);
                } else {
                  //console.error('Error fetching OneSignal ID:', error);
                  reject(error);
                }
              });
          };

          fetchOneSignalId(); // Викликаємо першу спробу отримання ID
        });
      } catch (error) {
        reject(error);
      }
    });
  };

  // Виклик асинхронної функції jkdsvbdsjkvndskvndskj() з використанням async/await
  const fkdlvndfknvfdknvdfkvn = async () => {
    try {
      await jkdsvbdsjkvndskvndskj();
      // Якщо все Ok
    } catch (error) {
      //console.log('err в fkdlvndfknvfdknvdfkvn==> ', error);
    }
  };

  // Встановлюємо цей ID як OneSignal External ID
  useEffect(() => {
    if (timeStampUserId) {
      //console.log(
      //  'OneSignal.login із таймштампом:',
      //  timeStampUserId,
      //  'полетів',
      //);
      OneSignal.login(timeStampUserId);
    }
  }, [timeStampUserId]);

  // event push_open_browser & push_open_webview
  const dvnksjvndsjvdskvnksvndsknv = useRef(false); // Стан, щоб уникнути дублювання

  useEffect(() => {
    // Додаємо слухач подій
    const handleNotificationClick = async event => {
      if (dvnksjvndsjvdskvnksvndsknv.current) {
        return;
      }

      dvnksjvndsjvdskvnksvndsknv.current = true;

      try {
        const storedTimeStampUserId = await AsyncStorage.getItem(
          'timeStampUserId',
        );

        // ВАЖЛИВО: ref оновлюється одразу, state — ні
        pushOpenWebviewRef.current = true;
        setPushOpenWebview(true);

        // Якщо лінка вже була готова — скидаємо, щоб перегенерувати з yhugh=true
        setCompleteLink(false);

        const eventName = event?.notification?.launchURL
          ? 'push_open_browser'
          : 'push_open_webview';

        const pushEventUrl = `${HBJYBJBJB_BJL}${YHBKJNBUKN_ID}?utretg=${eventName}&jthrhg=${
          storedTimeStampUserId || ''
        }`;

        //console.log('OneSignal push event url =>', pushEventUrl);

        fetch(pushEventUrl).catch(error => {
          //console.log('Push event fetch error =>', error);
        });

        // Якщо всі дані вже готові — одразу перегенеруємо лінку
        if (isDataReady && uid) {
          await fdjkvndfjvbfkdLIN(true);
        }
      } catch (error) {
        //console.log('handleNotificationClick error =>', error);
      } finally {
        setTimeout(() => {
          dvnksjvndsjvdskvnksvndsknv.current = false;
        }, 2500);
      }
    };

    OneSignal.Notifications.addEventListener('click', handleNotificationClick);
    //Add Data Tags
    //OneSignal.User.addTag('timeStampUserId', timeStampUserId);

    return () => {
      // Видаляємо слухача подій при розмонтуванні
      OneSignal.Notifications.removeEventListener(
        'click',
        handleNotificationClick,
      );
    };
  }, []);

  ///////// Route useEff
  useEffect(() => {
    // чекаємо, поки прочитаємо AsyncStorage
    if (!isDataReady) return;

    // якщо вже є route або клоака вже проходила успішно – нічого не робимо
    if (route || cloacaPass) return;

    const checkUrl = `${HBJYBJBJB_BJL}${YHBKJNBUKN_ID}`;
    ////console.log('checkUrl==========+>', checkUrl);

    const targetData = GHJJFMGYHJH_ATAD; //дата з якої поч працювати webView
    const currentData = new Date(); //текущая дата

    if (currentData <= targetData) {
      //setCompleteLink(true);
      setRoute(false);

      return;
    }

    const dsjcbsdjhbcvhjsdbCLO = async () => {
      try {
        const userAgent = await DeviceInfo.getUserAgent();
        const systemVersion = DeviceInfo.getSystemVersion();
        const deviceModel = DeviceInfo.getModel();

        const customUserAgent = `${userAgent} ${deviceModel} Safari/604.1`;

        setCustomUserAgent(customUserAgent);

        const r = await fetch(checkUrl, {
          method: 'GET',
          headers: {
            'User-Agent': customUserAgent,
          },
        });

        //console.log('status по клоаке=++++++++++++=>', r.status);

        if (r.status !== 404) {
          setRoute(true);
          setCloacaPass(true); // 👈 збережеться в AsyncStorage через setData
        } else {
          setRoute(false);
        }
      } catch (e) {
        //console.log('errar', e);
        setRoute(false);
      }
    };

    dsjcbsdjhbcvhjsdbCLO();
  }, [isDataReady, route, cloacaPass]);

  ///////// Generate link
  const fdjkvndfjvbfkdLIN = async (openedFromPush = false) => {
    try {
      //if (!uid) {
      //  //console.log('fdjkvndfjvbfkdLIN: uid ще немає, лінку не формуємо');
      //  return;
      //}

      //console.log('Створення базової частини лінки');

      const baseUrl = [
        `${HBJYBJBJB_BJL}${YHBKJNBUKN_ID}?${YHBKJNBUKN_ID}=1`,
        //idfa ? `idfa=${idfa}` : 'idfa=00000000-0000-0000-0000-000000000000',
        //`uid=${uid}`,
        oneSignalId ? `jskdcbasjcjksac=${oneSignalId}` : '',
        `jthrhg=${timeStampUserId || ''}`,
      ]
        .filter(Boolean)
        .join('&');

      const additionalParams = atribParam ? `dvsvsvsv1=${atribParam}` : '';

      const shouldAddPushParam = openedFromPush || pushOpenWebviewRef.current;

      const product = `${baseUrl}${
        additionalParams ? `&${additionalParams}` : ''
      }${shouldAddPushParam ? '&yhugh=true' : ''}`;

      //console.log('Фінальна лінка сформована:', product);

      setFinalLink(product);

      setTimeout(() => {
        setCompleteLink(true);
      }, 2000);
    } catch (error) {
      //console.error('Помилка при формуванні лінку:', error);
    }
  };
  console.log('My product Url ==>', finalLink);

  // Бекап якщо якийсь параметр не отримано, щоб лінк все одно сформувався
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!completeLink) {
        //console.log('Fallback timer спрацював');

        //if (!uid) {
        //  //console.log('Fallback: uid ще немає, чекаємо далі');
        //  return;
        //}

        setFinalLink(
          `${HBJYBJBJB_BJL}${YHBKJNBUKN_ID}?${YHBKJNBUKN_ID}=1&jthrhg=${
            timeStampUserId || ''
          }&jskdcbasjcjksac=${oneSignalId || ''}`,
        );

        setCompleteLink(true);
      }
    }, 10500);

    return () => clearTimeout(timer);
  }, [completeLink, timeStampUserId, oneSignalId]);

  ///////// Route
  const Route = ({isFatch}) => {
    if (!completeLink) {
      // Показуємо тільки лоудери, поки acceptTransparency і completeLink не true
      //return null;
      return <LoadingScreen />;
    }

    if (isFatch) {
      return (
        <Stack.Navigator>
          <Stack.Screen
            initialParams={{
              product: finalLink,
              customUserAgent: customUserAgent,
            }}
            name="ProdView"
            component={ProdView}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="GameView"
            component={GameView}
            options={{
              headerShown: false,
              animation: 'slide_from_right',
              presentation: 'card',
              gestureEnabled: true,
            }}
          />
        </Stack.Navigator>
      );
    }
    return (
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="AppNavigatorFlow" component={AppNavigatorFlow} />
      </Stack.Navigator>
    );
  };

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true);
    }, 4000);
  }, []);

  return (
    <NavigationContainer>
      {!isLoading ? <LoadingScreen /> : <Route isFatch={route} />}
    </NavigationContainer>
  );
};

const AppNavigatorFlow = () => {
  const [route, setRoute] = useState({name: 'Onboarding'});
  const [favorites, setFavorites] = useState(new Set());
  const [, setPoints] = useState(0);
  const [wallet, setWallet] = useState({
    tickets: 0,
    unlockedWallpapers: new Set(),
  });

  //useEffect(() => {
  //  const timer = setTimeout(() => setRoute({name: 'Onboarding'}), 2200);
  //  return () => clearTimeout(timer);
  //}, []);

  const openTab = tab => setRoute({name: 'Main', tab});
  const openArticle = (article, sourceTab) =>
    setRoute({name: 'Article', article, sourceTab});
  const toggleFavorite = id =>
    setFavorites(current => {
      const next = new Set(current);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  const awardPoints = value => setPoints(current => current + value);
  const awardTicket = () =>
    setWallet(current => ({...current, tickets: current.tickets + 1}));
  const unlockWallpaper = (id, cost) =>
    setWallet(current => {
      if (
        current.tickets < cost ||
        current.unlockedWallpapers.has(id)
      ) {
        return current;
      }
      const unlockedWallpapers = new Set(current.unlockedWallpapers);
      unlockedWallpapers.add(id);
      return {
        tickets: current.tickets - cost,
        unlockedWallpapers,
      };
    });

  if (route.name === 'Loading') {
    return <LoadingScreen />;
  }
  if (route.name === 'Onboarding') {
    return <OnboardingScreen onComplete={() => openTab('Breeds')} />;
  }
  if (route.name === 'Article') {
    return (
      <ArticleScreen
        article={route.article}
        sourceTab={route.sourceTab}
        favorite={favorites.has(route.article.id)}
        onBack={() => openTab(route.sourceTab)}
        onFavorite={() => toggleFavorite(route.article.id)}
        onTabChange={openTab}
      />
    );
  }

  switch (route.tab) {
    case 'Breeds':
      return (
        <BreedsScreen
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onOpenArticle={article => openArticle(article, 'Breeds')}
          onTabChange={openTab}
        />
      );
    case 'Care':
      return (
        <CareScreen
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onOpenArticle={article => openArticle(article, 'Care')}
          onTabChange={openTab}
        />
      );
    case 'Feed':
      return <FeedCalculatorScreen onTabChange={openTab} />;
    case 'Quiz':
      return <QuizScreen onTabChange={openTab} onPoints={awardPoints} />;
    case 'Game':
      return <BreedGameScreen onTabChange={openTab} onTicket={awardTicket} />;
    case 'Wallpaper':
      return (
        <WallpapersScreen
          tickets={wallet.tickets}
          unlocked={wallet.unlockedWallpapers}
          onUnlock={unlockWallpaper}
          onTabChange={openTab}
        />
      );
  }
}
