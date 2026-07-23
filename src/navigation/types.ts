import {Article} from '../data';

export type MainTab =
  | 'Breeds'
  | 'Care'
  | 'Feed'
  | 'Quiz'
  | 'Game'
  | 'Wallpaper';

export type AppRoute =
  | {name: 'Loading'}
  | {name: 'Onboarding'}
  | {name: 'Main'; tab: MainTab}
  | {name: 'Article'; article: Article; sourceTab: 'Breeds' | 'Care'};

export type NavigationActions = {
  openTab: (tab: MainTab) => void;
  openArticle: (article: Article, sourceTab: 'Breeds' | 'Care') => void;
  goBack: () => void;
};
