import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useThemeColors} from '../constants/Theme';
import {SafeAreaView} from 'react-native-safe-area-context';

interface ButtonProps {
  children: any;
}
const Card: React.FC<ButtonProps> = ({children}) => {
  const Colors = useThemeColors();
  return (
    <SafeAreaView style={[styles.root, {backgroundColor: Colors.primaryColor}]}>
      <View style={styles.container}>{children}</View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  root: {flex: 1},
  container: {
    flex: 1,
    padding: 20,
  },
});

export default Card;
