import React from 'react';
import { MapPin, Award, Gift, FileText, Calendar, Coins } from 'lucide-react';
import { User } from '../types';
import Header from './Header';

interface DonorDashboardProps {
  user: User;
  onNavigate: (screen: string) => void;
}

export default function DonorDashboard({ user, onNavigate }: DonorDashboardProps) {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const daysUntilEligible = Math.ceil(
    (user.nextEligibilityDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={`Welcome, ${user.name.split(' ')[0]}`} />
      
      <div className="p-6 max-w-md mx-auto space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <span className={`text-2xl ${user.currentBadge.icon}`}>{user.currentBadge.icon}</span>
              <div>
                <p className="text-sm font-medium text-gray-900">{user.currentBadge.name}</p>
                <p className="text-xs text-gray-600">{user.totalDonations} donations</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center space-x-2 mb-2">
              <Coins className="h-6 w-6 text-yellow-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">₹{user.incentivesEarned}</p>
                <p className="text-xs text-gray-600">Total earned</p>
              </div>
            </div>
          </div>
        </div>

        {/* Next Donation Eligibility */}
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-red-600" />
            <div className="flex-1">
              <p className="font-medium text-gray-900">Next Donation Eligible</p>
              <p className="text-sm text-gray-600">
                {daysUntilEligible > 0 
                  ? `In ${daysUntilEligible} days (${formatDate(user.nextEligibilityDate)})`
                  : 'Available now!'
                }
              </p>
            </div>
            {daysUntilEligible <= 0 && (
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => onNavigate('hospital-list')}
            className="w-full bg-red-600 text-white p-4 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:bg-red-700 transition-colors shadow-lg"
          >
            <MapPin className="h-5 w-5" />
            <span>🩸 Find Hospitals</span>
          </button>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onNavigate('badges')}
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center space-y-2"
            >
              <Award className="h-6 w-6 text-yellow-600" />
              <span className="text-sm font-medium text-gray-900">🏅 My Badges</span>
            </button>
            
            <button
              onClick={() => onNavigate('incentives')}
              className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center space-y-2"
            >
              <Gift className="h-6 w-6 text-purple-600" />
              <span className="text-sm font-medium text-gray-900">🎁 Rewards</span>
            </button>
          </div>
          
          <button
            onClick={() => onNavigate('certificates')}
            className="w-full bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-center space-x-2"
          >
            <FileText className="h-5 w-5 text-blue-600" />
            <span className="text-gray-900 font-medium">📜 My Certificates</span>
          </button>

          <button
            onClick={() => onNavigate('privacy')}
            className="w-full bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center justify-center space-x-2"
          >
            <span className="text-gray-900 font-medium">🔒 Privacy & Security</span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="bg-red-50 p-4 rounded-xl border border-red-100">
          <h3 className="font-semibold text-red-900 mb-2">Your Impact</h3>
          <div className="text-sm text-red-800">
            <p>• {user.totalDonations} lives potentially saved</p>
            <p>• {Math.floor(user.totalDonations / 3)} emergency cases helped</p>
            <p>• Member since {formatDate(user.joinDate)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}