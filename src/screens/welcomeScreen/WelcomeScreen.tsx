import React, {useEffect, useRef} from 'react';
import {Image, StyleSheet, Text, View, Animated, Easing} from 'react-native';
import {useThemeColors} from '../../constants/Theme';
import {HOME_CONSTANTS} from '../../constants/Home';
import {FONT_FAMILY} from '../../constants/Fonts';
import CommonButton from '../../components/Button';
import {SCREEN_NAME} from '../../constants/Navigation';
import Card from '../../components/Card';

const WelcomeScreen: React.FC = ({navigation}) => {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const animateButton = useRef(new Animated.Value(0)).current;
  const animateButtonStyle = {
    opacity: animateButton.interpolate({
      inputRange: [0, 1, 2, 3, 4, 5, 6],
      outputRange: [0, 1, 1, 1, 1, 1, 1],
    }),
    transform: [
      {
        scale: animateButton.interpolate({
          inputRange: [0, 1, 2, 3, 4, 5, 6],
          outputRange: [0.95, 1, 0.95, 1, 0.95, 1, 0.95],
        }),
      },
    ],
  };
  const Colors = useThemeColors();
  console.log('==>', Colors);

  useEffect(() => {
    Animated.timing(animateButton, {
      toValue: 6,
      duration: 4000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, []);
  return (
    <Card>
      <View style={styles.container}>
        <Text style={[styles.title, {color: Colors.secondaryColor}]}>
          {HOME_CONSTANTS.appName}
        </Text>
        <Animated.Image
          source={require('../../images/home/newLogo.png')}
          style={[
            styles.imageStyle,
            {
              transform: [
                {
                  scale: scaleValue,
                },
              ],
            },
          ]}
          resizeMode="contain"
        />
        <Text style={[styles.contentHeader, {color: Colors.secondaryColor}]}>
          {HOME_CONSTANTS.welcome}
        </Text>
        <Text
          style={[styles.contentDescription, {color: Colors.secondaryColor}]}>
          {HOME_CONSTANTS.welcomeMessage}
        </Text>
        <Animated.View style={[{width: '100%'}, animateButtonStyle]}>
          <CommonButton
            title={HOME_CONSTANTS.getStarted}
            size="l"
            onPress={() => {
              Animated.timing(scaleValue, {
                toValue: 2,
                duration: 500,
                easing: Easing.quad,
                useNativeDriver: true,
              }).start(() => {
                scaleValue.setValue(1);
              });
              navigation.navigate('HomeTabs');
              //
            }}
          />
        </Animated.View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontFamily: FONT_FAMILY.boldItalic,
    fontSize: 35,
  },
  contentHeader: {
    fontFamily: FONT_FAMILY.semiBold,
    fontSize: 28,
    alignSelf: 'flex-start',
    marginBottom: 5,
  },
  contentDescription: {
    fontFamily: FONT_FAMILY.regular,
    fontSize: 18,
    marginBottom: 20,
  },
  imageStyle: {height: 220, width: '95%'},
});

export default WelcomeScreen;
