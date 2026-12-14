import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useActivities } from '../../hooks/useFitTrack';
import { rekorlariHesapla } from '../../utils/records';
import { sureFormatla, sayiFormatla } from '../../utils/calculations';
import { COLORS } from '../../constants/theme';
import { Sayfa, Baslik, Yazi, Kart, Yukleniyor } from '../../components/UI';

function RekorKart({ icon, label, value, detail, color }) {
  return (
    <Kart style={[styles.card, { backgroundColor: color }]}>
      <View style={styles.icon}>
        <Ionicons name={icon} size={29} color={COLORS.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Yazi>{label}</Yazi>
        <Yazi bold style={{ fontSize: 26 }}>{value}</Yazi>
        {detail && <Yazi style={{ color: COLORS.muted }}>{detail}</Yazi>}
      </View>
    </Kart>
  );
}

export default function Rekorlar() {
  const { data: activities, loading, error } = useActivities();
  if (loading) return <Yukleniyor />;
  const { longest, farthest, bestDay, longestStreak } =
    rekorlariHesapla(activities);
  return (
    <Sayfa>
      <Baslik>Kişisel rekorlarım</Baslik>
      <Yazi>Tüm kayıtların üzerinden hesaplanan en iyi sonuçların.</Yazi>
      {error && <Yazi style={{ color: COLORS.danger }}>Rekorlar yüklenemedi.</Yazi>}
      {!error && activities.length === 0 && (
        <Kart><Yazi>Henüz aktivite kaydınız bulunmuyor.</Yazi></Kart>
      )}
      {!error && activities.length > 0 && <>
        <RekorKart icon="timer-outline" label="En uzun aktivite" color={COLORS.blue}
          value={sureFormatla(longest?.duration || 0)}
          detail={longest ? longest.type + ' · ' + longest.date : ''} />
        <RekorKart icon="navigate-outline" label="En uzun mesafe" color={COLORS.rose}
          value={Number(farthest?.distance || 0).toFixed(2) + ' km'}
          detail={farthest ? farthest.type + ' · ' + farthest.date : ''} />
        <RekorKart icon="footsteps-outline" label="Bir günde en çok adım" color={COLORS.peach}
          value={sayiFormatla(bestDay?.steps || 0) + ' adım'} detail={bestDay?.date} />
        <RekorKart icon="flame-outline" label="En uzun aktivite serisi" color={COLORS.lavender}
          value={longestStreak + ' gün'} detail="Arka arkaya aktivite kaydedilen günler" />
      </>}
    </Sayfa>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16 },
  icon: { width: 56, height: 56, borderRadius: 18, backgroundColor: COLORS.surface,
    alignItems: 'center', justifyContent: 'center' },
});
