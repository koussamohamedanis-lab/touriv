/**
 * Hotel Card Component
 * Displays individual hotel information
 */

import { formatPrice, calculateDaysDifference } from '../../utils/formatters';
import { Button } from '../UI/Button';

export const HotelCard = ({
  hotel,
  onSelect,
  isSelected = false,
  currency = 'USD',
  checkInDate,
  checkOutDate,
}) => {
  const nights = calculateDaysDifference(checkInDate, checkOutDate);
  const totalPrice = (hotel.pricePerNight || 0) * nights;

  return (
    <div
      className={`
        border rounded-lg overflow-hidden mb-4 cursor-pointer transition-all
        ${isSelected 
          ? 'border-blue-600 bg-blue-50 shadow-lg' 
          : 'border-gray-300 bg-white hover:shadow-md'
        }
      `}
      onClick={() => !isSelected && onSelect(hotel)}
    >
      {/* Hotel Image (placeholder) */}
      <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-40 flex items-center justify-center">
        <span className="text-6xl">🏨</span>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold">{hotel.name || 'Hotel Name'}</h3>
          <span className="text-yellow-500">{'★'.repeat(hotel.rating || 3)}</span>
        </div>

        <p className="text-sm text-gray-600 mb-3">{hotel.address || 'Address not provided'}</p>

        <div className="flex justify-between items-center mb-3">
          <div>
            <p className="text-sm text-gray-500">Price per night</p>
            <p className="text-lg font-bold">
              {formatPrice(hotel.pricePerNight || 0, currency)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">{nights} nights</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatPrice(totalPrice, currency)}
            </p>
          </div>
        </div>

        {hotel.amenities && hotel.amenities.length > 0 && (
          <div className="mb-3">
            <p className="text-sm font-semibold mb-1">Amenities:</p>
            <div className="flex gap-2 flex-wrap">
              {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-gray-100 px-2 py-1 rounded"
                >
                  {amenity}
                </span>
              ))}
              {hotel.amenities.length > 3 && (
                <span className="text-xs text-gray-500">
                  +{hotel.amenities.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        {isSelected && (
          <Button
            variant="secondary"
            size="sm"
            disabled
            className="w-full"
          >
            ✓ Selected
          </Button>
        )}

        {!isSelected && (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onSelect(hotel)}
            className="w-full"
          >
            Select This Hotel
          </Button>
        )}
      </div>
    </div>
  );
};
