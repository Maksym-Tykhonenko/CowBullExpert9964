import React from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {BottomTabs} from '../../components/BottomTabs';
import {Article} from '../../data';
import {MainTab} from '../../navigation/types';
import {colors} from '../../theme/colors';
import {isCompact} from '../../theme/metrics';

type Props = {
  article: Article;
  sourceTab: 'Breeds' | 'Care';
  favorite: boolean;
  onBack: () => void;
  onFavorite: () => void;
  onTabChange: (tab: MainTab) => void;
};

export function ArticleScreen({
  article,
  sourceTab,
  favorite,
  onBack,
  onFavorite,
  onTabChange,
}: Props) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.blue} />
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.back}>
          <Text style={styles.backText}>‹ Back</Text>
        </Pressable>
        <Text numberOfLines={1} style={styles.headerTitle}>
          {article.title}
        </Text>
      </View>
      <ScrollView style={styles.article} contentContainerStyle={styles.scroll}>
        <Image source={article.image} style={styles.image} />
        <View style={styles.body}>
          <Text style={styles.title}>{article.title}</Text>
          {article.paragraphs.map((paragraph, index) => (
            <Text key={index} style={styles.text}>
              {paragraph}
            </Text>
          ))}
          <View style={styles.actions}>
            <Pressable style={styles.action} onPress={onFavorite}>
              <Text style={styles.actionText}>
                {favorite ? '♥' : '♡'} Favorite
              </Text>
            </Pressable>
            <Pressable
              style={styles.action}
              onPress={() =>
                Share.share({
                  message: `${article.title}\n\n${article.paragraphs.join(
                    '\n\n',
                  )}`,
                })
              }>
              <Text style={styles.actionText}>↗ Share</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
      <BottomTabs active={sourceTab} onChange={onTabChange} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: colors.blue},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 11,
  },
  back: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#5459d1',
    backgroundColor: '#3036bd',
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  backText: {color: colors.white, fontWeight: '700'},
  headerTitle: {
    flex: 1,
    color: colors.white,
    fontSize: isCompact ? 17 : 21,
    fontWeight: '800',
  },
  article: {backgroundColor: colors.cream},
  scroll: {paddingBottom: 28},
  image: {width: '100%', height: isCompact ? 200 : 240, resizeMode: 'cover'},
  body: {padding: 20},
  title: {fontSize: 22, fontWeight: '900', color: colors.ink},
  text: {fontSize: 15.5, lineHeight: 24, color: colors.muted, marginTop: 17},
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
  },
  action: {
    borderWidth: 1,
    borderColor: '#aeb59e',
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 39,
    justifyContent: 'center',
  },
  actionText: {color: '#65685e'},
});
