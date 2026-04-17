export const TIME_SLOTS = [
  { id: '7AM',  label: '7AM',  hour: 7  },
  { id: '10AM', label: '10AM', hour: 10 },
  { id: '1PM',  label: '1PM',  hour: 13 },
  { id: '4PM',  label: '4PM',  hour: 16 },
  { id: '7PM',  label: '7PM',  hour: 19 },
  { id: '10PM', label: '10PM', hour: 22 },
];

export const getCurrentSlot = () => {
  const hour = new Date().getHours();
  // Find the closest slot that hasn't passed its window too much
  // For simplicity, we assign to the slot that matches the hour range
  if (hour < 9) return TIME_SLOTS[0]; // 7AM
  if (hour < 12) return TIME_SLOTS[1]; // 10AM
  if (hour < 15) return TIME_SLOTS[2]; // 1PM
  if (hour < 18) return TIME_SLOTS[3]; // 4PM
  if (hour < 21) return TIME_SLOTS[4]; // 7PM
  return TIME_SLOTS[5]; // 10PM
};

export const isSlotCompleted = (slotId, todaysCheckins) => {
  return todaysCheckins.some(c => c.timeSlot === slotId);
};

export const getSlotState = (slotId, todaysCheckins) => {
  if (isSlotCompleted(slotId, todaysCheckins)) return 'completed';
  const currentSlot = getCurrentSlot();
  if (slotId === currentSlot.id) return 'active';
  
  const slotIndex = TIME_SLOTS.findIndex(s => s.id === slotId);
  const currentIndex = TIME_SLOTS.findIndex(s => s.id === currentSlot.id);
  
  return slotIndex < currentIndex ? 'missed' : 'upcoming';
};
