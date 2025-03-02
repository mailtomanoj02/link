import React from 'react';
import {StyleSheet, View} from 'react-native';
import CommonButton from '../../components/Button';
import {AddProjectConstants} from '../../constants/AddProjectConstants';
import BackButton from '../../components/BackButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import LinkTextInput from '../../components/TextInput';
import {SCREEN_NAME} from '../../constants/Navigation';
import Card from '../../components/Card';

const AddProjectScreen: React.FC = ({navigation}) => {
  return (
    <Card>
      <BackButton title={AddProjectConstants.addProject} onPress={() => {}} />
      <KeyboardAwareScrollView
        style={{padding: 10}}
        showsVerticalScrollIndicator={false}>
        <LinkTextInput title={AddProjectConstants.projectName} />
        <LinkTextInput title={AddProjectConstants.siteName} />
        <LinkTextInput title={AddProjectConstants.buildingName} />
        <LinkTextInput title={AddProjectConstants.customerName} />
        <LinkTextInput title={AddProjectConstants.panelName} />
        <LinkTextInput title={AddProjectConstants.location} />
        <LinkTextInput title={AddProjectConstants.installerName} />
        <LinkTextInput title={AddProjectConstants.details} size="l" />
      </KeyboardAwareScrollView>
      <CommonButton
        size="l"
        title={AddProjectConstants.addProject}
        onPress={() => navigation.navigate(SCREEN_NAME.INSTALLATION)}
      />
    </Card>
  );
};

const styles = StyleSheet.create({});

export default AddProjectScreen;
