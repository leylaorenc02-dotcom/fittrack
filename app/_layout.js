import { Stack } from 'expo-router';
import { Text, View } from 'react-native';
import { firebaseHazir } from '../config/firebase';
import { COLORS } from '../constants/theme';
import { Baslik, Yazi } from '../components/UI';
import { useFonts } from 'expo-font';

import {
  MarckScript_400Regular,
} from '@expo-google-fonts/marck-script';

import {
  Andika_400Regular,
  Andika_700Bold,
} from '@expo-google-fonts/andika';

import { AuthProvider } from '../context/AuthContext';
import { Yukleniyor } from '../components/UI';

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    MarckScript_400Regular,
    Andika_400Regular,
    Andika_700Bold,
  });

  if (error) {
    return <Text>Fontlar yüklenemedi.</Text>;
  }

  if (!fontsLoaded) {
    return <Yukleniyor />;
  }

  if (!firebaseHazir) {
    return (
      <View style={{ flex: 1, padding: 30, justifyContent: 'center', gap: 14, backgroundColor: COLORS.background }}>
        <Baslik>FitTrack</Baslik>
        <Yazi bold>Firebase bağlantısı gerekiyor</Yazi>
        <Yazi>Proje klasöründeki README dosyasını izleyerek Firebase Web yapılandırma değerlerini .env dosyasına ekleyin ve Expo'yu yeniden başlatın.</Yazi>
      </View>
    );
  }

  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
      </Stack>
    </AuthProvider>
  );
}
