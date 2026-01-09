import { useMemo } from 'react';
import { calculateDistance } from '../utils/distance.js';

export const useDistance = (userLat, userLng, postLat, postLng) => {
  return useMemo(() => {
    if (!userLat || !userLng || !postLat || !postLng) {
      return 0;
    }
    return calculateDistance(userLat, userLng, postLat, postLng);
  }, [userLat, userLng, postLat, postLng]);
};
