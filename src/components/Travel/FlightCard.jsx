/**
 * Flight Card Component
 * Displays individual flight information
 */

import { formatPrice } from '../../utils/formatters';
import { Button } from '../UI/Button';

export const FlightCard = ({ flight, onSelect, isSelected = false, currency = 'USD' }) => {
  return (
    <div
      className={`
        border rounded-lg p-4 mb-4 cursor-pointer transition-all
        ${isSelected 
          ? 'border-blue-600 bg-blue-50 shadow-lg' 
          : 'border-gray-300 bg-white hover:shadow-md'
        }
      `}
      onClick={() => !isSelected && onSelect(flight)}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-lg font-bold">{flight.departure?.time || '00:00'}</p>
              <p className="text-sm text-gray-600">{flight.departure?.city || 'N/A'}</p>
            </div>
            <div className="flex-1">
              <p className="text-center text-sm text-gray-500">
                {flight.duration || '—'}
              </p>
              <p className="text-center">✈️</p>
            </div>
            <div>
              <p className="text-lg font-bold">{flight.arrival?.time || '00:00'}</p>
              <p className="text-sm text-gray-600">{flight.arrival?.city || 'N/A'}</p>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">
            {formatPrice(flight.price || 0, currency)}
          </p>
          <p className="text-xs text-gray-500">per person</p>
        </div>
      </div>

      <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
        <span>Airline: {flight.airline || 'Unknown'}</span>
        <span>Flight: {flight.flightNumber || 'N/A'}</span>
      </div>

      {flight.stops && (
        <div className="text-sm text-gray-500 mb-3">
          {flight.stops === 0 ? 'Direct Flight' : `${flight.stops} Stop(s)`}
        </div>
      )}

      {isSelected && (
        <Button
          variant="secondary"
          size="sm"
          disabled
        >
          ✓ Selected
        </Button>
      )}

      {!isSelected && (
        <Button
          variant="primary"
          size="sm"
          onClick={() => onSelect(flight)}
        >
          Select This Flight
        </Button>
      )}
    </div>
  );
};
