import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, Text, View} from 'react-native';
import {AddProjectConstants} from '../../constants/AddProjectConstants';
import BackButton from '../../components/BackButton';
import Tile from '../../components/Tile';
import {FONT_FAMILY} from '../../constants/Fonts';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CommonButton from '../../components/Button';
import Card from '../../components/Card';
import {useThemeColors} from '../../constants/Theme';

const InstallationScreen: React.FC = ({navigation}) => {
  const imageScale = useRef(new Animated.Value(0)).current;
  const Colors = useThemeColors();
  useEffect(() => {
    Animated.timing(imageScale, {
      toValue: 1,
      duration: 600,
      easing: Easing.quad,
      useNativeDriver: true,
    }).start();
  }, []);
  const renderOptions = () => {
    return (
      <View style={styles.optionsContainer}>
        <Tile
          size="m"
          icon={'plus-circle'}
          fontColor={Colors.white}
          title={AddProjectConstants.addPanels}
          titlePosition="in"
          bgColor={Colors.secondaryColor}
        />
        <Tile
          size="m"
          icon={'plus-circle'}
          fontColor={Colors.black}
          title={AddProjectConstants.addZones}
          titlePosition="in"
          bgColor={Colors.white}
        />
      </View>
    );
  };

  const renderAddDevices = () => {
    return (
      <View style={styles.addDeviceContainer}>
        <Tile size="l" bgColor={Colors.lightGreen} titlePosition="in">
          <View style={styles.deviceContainer}>
            <View
              style={{flex: 0.6, padding: 10, justifyContent: 'space-between'}}>
              <Text
                style={[
                  styles.fontSemiBold,
                  {fontSize: 20, color: Colors.black},
                ]}>
                {`Add Devices\t`}
                <FontAwesome
                  name={'plus-circle'}
                  size={20}
                  color={Colors.black}
                  style={{marginLeft: 10}}
                />
              </Text>
              <Text style={[styles.addDevicesText, {color: Colors.black}]}>
                {`Detection: 0`}
              </Text>
              <Text style={[styles.addDevicesText, {color: Colors.black}]}>
                {`Module: 0`}
              </Text>
              <Text style={[styles.addDevicesText, {color: Colors.black}]}>
                {`Call Point: 0`}
              </Text>
            </View>
            <View style={styles.cctvImageContainer}>
              <Animated.Image
                source={require('../../images/home/cctv-camera.png')}
                style={[
                  styles.cctvImage,
                  {
                    transform: [
                      {
                        scale: imageScale,
                      },
                    ],
                  },
                ]}
              />
            </View>
          </View>
        </Tile>
      </View>
    );
  };
  return (
    <Card>
      <BackButton title={AddProjectConstants.installation} onPress={() => {}} />
      {renderOptions()}
      {renderAddDevices()}
      <View
        style={{
          flex: 1,
          alignItems: 'flex-end',
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        {/* <CommonButton
          size="s"
          title={'Cancel'}
          onPress={() => navigation.goBack()}
          bgColor={Colors.white}
          textColor={Colors.black}
          border={true}
        /> */}
        <CommonButton size="l" title={'Next'} onPress={() => {}} />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  addDeviceContainer: {marginTop: 20},
  deviceContainer: {flexDirection: 'row', flex: 1},
  fontSemiBold: {fontFamily: FONT_FAMILY.semiBold},
  addDevicesText: {fontFamily: FONT_FAMILY.regular, fontSize: 17},
  cctvImageContainer: {
    flex: 0.4,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  cctvImage: {height: '70%', width: '70%'},
});

export default InstallationScreen;
