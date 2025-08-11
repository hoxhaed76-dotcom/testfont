import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Ionicons from '@expo/vector-icons/Ionicons';

import HomeScreen from '../screens/Home/HomeScreen';
import MapScreen from '../screens/Map/MapScreen';
import ChatScreen from '../screens/Chat/ChatScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import SettingsScreen from '../screens/Settings/SettingsScreen';
import ContactsScreen from '../screens/Contacts/ContactsScreen';
import CreateNotificationModal from '../screens/Notifications/CreateNotificationModal';

export type TabsParamList = {
  HomeTab: undefined;
  MapTab: { mode?: 'emo' | 'pulse' } | undefined;
  ChatTab: undefined;
  ProfileTab: undefined;
  SettingsTab: undefined;
};

export type RootStackParamList = {
  Tabs: undefined;
  Contacts: undefined;
  CreateNotificationModal: { preset?: 'emo' | 'pulse' } | undefined;
};

const Tab = createBottomTabNavigator<TabsParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function AppTabs() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#9AA0AF',
        tabBarIcon: ({ color, size, focused }) => {
          const map: Record<string, [any, any]> = {
            HomeTab: ['home-outline','home'],
            MapTab: ['map-outline','map'],
            ChatTab: ['chatbubble-ellipses-outline','chatbubble-ellipses'],
            ProfileTab: ['person-outline','person'],
            SettingsTab: ['settings-outline','settings'],
          };
          const [o,f] = map[route.name] ?? ['ellipse-outline','ellipse'];
          return <Ionicons name={focused ? f : o} size={22} color={color} />;
        },
        tabBarStyle: {
          position: 'absolute',
          height: 64,
          backgroundColor: 'rgba(15,16,28,0.92)',
          borderTopWidth: 0,
          marginHorizontal: 16,
          marginBottom: 12,
          borderRadius: 20,
          shadowColor: '#000',
          shadowOpacity: 0.25,
          shadowRadius: 20,
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} />
      <Tab.Screen name="MapTab" component={MapScreen} />
      <Tab.Screen name="ChatTab" component={ChatScreen} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} />
      <Tab.Screen name="SettingsTab" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function MainNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={AppTabs} />
      <Stack.Screen name="Contacts" component={ContactsScreen} />
      <Stack.Group screenOptions={{ presentation: 'transparentModal', animation: 'fade' }}>
        <Stack.Screen name="CreateNotificationModal" component={CreateNotificationModal} />
      </Stack.Group>
    </Stack.Navigator>
  );
}
