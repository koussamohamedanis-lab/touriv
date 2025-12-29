/**
 * Hotel Search Component
 */

import { useState, useEffect } from 'react';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';
import { addDays, formatDateForApi } from '../../utils/formatters';

export const HotelSearch = ({ onSearch, loading = false, prefilledData = null }) => {
  const [formData, setFormData] = useState({
    destination: '',
    checkInDate: '',
    checkOutDate: '',
    rooms: 1,
    guests: 1,
  });

  const [errors, setErrors] = useState({});

  // Auto-fill when prefilledData changes
  useEffect(() => {
    if (prefilledData) {
      const checkInDate = prefilledData.arrivalDate || '';
      const checkOutDate = formatDateForApi(
        addDays(checkInDate, prefilledData.stayDuration || 3)
      );

      setFormData(prev => ({
        ...prev,
        destination: prefilledData.destination || '',
        checkInDate,
        checkOutDate,
        guests: prefilledData.passengers || 1,
      }));
    }
  }, [prefilledData]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.destination.trim()) {
      newErrors.destination = 'Destination is required';
    }
    if (!formData.checkInDate) {
      newErrors.checkInDate = 'Check-in date is required';
    }
    if (!formData.checkOutDate) {
      newErrors.checkOutDate = 'Check-out date is required';
    }
    if (new Date(formData.checkOutDate) <= new Date(formData.checkInDate)) {
      newErrors.checkOutDate = 'Check-out date must be after check-in date';
    }
    if (formData.rooms < 1) {
      newErrors.rooms = 'At least one room is required';
    }
    if (formData.guests < 1) {
      newErrors.guests = 'At least one guest is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSearch(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Search Hotels</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          label="Destination"
          type="text"
          name="destination"
          placeholder="e.g., Paris"
          value={formData.destination}
          onChange={handleChange}
          error={errors.destination}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          label="Check-in Date"
          type="date"
          name="checkInDate"
          value={formData.checkInDate}
          onChange={handleChange}
          error={errors.checkInDate}
        />
        <Input
          label="Check-out Date"
          type="date"
          name="checkOutDate"
          value={formData.checkOutDate}
          onChange={handleChange}
          error={errors.checkOutDate}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Input
          label="Number of Rooms"
          type="number"
          name="rooms"
          min="1"
          max="9"
          value={formData.rooms}
          onChange={handleChange}
          error={errors.rooms}
        />
        <Input
          label="Number of Guests"
          type="number"
          name="guests"
          min="1"
          max="20"
          value={formData.guests}
          onChange={handleChange}
          error={errors.guests}
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        size="lg"
      >
        {loading ? 'Searching...' : 'Search Hotels'}
      </Button>
    </form>
  );
};
