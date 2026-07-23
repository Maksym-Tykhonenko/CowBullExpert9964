import React from 'react';
import {Image, Pressable, Share, StyleSheet, Text, View} from 'react-native';
import {Article} from '../data';
import {colors} from '../theme/colors';
import {isCompact} from '../theme/metrics';

type Props = {
  article: Article;
  favorite: boolean;
  onFavorite: () => void;
  onRead: () => void;
};

export function ArticleCard({article, favorite, onFavorite, onRead}: Props) {
  return (
    <View style={styles.card}>
      <Image source={article.image} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.description}>
          {article.short} Learn how this subject supports healthy, productive
          and resilient herds.
        </Text>
        <View style={styles.actions}>
          <Pressable
            style={styles.ghost}
            onPress={() =>
              Share.share({message: `${article.title}\n\n${article.short}`})
            }>
            <Text style={styles.ghostText}>↗ Share</Text>
          </Pressable>
          <Pressable style={styles.ghost} onPress={onFavorite}>
            <Text style={styles.ghostText}>
              {favorite ? '♥' : '♡'} Favorite
            </Text>
          </Pressable>
          <Pressable style={styles.read} onPress={onRead}>
            <Text style={styles.readText}>▤ Read</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 23,
    backgroundColor: colors.cream,
    overflow: 'hidden',
    marginBottom: 18,
  },
  image: {width: '100%', height: isCompact ? 160 : 185, resizeMode: 'cover'},
  body: {padding: 16},
  title: {fontSize: 19, fontWeight: '800', color: colors.ink},
  description: {
    fontSize: 14.5,
    lineHeight: 22,
    color: colors.muted,
    marginTop: 9,
  },
  actions: {flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14},
  ghost: {
    borderWidth: 1,
    borderColor: '#aeb59e',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 37,
    justifyContent: 'center',
  },
  ghostText: {fontSize: 12, color: '#65685e'},
  read: {
    backgroundColor: colors.gold,
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 37,
    justifyContent: 'center',
    marginLeft: 'auto',
  },
  readText: {color: colors.white, fontWeight: '800'},
});
