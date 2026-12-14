// Firestore'dan gelen aktiviteler üzerinden, ek bir veri yazmadan rekorları hesaplar.
export function rekorlariHesapla(activities = []) {
  const daily = new Map();
  let longest = null;
  let farthest = null;
  for (const item of activities) {
    if (!longest || (item.duration || 0) > (longest.duration || 0)) longest = item;
    if (!farthest || (item.distance || 0) > (farthest.distance || 0)) farthest = item;
    if (item.date && /^\d{4}-\d{2}-\d{2}$/.test(item.date)) {
      daily.set(item.date, (daily.get(item.date) || 0) + (item.steps || 0));
    }
  }
  let bestDay = null;
  let longestStreak = 0, streak = 0, previous = null;
  for (const date of [...daily.keys()].sort()) {
    const steps = daily.get(date);
    if (!bestDay || steps > bestDay.steps) bestDay = { date, steps };
    const day = Date.parse(date + 'T00:00:00Z') / 86400000;
    streak = previous !== null && day === previous + 1 ? streak + 1 : 1;
    longestStreak = Math.max(longestStreak, streak);
    previous = day;
  }
  return { longest, farthest, bestDay, longestStreak };
}
