import React from 'react';
import { MapPin, Star, AlertTriangle, Clock } from 'lucide-react';
import { Hospital } from '../types';
import { hospitals } from '../data/mockData';
import Header from './Header';

interface HospitalListScreenProps {
  onBack: () => void;
  onSelectHospital: (hospitalId: string) => void;
}

export default function HospitalListScreen({ onBack, onSelectHospital }: HospitalListScreenProps) {
  const getUrgencyColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      default: return 'text-green-600 bg-green-50';
    }
  };

  const getStockLevel = (units: number) => {
    if (units < 10) return 'Low';
    if (units < 30) return 'Medium';
    return 'Good';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Nearby Hospitals" showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto">
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">
            📍 Showing hospitals within 10km of your location
          </p>
        </div>

        <div className="space-y-4">
          {hospitals.map((hospital) => (
            <div key={hospital.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              {/* Hospital Header */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{hospital.name}</h3>
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{hospital.location} • {hospital.distance}</span>
                    </div>
                    <div className="flex items-center mt-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">{hospital.rating}</span>
                    </div>
                  </div>
                  
                  {hospital.urgentNeeds.length > 0 && (
                    <div className="bg-red-100 px-2 py-1 rounded-full">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    </div>
                  )}
                </div>
              </div>

              {/* Blood Stock Summary */}
              <div className="p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Blood Stock Status</h4>
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {hospital.bloodStock.slice(0, 4).map((stock) => (
                    <div key={stock.bloodType} className="text-center">
                      <div className={`text-xs px-2 py-1 rounded ${getUrgencyColor(stock.urgentLevel)}`}>
                        {stock.bloodType}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{stock.units} units</p>
                    </div>
                  ))}
                </div>

                {/* Urgent Needs */}
                {hospital.urgentNeeds.length > 0 && (
                  <div className="bg-red-50 p-3 rounded-lg mb-4 border border-red-100">
                    <div className="flex items-center space-x-2 mb-1">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <span className="text-sm font-medium text-red-900">Urgent Needs</span>
                    </div>
                    <p className="text-sm text-red-800">
                      {hospital.urgentNeeds.join(', ')} blood types needed immediately
                    </p>
                  </div>
                )}

                <button
                  onClick={() => onSelectHospital(hospital.id)}
                  className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Clock className="h-4 w-4" />
                  <span>Donate Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Info Footer */}
        <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-100">
          <p className="text-sm text-blue-800">
            💡 <strong>Tip:</strong> Direct hospital donations earn ₹500, while home pickup earns ₹350
          </p>
        </div>
      </div>
    </div>
  );
}