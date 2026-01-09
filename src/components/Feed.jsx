import { useContext, useMemo, useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { AppContext } from '../context/AppContext.jsx';
import FilterBar from './FilterBar.jsx';
import FeedToggle from './FeedToggle.jsx';
import FeedCard from './FeedCard.jsx';
import EmptyState from './EmptyState.jsx';
import { motion } from 'framer-motion';
import { calculateDistance } from '../utils/distance.js';

// Haversine distance function (in kilometers)
const getDistance = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return Infinity;
  return calculateDistance(lat1, lon1, lat2, lon2);
};

// Custom icons - Blue pulse for user location, Emerald for games
const createCustomIcon = (color) => {
  const svg = `<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="12" fill="${color}" stroke="white" stroke-width="2"/>
    <circle cx="16" cy="16" r="6" fill="white"/>
  </svg>`;
  return new Icon({
    iconUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const bluePulseIcon = createCustomIcon('#3b82f6');
const emeraldIcon = createCustomIcon('#10b981');

export default function Feed() {
  const { getFilteredPosts, isLoading: contextLoading } = useContext(AppContext);
  const [userCoords, setUserCoords] = useState(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const cardRefs = useRef({});

  // Default to Vadodara if no coords available
  const defaultCoords = { lat: 22.3072, lng: 73.1812 };

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setLocationLoading(false);
        },
        (error) => {
          if (import.meta.env.DEV) {
            console.warn('Geolocation error:', error);
          }
          // Fallback to default location
          setUserCoords(defaultCoords);
          setLocationLoading(false);
        },
        {
          timeout: 10000,
          enableHighAccuracy: true,
        }
      );
    } else {
      // Fallback if geolocation not supported
      setUserCoords(defaultCoords);
      setLocationLoading(false);
    }
  }, []);

  // Filter and sort posts by distance (within 20km for teams, all solo posts)
  const filteredPosts = useMemo(() => {
    const coords = userCoords || defaultCoords;
    const allPosts = getFilteredPosts();
    
    // Calculate distance for each post
    const postsWithDistance = allPosts
      .map((post) => {
        const distance = getDistance(
          coords.lat,
          coords.lng,
          post.lat,
          post.lng
        );
        return { ...post, distance };
      })
      .filter((post) => {
        // Filter captain/team posts by distance (within 20km)
        // Show all solo/player posts regardless of distance
        if (post.role === 'captain') {
          return post.distance <= 20;
        }
        return true; // Show all solo posts
      })
      .sort((a, b) => {
        // Sort captain posts by distance, solo posts by creation time
        if (a.role === 'captain' && b.role === 'captain') {
          return a.distance - b.distance;
        }
        if (a.role === 'captain') return -1;
        if (b.role === 'captain') return 1;
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      });

    return postsWithDistance;
  }, [getFilteredPosts, userCoords]);

  // Handle marker click - scroll to corresponding card
  const handleMarkerClick = (postId) => {
    const cardElement = cardRefs.current[postId];
    if (cardElement) {
      cardElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Show loading state while detecting location
  if (locationLoading || contextLoading) {
    return (
      <div className="h-screen overflow-hidden flex flex-col">
        <div className="flex items-center justify-center flex-1">
          <div className="text-center">
            <div
              className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4 animate-spin"
            />
            <p className="text-slate-300 font-medium">Detecting your location...</p>
          </div>
        </div>
      </div>
    );
  }

  const mapCenter = userCoords || defaultCoords;
  const mapPosts = filteredPosts.filter((post) => post.role === 'captain');

  return (
    <div className="h-screen overflow-hidden flex flex-col">
      {/* Fixed Map Section - 40vh */}
      <div className="h-[40vh] flex-shrink-0 relative">
        <MapContainer
          center={[mapCenter.lat, mapCenter.lng]}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          {/* User location marker (Blue Pulse) */}
          <Marker position={[mapCenter.lat, mapCenter.lng]} icon={bluePulseIcon}>
            <Popup>Your Location</Popup>
          </Marker>

          {/* Game markers (Emerald) - Only for captain posts */}
          {mapPosts.map((post) => (
            <Marker
              key={post.id}
              position={[post.lat, post.lng]}
              icon={emeraldIcon}
              eventHandlers={{
                click: () => handleMarkerClick(post.id),
              }}
            >
              <Popup>
                <div className="text-sm">
                  <p className="font-bold text-slate-900">{post.sport}</p>
                  <p className="text-slate-700">{post.distance.toFixed(1)} km away</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Scrollable Game List Section - 60vh */}
      <div className="h-[60vh] overflow-y-auto pb-32 flex-shrink-0">
        <div className="px-4 pt-4">
          <FeedToggle />
          <FilterBar />

          {filteredPosts.length === 0 ? (
            <EmptyState showPostButton={true} />
          ) : (
            <motion.div variants={container} initial="hidden" animate="show">
              {filteredPosts.map((post) => (
                <div
                  key={post.id}
                  ref={(el) => {
                    cardRefs.current[post.id] = el;
                  }}
                >
                  <FeedCard 
                    post={post} 
                    distance={post.role === 'captain' ? post.distance : undefined}
                    userCoords={userCoords || defaultCoords}
                  />
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
