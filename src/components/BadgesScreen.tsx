import React from 'react';
import { Cross as Progress } from 'lucide-react';
import { User } from '../types';
import { badges } from '../data/mockData';
import Header from './Header';

interface BadgesScreenProps {
  user: User;
  onBack: () => void;
}

export default function BadgesScreen({ user, onBack }: BadgesScreenProps) {
  const getBadgeProgress = (badge: any, userDonations: number) => {
    const progress = Math.min((userDonations / badge.requirement) * 100, 100);
    return progress;
  };

  const isEarned = (badge: any, userDonations: number) => {
    return userDonations >= badge.requirement;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="My Badges" showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto">
        {/* Current Badge */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-20 h-20 ${user.currentBadge.color} rounded-full text-3xl mb-3`}>
              {user.currentBadge.icon}
            </div>
            <h2 className="text-xl font-semibold text-gray-900">{user.currentBadge.name}</h2>
            <p className="text-gray-600 mt-1">{user.currentBadge.description}</p>
            <div className="bg-red-50 px-3 py-2 rounded-lg mt-3 inline-block">
              <span className="text-sm font-medium text-red-800">Current Badge</span>
            </div>
          </div>
        </div>

        {/* All Badges Progress */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Badge Progress</h3>
          
          {badges.map((badge) => {
            const progress = getBadgeProgress(badge, user.totalDonations);
            const earned = isEarned(badge, user.totalDonations);
            
            return (
              <div key={badge.id} className="bg-white rounded-xl shadow-sm p-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 ${earned ? badge.color : 'bg-gray-100 text-gray-400'} rounded-full flex items-center justify-center text-xl ${earned ? '' : 'grayscale'}`}>
                    {badge.icon}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className={`font-medium ${earned ? 'text-gray-900' : 'text-gray-500'}`}>
                        {badge.name}
                      </h4>
                      {earned && <span className="text-green-600 text-sm">✅ Earned</span>}
                    </div>
                    <p className="text-sm text-gray-600">{badge.description}</p>
                    
                    {!earned && (
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                          <span>{user.totalDonations} / {badge.requirement} donations</span>
                          <span>{Math.round(progress)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-red-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    
                    {earned && (
                      <div className="mt-2">
                        <div className="w-full bg-green-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full w-full" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Next Badge Info */}
        {user.totalDonations < 25 && (
          <div className="mt-6 bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-xl border border-red-100">
            <h4 className="font-semibold text-gray-900 mb-2">Keep Going! 🚀</h4>
            <p className="text-sm text-gray-700">
              You need {badges.find(b => b.requirement > user.totalDonations)?.requirement - user.totalDonations} more donations to unlock your next badge.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}