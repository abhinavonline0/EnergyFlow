export const calculatePeakHours = (allCheckins) => {
  if (allCheckins.length === 0) return null;
  
  // Aggregate energy by hour
  const hourlyData = {};
  allCheckins.forEach(c => {
    const slot = c.timeSlot; // e.g. '7AM'
    if (!hourlyData[slot]) hourlyData[slot] = { total: 0, count: 0 };
    hourlyData[slot].total += c.energy;
    hourlyData[slot].count += 1;
  });

  let peakSlot = '7AM';
  let maxAvg = 0;

  Object.keys(hourlyData).forEach(slot => {
    const avg = hourlyData[slot].total / hourlyData[slot].count;
    if (avg > maxAvg) {
      maxAvg = avg;
      peakSlot = slot;
    }
  });

  return { slot: peakSlot, avgEnergy: maxAvg.toFixed(1) };
};

export const calculateLowestDay = (allCheckins) => {
  if (allCheckins.length === 0) return null;

  const dayData = {};
  allCheckins.forEach(c => {
    const date = new Date(c.date);
    const day = date.toLocaleDateString('en-US', { weekday: 'long' });
    if (!dayData[day]) dayData[day] = { total: 0, count: 0 };
    dayData[day].total += c.energy;
    dayData[day].count += 1;
  });

  let lowestDay = '';
  let minAvg = 11;

  Object.keys(dayData).forEach(day => {
    const avg = dayData[day].total / dayData[day].count;
    if (avg < minAvg) {
      minAvg = avg;
      lowestDay = day;
    }
  });

  return { day: lowestDay, avgEnergy: minAvg.toFixed(1) };
};

export const hasEnoughData = (allCheckins) => {
  const uniqueDates = new Set(allCheckins.map(c => c.date));
  return uniqueDates.size >= 7;
};

export const daysUntilNextInsight = (allCheckins) => {
  const uniqueDates = new Set(allCheckins.map(c => c.date));
  const remaining = 7 - uniqueDates.size;
  return remaining > 0 ? remaining : 0;
};
