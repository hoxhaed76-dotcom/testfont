import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Map: undefined;
  Chat: { contactId: string };
  Pulse: undefined;
  EmoZone: undefined;
  Contacts: undefined;
  ContactDetail: { contactId: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  Settings: NavigatorScreenParams<SettingsStackParamList>;
};

export type SettingsStackParamList = {
  SettingsHome: undefined;
  Account: undefined;
  Notifications: undefined;
  Appearance: undefined;
  Language: undefined;
  Privacy: undefined;
};

export type RootStackParamList = {
  AuthStack: NavigatorScreenParams<AuthStackParamList>;
  MainTabs: NavigatorScreenParams<MainTabParamList>;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  MapTab: undefined;
  ChatTab: undefined;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

// Llojet e të dhënave
export type Contact = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  lastSeen?: Date;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
};

export type Emotion = 'happy' | 'panic' | 'fear' | 'neutral';
