import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Colors} from '../constants/Theme';
import React, {useMemo} from 'react';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {FONT_FAMILY} from '../constants/Fonts';
interface TileProps {
  size: 's' | 'm' | 'l';
  titlePosition?: 'in' | 'out';
  icon?: string;
  fontColor?: string;
  title?: string;
  bgColor?: string;
  children?: React.ReactNode;
  onPress?: Function;
  image?: ImageSourcePropType;
}
const Tile: React.FC<TileProps> = ({
  size,
  icon,
  fontColor,
  title,
  titlePosition,
  bgColor,
  children,
  onPress = () => {},
  image,
}) => {
  const renderText = useMemo(
    () => (
      <Text
        style={[
          styles.fontStyle,
          {color: fontColor, textAlign: 'center'},
          textSize[size],
        ]}>
        {title}
      </Text>
    ),
    [fontColor, size, title],
  );

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={[
          !children ? styles.container : {},
          sizeStyles[size],
          {backgroundColor: bgColor},
        ]}>
        {image ? (
          <Image source={image} style={styles.imageStyle} />
        ) : icon ? (
          <FontAwesome name={icon} size={iconSizes[size]} color={fontColor} />
        ) : null}
        {titlePosition === 'in' && title ? renderText : null}
        {children}
      </View>
      {titlePosition === 'out' && title ? renderText : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fontStyle: {
    fontFamily: FONT_FAMILY.regular,
    marginTop: 10,
  },
  imageStyle: {height: 40, width: 40},
});

const sizeStyles = StyleSheet.create({
  s: {height: 65, width: 65, borderRadius: 25},
  m: {height: 145, width: 145, borderRadius: 25, margin: 10},
  l: {height: 130, width: '100%', borderRadius: 25},
});
const iconSizes = {
  s: 25,
  m: 30,
  l: 35,
};

const textSize = StyleSheet.create({
  s: {fontSize: 15},
  m: {fontSize: 15},
  l: {fontSize: 25},
});

export default Tile;
