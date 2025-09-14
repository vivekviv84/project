import React, { useState } from 'react';
import { Phone, MessageSquare, AlertTriangle, Shield, ArrowRight, CheckCircle } from 'lucide-react';
import { nearbyDonors } from '../data/mockData';
import { ContactOption } from '../types';
import Header from './Header';

interface ContactDonorScreenProps {
  donorId: string;
  onBack: () => void;
}

export default function ContactDonorScreen({ donorId, onBack }: ContactDonorScreenProps) {
  const [showPrivacyPopup, setShowPrivacyPopup] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [message, setMessage] = useState('');
  const [isContacting, setIsContacting] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  const donor = nearbyDonors.find(d => d.id === donorId);

  const contactOptions: ContactOption[] = [
    {
      type: 'call',
      icon: '📞',
      title: 'Secure Call',
      description: 'In-app voice call with masked numbers'
    },
    {
      type: 'message',
      icon: '💬',
      title: 'Chat Message',
      description: 'Send text message via secure app channel'
    },
    {
      type: 'urgent',
      icon: '🔔',
      title: 'Urgent Alert',
      description: 'Emergency notification for critical needs'
    }
  ];

  const handleContactOption = (option: string) => {
    setSelectedOption(option);
    if (option === 'call') {
      setShowPrivacyPopup(true);
    } else if (option === 'urgent') {
      handleSendContact('urgent');
    }
  };

  const handleSendContact = (type: string) => {
    setIsContacting(true);
    
    setTimeout(() => {
      setIsContacting(false);
      setContactSent(true);
      setShowPrivacyPopup(false);
    }, 2000);
  };

  if (!donor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Donor not found</p>
      </div>
    );
  }

  if (contactSent) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-sm">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Contact Sent!</h2>
          <p className="text-gray-600 mb-4">
            Your {selectedOption === 'urgent' ? 'urgent alert' : 'message'} has been sent to {donor.username} securely.
          </p>
          <div className="bg-blue-50 p-3 rounded-lg mb-4">
            <p className="text-sm text-blue-800">
              🔒 All communications are encrypted and monitored for safety.
            </p>
          </div>
          <button
            onClick={onBack}
            className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Back to Finder
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Contact Donor" showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto space-y-6">
        {/* Donor Info */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-red-600 font-bold text-lg">{donor.bloodType}</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900">{donor.username}</h2>
            <p className="text-gray-600">{donor.distance} away</p>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${getStatusColor(donor.status)}`}>
              {donor.status === 'available' ? '✅ Available Now' : '⏰ Currently Unavailable'}
            </div>
          </div>
        </div>

        {/* Contact Options */}
        {donor.status === 'available' && (
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Contact Options</h3>
            <div className="space-y-3">
              {contactOptions.map((option) => (
                <button
                  key={option.type}
                  onClick={() => handleContactOption(option.type)}
                  className="w-full p-4 border border-gray-200 rounded-lg hover:border-red-300 hover:bg-red-50 transition-colors text-left"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{option.icon}</span>
                      <div>
                        <p className="font-medium text-gray-900">{option.title}</p>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message Composer */}
        {selectedOption === 'message' && (
          <div className="bg-white rounded-xl shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Send Message</h3>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi! We have an urgent need for your blood type at our hospital. Would you be available to donate today?"
              className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent h-24 resize-none"
            />
            <div className="flex items-center justify-between mt-3">
              <p className="text-xs text-gray-500">AI moderation enabled</p>
              <button
                onClick={() => handleSendContact('message')}
                disabled={!message.trim() || isContacting}
                className="bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isContacting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </div>
        )}

        {/* Privacy Notice */}
        <div className="bg-green-50 rounded-xl p-4 border border-green-100">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="h-5 w-5 text-green-600" />
            <span className="font-semibold text-green-900">Privacy Protected</span>
          </div>
          <div className="text-sm text-green-800 space-y-1">
            <p>✅ Your hospital identity is verified</p>
            <p>✅ Donor's personal number stays private</p>
            <p>✅ All communications are encrypted</p>
            <p>✅ 24/7 moderation prevents spam</p>
          </div>
        </div>

        {/* Report System */}
        <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100">
          <h4 className="font-semibold text-yellow-900 mb-2">Report Issues</h4>
          <p className="text-sm text-yellow-800 mb-3">
            If this donor is unresponsive or inappropriate, you can report them to help maintain platform quality.
          </p>
          <button className="text-yellow-700 text-sm font-medium hover:underline">
            Report User
          </button>
        </div>
      </div>

      {/* Privacy Popup */}
      {showPrivacyPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Communication</h3>
              <p className="text-gray-600 mb-4">
                Your personal number will not be shared. Communication is end-to-end secure and monitored for safety.
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={() => handleSendContact('call')}
                  disabled={isContacting}
                  className="w-full bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {isContacting ? 'Connecting...' : 'Start Secure Call'}
                </button>
                
                <button
                  onClick={() => setShowPrivacyPopup(false)}
                  className="w-full bg-gray-200 text-gray-800 py-2 px-6 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}