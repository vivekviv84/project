import React from 'react';
import { BarChart3, TrendingUp, Users, AlertCircle, Clock, Search, UserSearch } from 'lucide-react';
import { hospitals } from '../data/mockData';
import Header from './Header';

interface HospitalDashboardProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export default function HospitalDashboard({ onBack, onNavigate }: HospitalDashboardProps) {
  const hospital = hospitals[0]; // Apollo Hospitals for demo
  
  const getTotalUnits = () => {
    return hospital.bloodStock.reduce((total, stock) => total + stock.units, 0);
  };

  const getUrgentCount = () => {
    return hospital.bloodStock.filter(stock => stock.urgentLevel === 'high').length;
  };

  const rareDonors = [
    { bloodType: 'AB-', city: 'Mumbai', distance: '2.3 km', lastDonation: '3 months ago' },
    { bloodType: 'O-', city: 'Mumbai', distance: '4.1 km', lastDonation: '2 months ago' },
    { bloodType: 'B-', city: 'Thane', distance: '12.5 km', lastDonation: '1 month ago' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={`${hospital.name} - Admin`} showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{getTotalUnits()}</p>
                <p className="text-sm text-gray-600">Total Units</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-2xl font-bold text-red-600">{getUrgentCount()}</p>
                <p className="text-sm text-gray-600">Urgent Types</p>
              </div>
            </div>
          </div>
        </div>

        {/* Predictive Alert */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="h-5 w-5 text-red-600" />
            <span className="font-semibold text-red-900">AI Prediction Alert</span>
          </div>
          <p className="text-red-800 text-sm">
            <strong>O+ shortage likely in 3 days</strong> based on current consumption trends and upcoming surgeries.
          </p>
          <button className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
            Request O+ Donors Now
          </button>
        </div>

        {/* Blood Stock Visualization */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-4">Current Blood Stock</h3>
          <div className="space-y-3">
            {hospital.bloodStock.map((stock) => {
              const percentage = Math.min((stock.units / 50) * 100, 100);
              
              return (
                <div key={stock.bloodType} className="flex items-center space-x-3">
                  <div className="w-8 text-center">
                    <span className="text-sm font-semibold text-gray-700">{stock.bloodType}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>{stock.units} units</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        stock.urgentLevel === 'high' 
                          ? 'bg-red-100 text-red-700' 
                          : stock.urgentLevel === 'medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {stock.urgentLevel}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          stock.urgentLevel === 'high' 
                            ? 'bg-red-500' 
                            : stock.urgentLevel === 'medium'
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Verified Rare Donor Registry */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Rare Donor Registry</h3>
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-3">
            {rareDonors.map((donor, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-red-600">{donor.bloodType}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{donor.city}</p>
                    <p className="text-xs text-gray-600">{donor.distance} away</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-600">{donor.lastDonation}</p>
                  <button className="text-red-600 text-xs font-medium hover:underline">
                    Contact
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Request Donors */}
        <div className="space-y-3">
          <button
            onClick={() => onNavigate('donor-finder')}
            className="w-full bg-blue-600 text-white p-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-blue-700 transition-colors shadow-lg"
          >
            <UserSearch className="h-5 w-5" />
            <span>🔍 Find Nearby Donors</span>
          </button>
          
          <button className="w-full bg-red-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-red-700 transition-colors flex items-center justify-center space-x-2">
            <Users className="h-5 w-5" />
            <span>Send Urgent Request to Donors</span>
          </button>
          
          <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Schedule Donation Drive</span>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Recent Activity</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">O+ donation received</span>
              <span className="text-gray-500">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">A- urgent request sent</span>
              <span className="text-gray-500">6 hours ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">B+ donation scheduled</span>
              <span className="text-gray-500">1 day ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}