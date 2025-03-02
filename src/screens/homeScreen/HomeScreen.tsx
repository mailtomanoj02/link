import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, Text, View} from 'react-native';
import {useThemeColors} from '../../constants/Theme';
import {HOME_CONSTANTS} from '../../constants/Home';
import {FONT_FAMILY} from '../../constants/Fonts';
import Tile from '../../components/Tile';
import {SCREEN_NAME} from '../../constants/Navigation';
import {ScrollView} from 'react-native-gesture-handler';
import Card from '../../components/Card';
// import FontAwesome from 'react-native-vector-icons/FontAwesome';

const tileData = [
  {icon: 'wifi', title: 'Wifi'},
  {icon: 'bluetooth-b', title: 'Bluetooth'},
  {icon: 'download', title: 'Updates'},
  {icon: 'camera-retro', title: 'Discover'},
];

const HomeScreen: React.FC = ({navigation}) => {
  const imageScale = useRef(new Animated.Value(0)).current;
  const Colors = useThemeColors();
  const tileOptions = [
    {
      icon: 'plus-circle',
      fontColor: Colors.white,
      title: 'Create Project',
      bgColor: Colors.secondaryColor,
      screen: SCREEN_NAME.ADD_PROJECT,
    },
    {
      icon: 'folder-open',
      fontColor: Colors.black,
      title: 'File Manager',
      bgColor: Colors.white,
      screen: SCREEN_NAME.BROWSE_SCREEN,
    },
    {
      icon: 'file-code-o',
      fontColor: Colors.black,
      title: 'Logs',
      bgColor: Colors.white,
    },
    {
      icon: 'check',
      fontColor: Colors.black,
      title: 'Panel Status',
      bgColor: Colors.white,
    },
  ];
  useEffect(() => {
    Animated.timing(imageScale, {
      toValue: 1,
      duration: 500,
      easing: Easing.quad,
      useNativeDriver: true,
    }).start();
  }, []);
  const renderTopBarOptions = () => {
    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}>
        {tileData.map((item, index) => (
          <Tile
            key={index}
            size="s"
            icon={item.icon}
            fontColor={Colors.black}
            title={item.title}
            titlePosition="out"
            bgColor={Colors.darkGrey}
          />
        ))}
      </View>
    );
  };
  const renderRecentProject = () => {
    return (
      <View style={styles.recentProjectContainer}>
        <Text style={styles.projectHeader}>
          {HOME_CONSTANTS.recentProjects}
        </Text>
        <Tile size="l" bgColor={Colors.lightGreen} titlePosition="in">
          <View style={styles.projectContainer}>
            <View
              style={{flex: 0.6, padding: 10, justifyContent: 'space-between'}}>
              <Text
                style={[
                  styles.fontSemiBold,
                  {fontSize: 20, color: Colors.black},
                ]}>
                Project Name
              </Text>
              <Text
                style={[
                  styles.projectContentText,
                  {fontSize: 15, color: Colors.black},
                ]}>
                Site Name: Ramapuram
              </Text>
              <Text
                style={[
                  styles.projectContentText,
                  {fontSize: 15, color: Colors.black},
                ]}>
                Zone: 01
              </Text>
              <Text
                style={[
                  styles.projectContentText,
                  {fontSize: 12, color: Colors.black},
                ]}>
                Created at: 15 Feb 2025
              </Text>
            </View>
            <View style={styles.buildingImageContainer}>
              <Animated.Image
                source={require('../../images/home/buildings.png')}
                style={[
                  styles.buildingImage,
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

  const renderOptions = () => {
    return (
      <View style={{paddingVertical: 20}}>
        <Text
          style={{
            fontSize: 20,
            fontFamily: FONT_FAMILY.semiBold,
          }}>
          {HOME_CONSTANTS.options}
        </Text>
        <View style={styles.optionsContainer}>
          {/* <View
            style={{
              position: 'absolute',
              backgroundColor: Colors.secondaryColor,
              padding: 20,
              borderRadius: 15,
              left: '41%',
              top: '41%',
            }}>
            <FontAwesome name={'qrcode'} size={50} color={'white'} />
          </View> */}
          {tileOptions.map((item, index) => (
            <Tile
              key={index}
              size="m"
              icon={item.icon}
              fontColor={item.fontColor}
              title={item.title}
              titlePosition="in"
              bgColor={item.bgColor}
              onPress={
                item?.screen ? () => navigation.navigate(item?.screen) : null
              }
            />
          ))}
        </View>
      </View>
    );
  };
  return (
    <Card>
      {renderTopBarOptions()}
      <ScrollView>
        {renderRecentProject()}
        {renderOptions()}
      </ScrollView>
    </Card>
  );
};

const styles = StyleSheet.create({
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  projectHeader: {
    marginVertical: 10,
    fontSize: 20,
    fontFamily: FONT_FAMILY.semiBold,
  },
  projectContainer: {flexDirection: 'row', flex: 1},
  projectContentText: {fontFamily: FONT_FAMILY.regular},
  fontSemiBold: {fontFamily: FONT_FAMILY.semiBold},
  buildingImage: {height: '85%', width: '90%'},
  buildingImageContainer: {
    flex: 0.4,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  recentProjectContainer: {marginTop: 20},
});

export default HomeScreen;
