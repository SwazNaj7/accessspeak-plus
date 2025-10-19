import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Search,
  Filter,
  Navigation,
  Star,
  Plus,
  User,
  Eye,
  Ear,
} from 'lucide-react';

export default function AccessibilityMap() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const accessibilityFeatures = [
    { id: 'ramp', name: 'Wheelchair Ramp', icon: User, color: 'bg-blue-500' },
    { id: 'elevator', name: 'Elevator', icon: Navigation, color: 'bg-green-500' },
    { id: 'braille', name: 'Braille Signs', icon: Eye, color: 'bg-purple-500' },
    { id: 'hearing-loop', name: 'Hearing Loop', icon: Ear, color: 'bg-pink-500' },
    { id: 'parking', name: 'Accessible Parking', icon: MapPin, color: 'bg-yellow-500' },
  ];

  const nearbyLocations = [
    {
      id: '1',
      name: 'City Library',
      address: '123 Main St',
      rating: 4.8,
      distance: '0.3 mi',
      features: ['ramp', 'elevator', 'braille'],
      reviews: 45,
    },
    {
      id: '2',
      name: 'Community Center',
      address: '456 Oak Ave',
      rating: 4.5,
      distance: '0.5 mi',
      features: ['ramp', 'parking', 'hearing-loop'],
      reviews: 32,
    },
    {
      id: '3',
      name: 'Medical Plaza',
      address: '789 Elm St',
      rating: 4.9,
      distance: '0.8 mi',
      features: ['ramp', 'elevator', 'parking', 'braille'],
      reviews: 67,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 pb-20 lg:pb-8">
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Accessibility Map</h1>
                <p className="text-sm text-gray-600">Find accessible locations near you</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="card mb-6">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                className="input pl-10"
                placeholder="Search for accessible locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="btn btn-primary">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="font-semibold text-gray-900">Filter by Features</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {accessibilityFeatures.map((feature) => (
              <button
                key={feature.id}
                onClick={() => {
                  setSelectedFilters(prev =>
                    prev.includes(feature.id)
                      ? prev.filter(f => f !== feature.id)
                      : [...prev, feature.id]
                  );
                }}
                className={`
                  px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2
                  ${selectedFilters.includes(feature.id)
                    ? `${feature.color} text-white shadow-lg`
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                <feature.icon className="w-4 h-4" />
                {feature.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Display */}
          <div className="lg:col-span-2">
            <div className="card h-[500px] bg-gray-100 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">Interactive map coming soon</p>
                <p className="text-sm text-gray-500">Google Maps integration will be displayed here</p>
              </div>
            </div>

            <div className="card mt-6 bg-gradient-to-r from-green-500 to-blue-500 text-white">
              <h3 className="text-lg font-bold mb-2">🗺️ Plan Your Route</h3>
              <p className="mb-4 opacity-90">Get directions with accessibility considerations</p>
              <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                <Navigation className="w-5 h-5 inline mr-2" />
                Start Navigation
              </button>
            </div>
          </div>

          {/* Locations List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Nearby Locations</h2>
              <button className="btn btn-primary p-2">
                <Plus className="w-5 h-5" />
              </button>
            </div>

            {nearbyLocations.map((location) => (
              <div key={location.id} className="card hover:shadow-xl transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900">{location.name}</h3>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">{location.rating}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{location.address}</p>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {location.features.map(featureId => {
                    const feature = accessibilityFeatures.find(f => f.id === featureId);
                    if (!feature) return null;
                    return (
                      <span
                        key={featureId}
                        className={`${feature.color} text-white text-xs px-2 py-1 rounded-full flex items-center gap-1`}
                      >
                        <feature.icon className="w-3 h-3" />
                        {feature.name}
                      </span>
                    );
                  })}
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>📍 {location.distance}</span>
                  <span>💬 {location.reviews} reviews</span>
                </div>
                
                <button className="btn btn-primary w-full mt-3">
                  View Details
                </button>
              </div>
            ))}

            <button className="card w-full text-center py-6 hover:bg-primary-50 transition-colors">
              <Plus className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <p className="font-semibold text-primary-600">Add New Location</p>
              <p className="text-sm text-gray-600">Share accessibility information</p>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
