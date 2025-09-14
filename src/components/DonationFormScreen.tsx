import React, { useState } from 'react';
import { Calendar, Clock, Home, Building, CheckCircle } from 'lucide-react';
import { hospitals } from '../data/mockData';
import Header from './Header';

interface DonationFormScreenProps {
  hospitalId: string;
  onBack: () => void;
  onSubmit: () => void;
}

export default function DonationFormScreen({ hospitalId, onBack, onSubmit }: DonationFormScreenProps) {
  const hospital = hospitals.find(h => h.id === hospitalId);
  const [formData, setFormData] = useState({
    preferredDate: '',
    preferredTime: '',
    donationType: 'walk-in',
    notes: ''
  });
  const [isValidated, setIsValidated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsValidated(true);
    
    setTimeout(() => {
      onSubmit();
    }, 2000);
  };

  if (isValidated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-sm">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Donation Scheduled!</h2>
          <p className="text-gray-600 mb-4">
            Your donation appointment has been confirmed with {hospital?.name}.
          </p>
          <div className="bg-green-50 p-3 rounded-lg mb-4">
            <p className="text-sm text-green-800">
              💰 You'll earn ₹{formData.donationType === 'walk-in' ? '500' : '350'} for this donation!
            </p>
          </div>
          <button
            onClick={onSubmit}
            className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Schedule Donation" showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto">
        {/* Hospital Info */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <h2 className="font-semibold text-gray-900 mb-1">{hospital?.name}</h2>
          <p className="text-sm text-gray-600">{hospital?.location}</p>
          <div className="flex items-center mt-2">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            <span className="text-xs text-green-700">Currently accepting donations</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Donation Details</h3>
          
          {/* Pre-filled Info */}
          <div className="bg-gray-50 p-3 rounded-lg mb-4">
            <p className="text-sm text-gray-600 mb-1">Donor Information (Auto-filled)</p>
            <div className="text-sm">
              <p><strong>Blood Type:</strong> O+ (Your contact details are private)</p>
              <p><strong>Location:</strong> Mumbai, Maharashtra</p>
            </div>
          </div>

          {/* Donation Type */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Donation Type</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormData({...formData, donationType: 'walk-in'})}
                className={`p-3 rounded-lg border-2 transition-colors flex flex-col items-center ${
                  formData.donationType === 'walk-in' 
                    ? 'border-red-600 bg-red-50 text-red-900' 
                    : 'border-gray-300 bg-white text-gray-700'
                }`}
              >
                <Building className="h-5 w-5 mb-1" />
                <span className="text-sm font-medium">Walk-in</span>
                <span className="text-xs">₹500 reward</span>
              </button>
              
              <button
                type="button"
                onClick={() => setFormData({...formData, donationType: 'pickup'})}
                className={`p-3 rounded-lg border-2 transition-colors flex flex-col items-center ${
                  formData.donationType === 'pickup' 
                    ? 'border-red-600 bg-red-50 text-red-900' 
                    : 'border-gray-300 bg-white text-gray-700'
                }`}
              >
                <Home className="h-5 w-5 mb-1" />
                <span className="text-sm font-medium">Home Pickup</span>
                <span className="text-xs">₹350 reward</span>
              </button>
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Calendar className="h-4 w-4 inline mr-1" />
                Preferred Date
              </label>
              <input
                type="date"
                required
                value={formData.preferredDate}
                onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Clock className="h-4 w-4 inline mr-1" />
                Time
              </label>
              <select
                value={formData.preferredTime}
                onChange={(e) => setFormData({...formData, preferredTime: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                required
              >
                <option value="">Select time</option>
                <option value="9:00 AM">9:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
                <option value="6:00 PM">6:00 PM</option>
              </select>
            </div>
          </div>

          {/* Notes */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent h-20"
              placeholder="Any medical conditions, preferences, or questions..."
            />
          </div>

          {/* AI Validation Message */}
          <div className="bg-blue-50 p-3 rounded-lg mb-4 border border-blue-100">
            <p className="text-sm text-blue-800">
              🤖 <strong>AI Validation:</strong> Please confirm all required fields are filled correctly.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-lg"
          >
            Schedule Donation
          </button>
        </form>
      </div>
    </div>
  );
}