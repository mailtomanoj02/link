/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet, View} from 'react-native';
import {Colors} from './src/constants/Theme';
import {AppContainer} from './src/navigation/AppNavigation';

function App(): React.JSX.Element {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={Colors.primaryColor}
        animated={true}
      />
      <AppContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.primaryColor},
});

export default App;
