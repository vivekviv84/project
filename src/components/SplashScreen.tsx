import React from 'react';
import { Heart, Droplets, Shield, Award } from 'lucide-react';

interface SplashScreenProps {
  onGetStarted: () => void;
}

export default function SplashScreen({ onGetStarted }: SplashScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-sm">
        {/* Logo */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600 rounded-full mb-4 shadow-lg">
            <Heart className="h-10 w-10 text-white fill-current" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">LifeLink</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Connecting Donors, Hospitals, and Hope in Real Time.
          </p>
        </div>

        {/* Features Preview */}
        <div className="mb-8 space-y-4">
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Droplets className="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Smart Matching</p>
              <p className="text-sm text-gray-600">Find nearby hospitals instantly</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Award className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Earn Rewards</p>
              <p className="text-sm text-gray-600">Get badges and discounts</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <Shield className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Privacy First</p>
              <p className="text-sm text-gray-600">Secure, masked communication</p>
            </div>
          </div>
        </div>

        {/* Get Started Button */}
        <button
          onClick={onGetStarted}
          className="w-full bg-red-600 text-white py-4 px-6 rounded-xl font-semibold text-lg shadow-lg hover:bg-red-700 transform hover:scale-105 transition-all duration-200"
        >
          Get Started
        </button>
        
        <p className="text-xs text-gray-500 mt-4">
          Join thousands of donors saving lives every day
        </p>
      </div>
    </div>
  );
}