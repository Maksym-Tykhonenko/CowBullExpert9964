import React from 'react';
import {Image, ImageBackground, StyleSheet, View} from 'react-native';
import {WebView} from 'react-native-webview';
import {brandingAssets} from '../../constants/assets';

const html = `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}html,body{margin:0;background:transparent;height:100%;display:grid;place-items:center}.loader{animation:rotate 1s infinite;height:50px;width:50px}.loader:before,.loader:after{border-radius:50%;content:'';display:block;height:20px;width:20px}.loader:before{animation:ball1 1s infinite;background:#cb2025;box-shadow:30px 0 #f8b334;margin-bottom:10px}.loader:after{animation:ball2 1s infinite;background:#00a096;box-shadow:30px 0 #97bf0d}@keyframes rotate{0%{transform:rotate(0) scale(.8)}50%{transform:rotate(360deg) scale(1.2)}100%{transform:rotate(720deg) scale(.8)}}@keyframes ball1{0%,100%{box-shadow:30px 0 #f8b334;margin-bottom:10px}50%{box-shadow:0 0 #f8b334;margin-bottom:0;transform:translate(15px,15px)}}@keyframes ball2{0%,100%{box-shadow:30px 0 #97bf0d;margin-top:0}50%{box-shadow:0 0 #97bf0d;margin-top:-20px;transform:translate(15px,15px)}}</style></head><body><div class="loader"></div></body></html>`;

export function LoadingScreen() {
  return (
    <ImageBackground
      source={brandingAssets.loadingBackground}
      style={styles.root}
      resizeMode="cover">
      <View style={styles.shade} />
      <Image
        source={brandingAssets.logo}
        style={styles.logo}
        resizeMode="contain"
      />
      <View style={styles.loader}>
        <WebView
          originWhitelist={['*']}
          source={{html}}
          style={styles.web}
          scrollEnabled={false}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  shade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(12,13,45,.28)',
  },
  logo: {width: '86%', maxWidth: 380, height: 190, marginTop: 110},
  loader: {
    position: 'absolute',
    bottom: 34,
    width: 80,
    height: 80,
    overflow: 'hidden',
  },
  web: {backgroundColor: 'transparent'},
});
