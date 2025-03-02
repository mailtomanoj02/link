import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {Text} from 'react-native-gesture-handler';
import {FONT_FAMILY} from '../constants/Fonts';
import {useThemeColors} from '../constants/Theme';

interface ButtonProps {
  title: string;
  size: 's' | 'm' | 'l';
  onPress: Function;
  bgColor?: string;
  textColor?: string;
  border?: boolean;
}
const CommonButton: React.FC<ButtonProps> = ({
  title,
  size,
  bgColor,
  textColor,
  border,
  onPress = () => {},
}) => {
  const Colors = useThemeColors();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.buttonContainer,
        sizeStyles[size],
        {
          backgroundColor: bgColor ?? Colors.secondaryColor,
          borderWidth: border ? 0.5 : 0,
        },
      ]}>
      <Text style={[styles.buttonText, {color: textColor ?? Colors.lightGrey}]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 20,
    padding: 10,
    width: 50,
    height: '80%',
  },

  buttonText: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: 20,
    alignSelf: 'center',
  },
});

const sizeStyles = StyleSheet.create({
  s: {height: 50, width: '45%'},
  m: {height: 50, width: '45%'},
  l: {height: 50, width: '100%'},
});

export default CommonButton;
