export const getTimeRemaining = (gameTime) => {
  const gameDate = new Date(gameTime);
  const expiryTime = new Date(gameDate.getTime() + 60 * 60 * 1000);
  const now = new Date();
  const diff = expiryTime - now;

  if (diff <= 0) {
    return { expired: true, formatted: 'Expired' };
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  if (hours > 0) {
    return {
      expired: false,
      formatted: `${hours}h ${minutes}m`,
      total: diff,
    };
  } else if (minutes > 0) {
    return {
      expired: false,
      formatted: `${minutes}m ${seconds}s`,
      total: diff,
    };
  } else {
    return {
      expired: false,
      formatted: `${seconds}s`,
      total: diff,
    };
  }
};

export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatTime = (date) => {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const isPostExpired = (gameTime) => {
  const gameDate = new Date(gameTime);
  const expiryTime = new Date(gameDate.getTime() + 60 * 60 * 1000);
  return expiryTime <= new Date();
};

export const getRelativeTime = (timestamp) => {
  if (!timestamp) return 'Just now';
  
  const now = new Date();
  const past = new Date(timestamp);
  const diffInSeconds = Math.floor((now - past) / 1000);

  if (diffInSeconds < 60) {
    return 'Just now';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes}${diffInMinutes === 1 ? ' minute' : ' minutes'} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours}${diffInHours === 1 ? ' hour' : ' hours'} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays}${diffInDays === 1 ? ' day' : ' days'} ago`;
  }

  const diffInWeeks = Math.floor(diffInDays / 7);
  return `${diffInWeeks}${diffInWeeks === 1 ? ' week' : ' weeks'} ago`;
};
