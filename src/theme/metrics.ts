import {Dimensions} from 'react-native';

export const screenWidth = Dimensions.get('window').width;
export const isCompact = screenWidth < 370;
export const spacing = {xs: 4, sm: 8, md: 16, lg: 20, xl: 28} as const;
