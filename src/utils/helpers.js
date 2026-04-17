export const formatDate = (date) => {
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

export const getDayName = (date) => {
  return date.toLocaleDateString('en-US', { weekday: 'long' });
};

export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};

export const generateCalendarDays = (month, year) => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  
  // Fill empty slots for previous month
  for (let i = 0; i < firstDay; i++) {
    days.push({ day: null });
  }
  
  // Fill actual days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, date: `${year}-${(month + 1).toString().padStart(2, '0')}-${i.toString().padStart(2, '0')}` });
  }
  
  return days;
};
