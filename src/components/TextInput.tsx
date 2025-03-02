import React from 'react';
import {StyleSheet, TextInput} from 'react-native';
import {Text} from 'react-native-gesture-handler';
import {FONT_FAMILY} from '../constants/Fonts';
import {Colors} from '../constants/Theme';

interface ButtonProps {
  title: string;
  size?: 's' | 'm' | 'l';
}
const LinkTextInput: React.FC<ButtonProps> = ({
  title,
  size = 's',
  value,
  onChangeText,
}) => {
  return (
    <>
      <Text style={styles.headerText}>
        {title}
        <Text style={{color: Colors.red}}> * </Text>
      </Text>
      <TextInput
        style={[styles.textInput, sizeStyles[size]]}
        value={value}
        onChangeText={onChangeText}
      />
    </>
  );
};
const styles = StyleSheet.create({
  headerText: {
    color: Colors.black,
    fontSize: 15,
    fontFamily: FONT_FAMILY.regular,
    marginBlock: 10,
  },

  textInput: {
    borderColor: Colors.black,
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 10,
    color: Colors.black,
    fontFamily: FONT_FAMILY.regular,
    fontSize: 15,
  },
});
const sizeStyles = StyleSheet.create({
  s: {width: '100%', height: 50},
  m: {width: '100%', height: 50},
  l: {width: '100%', height: 100},
});

export default LinkTextInput;
