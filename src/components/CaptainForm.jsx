import { useState, useContext, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { AppContext } from '../context/AppContext.jsx';
import { UserContext } from '../context/UserContext.jsx';
import { SPORTS, SKILL_LEVELS } from '../data/sports.js';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import {
  sanitizeName,
  sanitizeText,
  sanitizeSport,
  validateCoordinates,
  validateSlots,
  validateCostShare,
  validateGroundName,
  validateDescription,
  validateDateTime,
} from '../utils/security.js';

// Custom marker icon for venue selection
const createVenueIcon = () => {
  const svg = `<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="12" fill="#10b981" stroke="white" stroke-width="2"/>
    <circle cx="16" cy="16" r="6" fill="white"/>
  </svg>`;
  return new Icon({
    iconUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const venueIcon = createVenueIcon();

// Component to handle map clicks
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      onMapClick(e.latlng);
    },
  });
  return null;
}

// Component to update map center
function MapCenterUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center && center[0] && center[1]) {
      map.setView(center, 15);
    }
  }, [center, map]);
  return null;
}

export default function CaptainForm({ onBack }) {
  const { addPost, setShowPostModal, userLocation } = useContext(AppContext);
  const { user } = useContext(UserContext);
  const [formData, setFormData] = useState({
    sport: '',
    groundName: '',
    slotsAvailable: '',
    costShare: '',
    startTime: '',
    skillLevel: 'Intermediate',
    description: '',
  });
  const [matchLocation, setMatchLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState(null);
  const [errors, setErrors] = useState({});

  // Initialize with user's current location if available
  useEffect(() => {
    if (userLocation && !matchLocation) {
      setMatchLocation({
        lat: userLocation.lat,
        lng: userLocation.lng,
      });
    }
  }, [userLocation]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let sanitizedValue = value;
    
    // Sanitize based on field type
    if (name === 'groundName') {
      sanitizedValue = sanitizeName(value, 100);
    } else if (name === 'description') {
      sanitizedValue = sanitizeText(value, 500);
    } else if (name === 'sport') {
      sanitizedValue = sanitizeSport(value);
    } else if (name === 'slotsAvailable' || name === 'costShare') {
      // Only allow numeric input
      sanitizedValue = value.replace(/[^0-9]/g, '');
    }
    
    setFormData((prev) => ({ ...prev, [name]: sanitizedValue }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleMapClick = (latlng) => {
    // Validate coordinates before setting
    if (validateCoordinates(latlng.lat, latlng.lng)) {
      setMatchLocation({
        lat: latlng.lat,
        lng: latlng.lng,
      });
      if (errors.location) {
        setErrors((prev) => ({ ...prev, location: '' }));
      }
    }
  };

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setMatchLocation(coords);
          setMapCenter([coords.lat, coords.lng]);
          if (errors.location) {
            setErrors((prev) => ({ ...prev, location: '' }));
          }
        },
        (error) => {
          if (import.meta.env.DEV) {
            console.warn('Geolocation error:', error);
          }
          // Fallback to userLocation from context
          if (userLocation) {
            const coords = {
              lat: userLocation.lat,
              lng: userLocation.lng,
            };
            setMatchLocation(coords);
            setMapCenter([coords.lat, coords.lng]);
          }
        }
      );
    } else if (userLocation) {
      const coords = {
        lat: userLocation.lat,
        lng: userLocation.lng,
      };
      setMatchLocation(coords);
      setMapCenter([coords.lat, coords.lng]);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Validate sport
    const sanitizedSport = sanitizeSport(formData.sport);
    if (!sanitizedSport) {
      newErrors.sport = 'Sport is required';
    }
    
    // Validate ground name
    if (!validateGroundName(formData.groundName)) {
      newErrors.groundName = 'Ground name must be 2-100 characters';
    }
    
    // Validate slots
    if (!validateSlots(formData.slotsAvailable)) {
      newErrors.slotsAvailable = 'Slots must be between 1 and 50';
    }
    
    // Validate cost share (optional but must be valid if provided)
    if (formData.costShare && !validateCostShare(formData.costShare)) {
      newErrors.costShare = 'Cost share must be between 0 and ₹10,000';
    }
    
    // Validate description (optional but must be valid if provided)
    if (formData.description && !validateDescription(formData.description)) {
      newErrors.description = 'Description must be 500 characters or less';
    }
    
    // Validate start time
    if (!validateDateTime(formData.startTime)) {
      newErrors.startTime = 'Start time must be a valid future date and time';
    }
    
    // Validate location coordinates
    if (!matchLocation) {
      newErrors.location = 'Please select a venue location on the map';
    } else if (!validateCoordinates(matchLocation.lat, matchLocation.lng)) {
      newErrors.location = 'Invalid location coordinates';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      const gameTime = new Date(formData.startTime).toISOString();
      
      // Sanitize all user inputs before creating post
      const newPost = {
        role: 'captain',
        name: sanitizeName(user.fullName || '', 100),
        sport: sanitizeSport(formData.sport),
        skillLevel: sanitizeSport(formData.skillLevel), // Skill level is also a string
        groundName: sanitizeName(formData.groundName, 100),
        slotsAvailable: parseInt(formData.slotsAvailable, 10),
        costShare: parseInt(formData.costShare || '0', 10),
        description: sanitizeText(formData.description || '', 500),
        lat: matchLocation.lat,
        lng: matchLocation.lng,
        gameTime,
      };
      
      // Final validation of coordinates
      if (!validateCoordinates(newPost.lat, newPost.lng)) {
        setErrors({ location: 'Invalid location coordinates' });
        return;
      }
      
      addPost(newPost);
      setShowPostModal(false);
    } else {
      setErrors(newErrors);
    }
  };

  const defaultCenter = userLocation || { lat: 22.3072, lng: 73.1812 };
  const initialCenter = matchLocation || defaultCenter;
  const currentMapCenter = mapCenter || [initialCenter.lat, initialCenter.lng];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Sport *
        </label>
        <select
          name="sport"
          value={formData.sport}
          onChange={handleChange}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
        >
          <option value="">Select sport</option>
          {SPORTS.filter((s) => s.id !== 'all').map((sport) => (
            <option key={sport.id} value={sport.name}>
              {sport.name}
            </option>
          ))}
        </select>
        {errors.sport && <p className="text-red-500 text-xs mt-1">{errors.sport}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Ground Name *
        </label>
        <input
          type="text"
          name="groundName"
          value={formData.groundName}
          onChange={handleChange}
          placeholder="E.g., Sports Complex Vadodara"
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
        />
        {errors.groundName && (
          <p className="text-red-500 text-xs mt-1">{errors.groundName}</p>
        )}
      </div>

      {/* Location Picker Map */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-slate-300">
            Venue Location *
          </label>
          <motion.button
            type="button"
            onClick={handleUseCurrentLocation}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1 px-3 py-1 text-xs bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold rounded-lg transition-colors"
          >
            <MapPin size={12} />
            Use Current Location
          </motion.button>
        </div>
        <div className="rounded-lg overflow-hidden border border-slate-600">
          <MapContainer
            center={[initialCenter.lat, initialCenter.lng]}
            zoom={13}
            style={{ height: '200px', width: '100%' }}
            className="z-0"
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <MapCenterUpdater center={currentMapCenter} />
            <MapClickHandler onMapClick={handleMapClick} />
            {matchLocation && (
              <Marker position={[matchLocation.lat, matchLocation.lng]} icon={venueIcon} />
            )}
          </MapContainer>
        </div>
        {errors.location && (
          <p className="text-red-500 text-xs mt-1">{errors.location}</p>
        )}
        {matchLocation && (
          <p className="text-xs text-slate-400 mt-1">
            Location: {matchLocation.lat.toFixed(6)}, {matchLocation.lng.toFixed(6)}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Slots Available *
          </label>
          <input
            type="number"
            name="slotsAvailable"
            value={formData.slotsAvailable}
            onChange={handleChange}
            min="1"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
          />
          {errors.slotsAvailable && (
            <p className="text-red-500 text-xs mt-1">{errors.slotsAvailable}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Cost Share (₹)
          </label>
          <input
            type="number"
            name="costShare"
            value={formData.costShare}
            onChange={handleChange}
            min="0"
            placeholder="Optional"
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Start Time *
        </label>
        <input
          type="datetime-local"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
        />
        {errors.startTime && (
          <p className="text-red-500 text-xs mt-1">{errors.startTime}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Add details about your game..."
          rows="3"
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <motion.button
          type="button"
          onClick={onBack}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 rounded-lg"
        >
          Back
        </motion.button>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-2 rounded-lg"
        >
          Post
        </motion.button>
      </div>
    </form>
  );
}
