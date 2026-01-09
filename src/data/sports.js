export const SPORTS = [
  { id: 'all', name: 'All', icon: 'Trophy' },
  { id: 'cricket', name: 'Cricket', icon: 'Zap' },
  { id: 'volleyball', name: 'Volleyball', icon: 'Activity' },
  { id: 'kabaddi', name: 'Kabaddi', icon: 'Target' },
  { id: 'football', name: 'Football', icon: 'Shield' },
  { id: 'badminton', name: 'Badminton', icon: 'Wind' },
  { id: 'tennis', name: 'Tennis', icon: 'Airplay' },
];

export const SKILL_LEVELS = [
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'pro', label: 'Pro' },
];

export const GENDERS = [
  { id: 'male', label: 'Male' },
  { id: 'female', label: 'Female' },
  { id: 'other', label: 'Other' },
];

export const sportNameToId = (name) => {
  return name.toLowerCase();
};

export const sportIdToName = (id) => {
  const sport = SPORTS.find((s) => s.id === id.toLowerCase());
  return sport ? sport.name : id;
};
