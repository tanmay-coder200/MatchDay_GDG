const DEFAULT_LOCATION = {
  lat: 22.3072,
  lng: 73.1812,
  city: 'Vadodara',
  district: 'Vadodara',
  state: 'Gujarat',
};

export const getGeolocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        resolve({
          lat: latitude,
          lng: longitude,
          city: 'Vadodara',
          district: 'Vadodara',
        });
      },
      (error) => {
        if (import.meta.env?.DEV) {
          console.warn('Geolocation error:', error.message);
        }
        resolve(DEFAULT_LOCATION);
      },
      {
        timeout: 5000,
        enableHighAccuracy: false,
      }
    );
  });
};

export const getDefaultLocation = () => {
  return DEFAULT_LOCATION;
};

export const getCityFromCoordinates = (lat, lng) => {
  return 'Vadodara, Gujarat';
};
