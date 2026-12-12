import { Ionicons } from '@expo/vector-icons';
import { BottomTabNavigationOptions, createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AppState, Modal, Platform, Pressable, Text, View, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActiveCall } from './components/ActiveCall';
import { Button } from './components/ui';
import { api, onSignedOut, restoreSession } from './lib/api';
import { registerVoice } from './lib/calling';
import { ANDROID_PUSH } from './lib/config';
import { CallsScreen } from './screens/Calls';
import { ContactsScreen } from './screens/Contacts';
import { KeypadScreen } from './screens/Keypad';
import { LoginScreen } from './screens/Login';
import { MessagesScreen } from './screens/Messages';
import { SettingsScreen, appLockEnabled } from './screens/Settings';
import { VoicemailScreen } from './screens/Voicemail';
import { brand, useTheme } from './theme';

SplashScreen.preventAutoHideAsync().catch(() => undefined);
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: true }),
});

const Tab = createBottomTabNavigator();
const ICONS: Record<string, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
  Recents: ['time', 'time-outline'], Contacts: ['people', 'people-outline'], Keypad: ['keypad', 'keypad-outline'],
  Messages: ['chatbubbles', 'chatbubbles-outline'], Voicemail: ['recording', 'recording-outline'],
};

async function registerPush() {
  if (Platform.OS === 'web' || (Platform.OS === 'android' && !ANDROID_PUSH)) return;
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') return;
  const push = await Notifications.getDevicePushTokenAsync();
  await api('/v1/devices', { body: { kind: Platform.OS === 'ios' ? 'ios' : 'android', name: `${Platform.OS === 'ios' ? 'iPhone' : 'Android'} app`, pushToken: String(push.data) } });
}

export default function App() {
  const scheme = useColorScheme();
  const t = useTheme();
  const [state, setState] = useState<'loading' | 'locked' | 'out' | 'in'>('loading');
  const [settings, setSettings] = useState(false);
  const [voiceReady, setVoiceReady] = useState<boolean | null>(null);

  const unlock = async () => {
    const r = await LocalAuthentication.authenticateAsync({ promptMessage: 'Unlock CloudConnect' });
    if (r.success) setState('in');
  };

  useEffect(() => {
    (async () => {
      const ok = await restoreSession();
      setState(!ok ? 'out' : (await appLockEnabled()) ? 'locked' : 'in');
      SplashScreen.hideAsync().catch(() => undefined);
    })();
    return onSignedOut(() => { setSettings(false); setState('out'); });
  }, []);
  useEffect(() => { if (state === 'locked') unlock(); }, [state]);
  useEffect(() => {
    // Re-lock when the app returns from the background, if the user turned app lock on.
    const sub = AppState.addEventListener('change', async (s) => { if (s === 'background' && state === 'in' && (await appLockEnabled())) setState('locked'); });
    return () => sub.remove();
  }, [state]);
  useEffect(() => {
    if (state !== 'in') return;
    registerVoice().then(setVoiceReady).catch(() => setVoiceReady(false));
    registerPush().catch(() => undefined);
  }, [state]);

  let body;
  if (state === 'loading') body = <View style={{ flex: 1, backgroundColor: t.bg }} />;
  else if (state === 'out') body = <LoginScreen onLogin={() => setState('in')} />;
  else if (state === 'locked') body = (
    <View style={{ flex: 1, backgroundColor: t.bg, justifyContent: 'center', padding: 32, gap: 16 }}>
      <Text style={{ color: t.text, fontSize: 22, fontWeight: '600', textAlign: 'center' }}>CloudConnect is locked</Text>
      <Button title="Unlock" icon="lock-open-outline" onPress={unlock} />
    </View>
  );
  else body = (
    <NavigationContainer
      theme={scheme === 'dark' ? DarkTheme : DefaultTheme}
      linking={{ prefixes: ['cloudconnect://'], config: { screens: { Keypad: 'call/:number?', Voicemail: 'voicemail', Messages: 'messages' } } }}
    >
      <Tab.Navigator
        initialRouteName="Recents"
        screenOptions={({ route }): BottomTabNavigationOptions => ({
          tabBarActiveTintColor: t.brand,
          tabBarIcon: ({ focused, color, size }) => <Ionicons name={ICONS[route.name][focused ? 0 : 1]} size={size} color={color} />,
          headerRight: () => (
            <Pressable accessibilityLabel="Settings" onPress={() => setSettings(true)} style={{ paddingHorizontal: 16 }}>
              <Ionicons name="settings-outline" size={22} color={t.brand} />
            </Pressable>
          ),
        })}
      >
        <Tab.Screen name="Recents" component={CallsScreen} />
        <Tab.Screen name="Contacts" component={ContactsScreen} />
        <Tab.Screen name="Keypad" component={KeypadScreen} />
        <Tab.Screen name="Messages" component={MessagesScreen} options={{ tabBarLabel: 'Messages' }} />
        <Tab.Screen name="Voicemail" component={VoicemailScreen} />
      </Tab.Navigator>
      <Modal visible={settings} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setSettings(false)}>
        <View style={{ flex: 1, backgroundColor: t.card }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, paddingTop: Platform.OS === 'android' ? 40 : 16 }}>
            <Text style={{ color: t.text, fontSize: 20, fontWeight: '700' }}>Settings</Text>
            <Text onPress={() => setSettings(false)} style={{ color: brand, fontSize: 17, fontWeight: '600' }}>Done</Text>
          </View>
          <SettingsScreen voiceReady={voiceReady} />
        </View>
      </Modal>
      <ActiveCall />
    </NavigationContainer>
  );

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      {body}
    </SafeAreaProvider>
  );
}
