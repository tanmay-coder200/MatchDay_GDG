import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext.jsx';
import { UserContext } from '../context/UserContext.jsx';
import { SPORTS, SKILL_LEVELS } from '../data/sports.js';
import { motion } from 'framer-motion';
import {
  sanitizeName,
  sanitizeText,
  sanitizeSport,
  validateDescription,
  validateDateTime,
} from '../utils/security.js';

export default function SoloPlayerForm({ onBack }) {
  const { addPost, setShowPostModal, userLocation } = useContext(AppContext);
  const { user } = useContext(UserContext);
  const [formData, setFormData] = useState({
    sport: '',
    skillLevel: '',
    preferredTime: '',
    description: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    let sanitizedValue = value;
    
    // Sanitize based on field type
    if (name === 'description') {
      sanitizedValue = sanitizeText(value, 500);
    } else if (name === 'sport' || name === 'skillLevel') {
      sanitizedValue = sanitizeSport(value);
    }
    
    setFormData((prev) => ({ ...prev, [name]: sanitizedValue }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    const sanitizedSport = sanitizeSport(formData.sport);
    if (!sanitizedSport) {
      newErrors.sport = 'Sport is required';
    }
    
    const sanitizedSkillLevel = sanitizeSport(formData.skillLevel);
    if (!sanitizedSkillLevel) {
      newErrors.skillLevel = 'Skill level is required';
    }
    
    if (!validateDateTime(formData.preferredTime)) {
      newErrors.preferredTime = 'Preferred time must be a valid future date and time';
    }
    
    if (formData.description && !validateDescription(formData.description)) {
      newErrors.description = 'Description must be 500 characters or less';
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      const gameTime = new Date(formData.preferredTime).toISOString();
      
      // Sanitize all user inputs before creating post
      const newPost = {
        role: 'solo',
        name: sanitizeName(user.fullName || '', 100),
        sport: sanitizeSport(formData.sport),
        skillLevel: sanitizeSport(formData.skillLevel),
        description: sanitizeText(formData.description || '', 500),
        lat: userLocation?.lat || 22.3072,
        lng: userLocation?.lng || 73.1812,
        gameTime,
      };
      
      addPost(newPost);
      setShowPostModal(false);
    } else {
      setErrors(newErrors);
    }
  };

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
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-sky-500"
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
          Skill Level *
        </label>
        <select
          name="skillLevel"
          value={formData.skillLevel}
          onChange={handleChange}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-sky-500"
        >
          <option value="">Select level</option>
          {SKILL_LEVELS.map((level) => (
            <option key={level.id} value={level.label}>
              {level.label}
            </option>
          ))}
        </select>
        {errors.skillLevel && (
          <p className="text-red-500 text-xs mt-1">{errors.skillLevel}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Preferred Time *
        </label>
        <input
          type="datetime-local"
          name="preferredTime"
          value={formData.preferredTime}
          onChange={handleChange}
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-sky-500"
        />
        {errors.preferredTime && (
          <p className="text-red-500 text-xs mt-1">{errors.preferredTime}</p>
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
          placeholder="Add details about your experience..."
          rows="3"
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500 resize-none"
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
          className="flex-1 bg-sky-500 hover:bg-sky-600 text-slate-900 font-bold py-2 rounded-lg"
        >
          Post
        </motion.button>
      </div>
    </form>
  );
}
