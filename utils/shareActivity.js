// Konum koordinatları ve hesap bilgileri paylaşım metnine dahil edilmez.
export function aktivitePaylasimMetni(item) {
  const sec = Math.max(0, Math.floor(item.duration || 0));
  const minutes = Math.floor(sec / 60);
  const seconds = sec % 60;
  return [
    'FitTrack | Aktivite özeti',
    'Tür: ' + item.type,
    'Tarih: ' + item.date,
    'Süre: ' + minutes + ' dk ' + seconds + ' sn',
    'Adım: ' + (item.steps || 0),
    'Mesafe: ' + Number(item.distance || 0).toFixed(2) + ' km',
    'Ortalama hız: ' + Number(item.speed || 0).toFixed(2) + ' km/sa',
  ].join('\n');
}
