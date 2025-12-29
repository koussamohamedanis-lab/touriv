/**
 * Home Page
 */

import { useNavigate } from 'react-router-dom';
import { Button } from '../components/UI/Button';

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 text-gray-900">
            Welcome to Touriv
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Book your flights and hotels in one place. Travel made simple.
          </p>
          <Button
            onClick={() => navigate('/flights')}
            size="lg"
            className="text-lg"
          >
            Start Booking Now
          </Button>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">✈️</div>
            <h2 className="text-xl font-bold mb-2">Find Flights</h2>
            <p className="text-gray-600">
              Search and compare flights from thousands of airlines worldwide.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">🏨</div>
            <h2 className="text-xl font-bold mb-2">Book Hotels</h2>
            <p className="text-gray-600">
              Find the perfect accommodation for your stay at competitive prices.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">💱</div>
            <h2 className="text-xl font-bold mb-2">Multi-Currency</h2>
            <p className="text-gray-600">
              View prices in your preferred currency with real-time exchange rates.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-blue-600 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to travel?</h2>
          <p className="text-lg mb-8">
            Begin your journey by searching for flights and hotels now.
          </p>
          <Button
            onClick={() => navigate('/flights')}
            variant="secondary"
            size="lg"
          >
            Get Started
          </Button>
        </div>
      </section>
    </div>
  );
};
