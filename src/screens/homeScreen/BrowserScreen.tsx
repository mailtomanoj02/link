import React from 'react';
import {StyleSheet, View} from 'react-native';
import BackButton from '../../components/BackButton';
import Tile from '../../components/Tile';
import {HOME_CONSTANTS} from '../../constants/Home';
import {useThemeColors} from '../../constants/Theme';

const BrowseScreen: React.FC = () => {
  const Colors = useThemeColors();
  return (
    <View style={[styles.container, {backgroundColor: Colors.primaryColor}]}>
      <BackButton title={HOME_CONSTANTS.Browse} onPress={() => {}} />
      <View style={styles.optionsContainer}>
        <Tile
          size="m"
          icon={'folder-open'}
          fontColor={Colors.white}
          title={'Files'}
          titlePosition="in"
          bgColor={Colors.secondaryColor}
        />
        <Tile
          size="m"
          icon={'plus-circle'}
          fontColor={Colors.black}
          title={'Google Drive'}
          titlePosition="in"
          bgColor={Colors.white}
          image={require('../../images/home/google-drive.png')}
        />
        <Tile
          size="m"
          icon={'plus-circle'}
          fontColor={Colors.black}
          title={'One Drive'}
          titlePosition="in"
          bgColor={Colors.white}
          image={require('../../images/home/one-drive.png')}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 15,
  },
});

export default BrowseScreen;
