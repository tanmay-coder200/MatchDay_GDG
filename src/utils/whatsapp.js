export const generateWhatsAppLink = (phone, name, sport, message = '') => {
  let defaultMessage = `Hi ${name}, I saw your post on MatchDay for ${sport}`;

  if (message) {
    defaultMessage = message;
  }

  const encodedMessage = encodeURIComponent(defaultMessage);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
};

export const generateWhatsAppMessage = (name, sport, role) => {
  if (role === 'solo') {
    return `Hi ${name}, I saw your post on MatchDay for ${sport} looking for players. Can I join?`;
  } else {
    return `Hi ${name}, I saw your post on MatchDay for ${sport}. I'm interested in joining!`;
  }
};

export const openWhatsApp = (phone, message) => {
  const link = generateWhatsAppLink(phone || '919999999999', 'Friend', 'Sports', message);
  window.open(link, '_blank');
};
