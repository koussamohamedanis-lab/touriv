/**
 * Flight Search Component
 */

import { useState } from 'react';
import { Button } from '../UI/Button';
import { Input } from '../UI/Input';

export const FlightSearch = ({ onSearch, loading = false }) => {
  const [formData, setFormData] = useState({
    departureCity: '',
    arrivalCity: '',
    departureDate: '',
    returnDate: '',
    passengers: 1,
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.departureCity.trim()) {
      newErrors.departureCity = 'Departure city is required';
    }
    if (!formData.arrivalCity.trim()) {
      newErrors.arrivalCity = 'Arrival city is required';
    }
    if (!formData.departureDate) {
      newErrors.departureDate = 'Departure date is required';
    }
    if (formData.passengers < 1) {
      newErrors.passengers = 'At least one passenger is required';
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
    // Clear error for this field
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
      <h2 className="text-2xl font-bold mb-6">Search Flights</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          label="Departure City"
          type="text"
          name="departureCity"
          placeholder="e.g., Paris (CDG)"
          value={formData.departureCity}
          onChange={handleChange}
          error={errors.departureCity}
        />
        <Input
          label="Arrival City"
          type="text"
          name="arrivalCity"
          placeholder="e.g., New York (JFK)"
          value={formData.arrivalCity}
          onChange={handleChange}
          error={errors.arrivalCity}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Input
          label="Departure Date"
          type="date"
          name="departureDate"
          value={formData.departureDate}
          onChange={handleChange}
          error={errors.departureDate}
        />
        <Input
          label="Return Date (Optional)"
          type="date"
          name="returnDate"
          value={formData.returnDate}
          onChange={handleChange}
        />
      </div>

      <div className="mb-6">
        <Input
          label="Number of Passengers"
          type="number"
          name="passengers"
          min="1"
          max="9"
          value={formData.passengers}
          onChange={handleChange}
          error={errors.passengers}
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        size="lg"
      >
        {loading ? 'Searching...' : 'Search Flights'}
      </Button>
    </form>
  );
};
