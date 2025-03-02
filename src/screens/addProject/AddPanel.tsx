import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {Colors} from '../../constants/Theme';
import {AddProjectConstants} from '../../constants/AddProjectConstants';
import BackButton from '../../components/BackButton';
import Tile from '../../components/Tile';
import {FONT_FAMILY} from '../../constants/Fonts';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import CommonButton from '../../components/Button';
import Card from '../../components/Card';

const AddPanelScreen: React.FC = () => {
  return (
    <Card>
      <BackButton title={AddProjectConstants.installation} onPress={() => {}} />
      <Image
        source={require('../../images/home/qrScan.jpg')}
        style={{
          height: 200,
          width: '90%',
          marginVertical: 20,
          alignSelf: 'center',
        }}
      />
    </Card>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryColor,
    padding: 20,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 15,
  },
  addDeviceContainer: {marginTop: 20},
  deviceContainer: {flexDirection: 'row', flex: 1},
  fontSemiBold: {fontFamily: FONT_FAMILY.semiBold, color: Colors.black},
  addDevicesText: {fontFamily: FONT_FAMILY.regular, color: Colors.black},
  cctvImageContainer: {
    flex: 0.4,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  cctvImage: {height: '70%', width: '70%'},
});

export default AddPanelScreen;
