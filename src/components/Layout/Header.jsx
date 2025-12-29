/**
 * Header Component
 */

import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold">✈️ Touriv</span>
          </Link>
          <nav className="flex gap-6">
            <Link
              to="/"
              className="hover:text-blue-100 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/flights"
              className="hover:text-blue-100 transition-colors"
            >
              Flights
            </Link>
            <Link
              to="/checkout"
              className="hover:text-blue-100 transition-colors"
            >
              Checkout
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};
