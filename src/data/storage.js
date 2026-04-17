// Simulated AsyncStorage using localStorage for the web environment
const storage = {
  getItem: async (key) => localStorage.getItem(key),
  setItem: async (key, value) => localStorage.setItem(key, value),
  removeItem: async (key) => localStorage.removeItem(key),
};

export const saveCheckin = async (checkin) => {
  const allRaw = await storage.getItem('energyflow_checkins');
  const all = allRaw ? JSON.parse(allRaw) : [];
  all.push(checkin);
  await storage.setItem('energyflow_checkins', JSON.stringify(all));
  
  // Update streak if needed (simplified for this plan)
  const streak = await getStreak();
  // Logic to calculate streak could be here
  await updateStreak(streak);
};

export const getCheckinsByDate = async (date) => {
  const allRaw = await storage.getItem('energyflow_checkins');
  if (!allRaw) return [];
  const all = JSON.parse(allRaw);
  return all.filter(c => c.date === date);
};

export const getAllCheckins = async () => {
  const allRaw = await storage.getItem('energyflow_checkins');
  return allRaw ? JSON.parse(allRaw) : [];
};

export const getStreak = async () => {
  const s = await storage.getItem('energyflow_streak');
  return s ? parseInt(s) : 0;
};

export const updateStreak = async (count) => {
  await storage.setItem('energyflow_streak', count.toString());
};

export const getTreeProgress = async () => {
  const p = await storage.getItem('energyflow_tree_progress');
  return p ? parseInt(p) : 0;
};

export const updateTreeProgress = async (percent) => {
  await storage.setItem('energyflow_tree_progress', percent.toString());
};

export const saveDraftCheckin = async (draft) => {
  await storage.setItem('energyflow_draft', JSON.stringify(draft));
};

export const getDraftCheckin = async () => {
  const d = await storage.getItem('energyflow_draft');
  return d ? JSON.parse(d) : null;
};

export const clearDraft = async () => {
  await storage.removeItem('energyflow_draft');
};

export const hasSeenTooltip = async (key) => {
  const seen = await storage.getItem(`tooltip_${key}`);
  return seen === 'true';
};

export const markTooltipSeen = async (key) => {
  await storage.setItem(`tooltip_${key}`, 'true');
};
