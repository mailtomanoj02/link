import {NavigationContainer} from '@react-navigation/native';
import {
  CardStyleInterpolators,
  createStackNavigator,
} from '@react-navigation/stack';
import {SCREEN_NAME} from '../constants/Navigation';
import HomeScreen from '../screens/homeScreen/HomeScreen';
import WelcomeScreen from '../screens/welcomeScreen/WelcomeScreen';
import AddProjectScreen from '../screens/addProject/AddProjectScreen';
import InstallationScreen from '../screens/addProject/InstallationScreen';
import BrowseScreen from '../screens/homeScreen/BrowserScreen';
import AddPanelScreen from '../screens/addProject/AddPanel';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Colors} from '../constants/Theme';
import {FONT_FAMILY} from '../constants/Fonts';
import ProfileScreen from '../screens/profile/Profile';

const Stack = createStackNavigator();

const Tab = createBottomTabNavigator();

const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'qr-code' : 'qr-code-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.secondaryColor,
        tabBarInactiveTintColor: Colors.secondaryColor,
        tabBarLabelStyle: {fontFamily: FONT_FAMILY.semiBold, fontSize: 12},
        tabBarStyle: {
          backgroundColor: Colors.white,
          height: 100,
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          elevation: 5,
          shadowColor: '#000',
          shadowOffset: {width: 0, height: -2},
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        headerShown: false,
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName={SCREEN_NAME.WELCOME_SCREEN}
      screenOptions={{headerShown: false}}>
      <Stack.Screen
        name={SCREEN_NAME.WELCOME_SCREEN}
        component={WelcomeScreen}
      />
      <Stack.Screen name="HomeTabs" component={TabNavigator} />
      <Stack.Screen
        name={SCREEN_NAME.ADD_PROJECT}
        component={AddProjectScreen}
      />
      <Stack.Screen
        name={SCREEN_NAME.INSTALLATION}
        component={InstallationScreen}
      />
      <Stack.Screen
        name={SCREEN_NAME.BROWSE_SCREEN}
        component={BrowseScreen}
        options={{presentation: 'modal'}}
      />
      <Stack.Screen
        name={SCREEN_NAME.ADD_PANEL}
        component={AddPanelScreen}
        options={{presentation: 'modal'}}
      />
    </Stack.Navigator>
  );
};

export const AppContainer: React.FC = () => {
  return (
    <NavigationContainer>
      <MainNavigator />
    </NavigationContainer>
  );
};
