import React, { useState } from 'react';
import { Search, MapPin, Phone, MessageSquare, AlertTriangle, Filter, Map, List } from 'lucide-react';
import { nearbyDonors } from '../data/mockData';
import { NearbyDonor } from '../types';
import Header from './Header';

interface DonorFinderScreenProps {
  onBack: () => void;
  onContactDonor: (donorId: string) => void;
}

export default function DonorFinderScreen({ onBack, onContactDonor }: DonorFinderScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBloodType, setSelectedBloodType] = useState('');
  const [distanceFilter, setDistanceFilter] = useState('10');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [showFilters, setShowFilters] = useState(false);

  const bloodTypes = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  const filteredDonors = nearbyDonors.filter(donor => {
    const matchesSearch = donor.bloodType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         donor.username.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBloodType = !selectedBloodType || donor.bloodType === selectedBloodType;
    const matchesDistance = donor.distanceKm <= parseFloat(distanceFilter);
    const matchesAvailability = availabilityFilter === 'all' || donor.status === availabilityFilter;
    
    return matchesSearch && matchesBloodType && matchesDistance && matchesAvailability;
  });

  const getStatusColor = (status: string) => {
    return status === 'available' 
      ? 'bg-green-100 text-green-700 border-green-200' 
      : 'bg-gray-100 text-gray-600 border-gray-200';
  };

  const renderMapView = () => (
    <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
      <div className="h-48 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg relative overflow-hidden border border-gray-200">
        {/* Mock Map Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-green-200 via-blue-200 to-gray-200"></div>
        </div>
        
        {/* Current Location */}
        <div className="absolute top-4 left-4">
          <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse shadow-lg"></div>
          <span className="text-xs text-blue-800 ml-1 font-medium">You</span>
        </div>
        
        {/* Donor Pins */}
        {filteredDonors.slice(0, 6).map((donor, index) => (
          <div 
            key={donor.id}
            className="absolute cursor-pointer transform hover:scale-110 transition-transform"
            style={{
              top: `${20 + (index * 15) % 60}%`,
              left: `${30 + (index * 20) % 50}%`
            }}
            onClick={() => onContactDonor(donor.id)}
          >
            <div className={`px-2 py-1 rounded-full text-xs font-bold shadow-lg ${
              donor.status === 'available' 
                ? 'bg-red-600 text-white' 
                : 'bg-gray-400 text-white'
            }`}>
              {donor.bloodType}
            </div>
          </div>
        ))}
        
        {/* Map Controls */}
        <div className="absolute bottom-2 right-2 text-xs text-gray-600 bg-white px-2 py-1 rounded">
          📍 {filteredDonors.length} donors found
        </div>
      </div>
    </div>
  );

  const renderListView = () => (
    <div className="space-y-3">
      {filteredDonors.map((donor) => (
        <div key={donor.id} className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-red-600 font-bold text-sm">🩸</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{donor.username}</h4>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span className="font-medium text-red-600">{donor.bloodType}</span>
                  <span>•</span>
                  <MapPin className="h-3 w-3" />
                  <span>{donor.distance}</span>
                </div>
                <p className="text-xs text-gray-500">Last active: {donor.lastActive}</p>
              </div>
            </div>
            
            <div className="text-right space-y-2">
              <div className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(donor.status)}`}>
                {donor.status === 'available' ? '✅ Available' : '⏰ Unavailable'}
              </div>
              
              {donor.status === 'available' && (
                <button
                  onClick={() => onContactDonor(donor.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-medium hover:bg-red-700 transition-colors"
                >
                  Contact
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Find Nearby Donors" showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Find donors by blood type..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
          />
        </div>

        {/* View Toggle & Filters */}
        <div className="flex items-center justify-between">
          <div className="flex bg-white rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'map' 
                  ? 'bg-red-600 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Map className="h-4 w-4 inline mr-1" />
              Map
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list' 
                  ? 'bg-red-600 text-white' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <List className="h-4 w-4 inline mr-1" />
              List
            </button>
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-white p-2 rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <Filter className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-xl shadow-sm p-4 space-y-4">
            <h3 className="font-semibold text-gray-900">Filters</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Blood Type</label>
              <select
                value={selectedBloodType}
                onChange={(e) => setSelectedBloodType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">All blood types</option>
                {bloodTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Distance Range</label>
              <select
                value={distanceFilter}
                onChange={(e) => setDistanceFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="1">Within 1 km</option>
                <option value="5">Within 5 km</option>
                <option value="10">Within 10 km</option>
                <option value="25">Within 25 km</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="all">All donors</option>
                <option value="available">Available now</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>
          </div>
        )}

        {/* Results Summary */}
        <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
          <p className="text-sm text-blue-800">
            📍 Found <strong>{filteredDonors.length}</strong> donors within {distanceFilter}km
            {selectedBloodType && ` with blood type ${selectedBloodType}`}
          </p>
        </div>

        {/* Map or List View */}
        {viewMode === 'map' ? renderMapView() : renderListView()}

        {/* Emergency Action */}
        <div className="bg-red-50 rounded-xl p-4 border border-red-100">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <span className="font-semibold text-red-900">Emergency Request</span>
          </div>
          <p className="text-sm text-red-800 mb-3">
            Send urgent alerts to all available donors in your area for critical blood shortages.
          </p>
          <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors">
            Send Emergency Alert
          </button>
        </div>

        {/* Privacy Notice */}
        <div className="bg-green-50 p-3 rounded-lg border border-green-100">
          <p className="text-xs text-green-800">
            🔒 <strong>Privacy Protected:</strong> All communications are app-to-app only. Personal contact details are never shared.
          </p>
        </div>
      </div>
    </div>
  );
}