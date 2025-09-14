import React from 'react';
import { Gift, Coins, Star, Truck, Building } from 'lucide-react';
import { discountTiers } from '../data/mockData';
import { User } from '../types';
import Header from './Header';

interface IncentivesScreenProps {
  user: User;
  onBack: () => void;
}

export default function IncentivesScreen({ user, onBack }: IncentivesScreenProps) {
  const currentTier = discountTiers.find(tier => {
    if (user.totalDonations >= 10) return tier.level === 'Consistent Hero';
    if (user.totalDonations >= 5) return tier.level === 'Regular Donor';
    return tier.level === 'New Donor';
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Rewards & Incentives" showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto space-y-6">
        {/* Current Earnings */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Coins className="h-8 w-8 text-yellow-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">₹{user.incentivesEarned}</h2>
            <p className="text-gray-600">Total Incentives Earned</p>
            <div className="bg-green-50 px-3 py-2 rounded-lg mt-3 inline-block">
              <span className="text-sm font-medium text-green-800">Ready to redeem!</span>
            </div>
          </div>
        </div>

        {/* Current Discount Tier */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Your Current Tier</h3>
          <div className={`p-4 rounded-lg ${currentTier?.bgColor} border-2 border-transparent`}>
            <div className="flex items-center justify-between">
              <div>
                <h4 className={`font-semibold ${currentTier?.color}`}>{currentTier?.level}</h4>
                <p className="text-sm text-gray-600">{currentTier?.requirement}</p>
              </div>
              <div className={`text-2xl font-bold ${currentTier?.color}`}>
                {currentTier?.discount}
              </div>
            </div>
          </div>
        </div>

        {/* All Discount Tiers */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Discount Tiers</h3>
          <div className="space-y-3">
            {discountTiers.map((tier, index) => {
              const isActive = tier.level === currentTier?.level;
              const isUnlocked = user.totalDonations >= parseInt(tier.requirement.split('-')[0]);
              
              return (
                <div 
                  key={index} 
                  className={`p-3 rounded-lg border ${
                    isActive 
                      ? `${tier.bgColor} border-current` 
                      : isUnlocked 
                      ? 'bg-gray-50 border-gray-200' 
                      : 'bg-gray-50 border-gray-200 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className={`font-medium ${isActive ? tier.color : isUnlocked ? 'text-gray-700' : 'text-gray-400'}`}>
                        {tier.level}
                      </h4>
                      <p className={`text-xs ${isActive ? 'text-gray-700' : 'text-gray-500'}`}>
                        {tier.requirement}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`font-bold ${isActive ? tier.color : isUnlocked ? 'text-gray-700' : 'text-gray-400'}`}>
                        {tier.discount}
                      </span>
                      {isActive && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Donation Incentives */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Donation Rewards</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Building className="h-5 w-5 text-red-600" />
                <div>
                  <p className="font-medium text-gray-900">Direct Hospital Donation</p>
                  <p className="text-xs text-gray-600">Walk-in to hospital</p>
                </div>
              </div>
              <span className="font-bold text-red-600">₹500</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Truck className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Home Pickup</p>
                  <p className="text-xs text-gray-600">Convenient at-home service</p>
                </div>
              </div>
              <span className="font-bold text-blue-600">₹350</span>
            </div>
          </div>
        </div>

        {/* Partner Discounts */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Partner Offers</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Pharmacy Discounts</p>
                <p className="text-xs text-gray-600">Apollo Pharmacy, MedPlus</p>
              </div>
              <span className="font-medium text-green-600">{currentTier?.discount} OFF</span>
            </div>
            
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Health Checkups</p>
                <p className="text-xs text-gray-600">Free annual health screening</p>
              </div>
              <span className="font-medium text-green-600">FREE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}