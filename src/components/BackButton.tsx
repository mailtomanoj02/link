import React from 'react';
import {
  GestureResponderEvent,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {Text} from 'react-native-gesture-handler';
import {FONT_FAMILY} from '../constants/Fonts';
import {Colors} from '../constants/Theme';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';

interface ButtonProps {
  title: string;
}
const BackButton: React.FC<ButtonProps> = ({title}) => {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.buttonContainer}
      onPress={() => navigation.goBack()}>
      <Ionicons name="arrow-back" size={30} color={Colors.black} />
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  buttonContainer: {flexDirection: 'row'},

  buttonText: {
    color: Colors.black,
    fontSize: 20,
    fontFamily: FONT_FAMILY.semiBold,
    marginLeft: 10,
  },
});

export default BackButton;
