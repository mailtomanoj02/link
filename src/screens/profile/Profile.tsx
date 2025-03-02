import React, {useState} from 'react';
import {BackHandler, StyleSheet, View} from 'react-native';
import CommonButton from '../../components/Button';
import {AddProjectConstants} from '../../constants/AddProjectConstants';
import BackButton from '../../components/BackButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import LinkTextInput from '../../components/TextInput';
import {SCREEN_NAME} from '../../constants/Navigation';
import Card from '../../components/Card';
import {mmkvStorage} from '../../../Storage';

const ProfileScreen: React.FC = ({navigation}) => {
  const [primary, setPrimary] = useState('');
  const [secondary, setSecondary] = useState('');

  const onPrimaryTestChange = text => {
    setPrimary(text);
  };
  const onSecondaryTextChange = text => {
    setSecondary(text);
  };
  console.log('==>', primary, secondary);
  return (
    <Card>
      <View style={{flex: 1, paddingBottom: 80}}>
        <BackButton title={'Change Theme'} onPress={() => {}} />
        <KeyboardAwareScrollView
          style={{padding: 10}}
          showsVerticalScrollIndicator={false}>
          <LinkTextInput
            title={'Primary'}
            value={primary}
            onChangeText={onPrimaryTestChange}
          />
          <LinkTextInput
            title={'Secondary'}
            value={secondary}
            onChangeText={onSecondaryTextChange}
          />
        </KeyboardAwareScrollView>
        <CommonButton
          size="l"
          title={'ChangeTheme'}
          onPress={() => {
            if (primary && secondary) {
              mmkvStorage.setString('primaryColor', primary);
              mmkvStorage.setString('secondaryColor', secondary);
              BackHandler.exitApp();
            }
          }}
        />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({});

export default ProfileScreen;
