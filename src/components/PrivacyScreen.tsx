import React from 'react';
import { Shield, Eye, MessageSquare, UserCheck, AlertOctagon } from 'lucide-react';
import Header from './Header';

interface PrivacyScreenProps {
  onBack: () => void;
}

export default function PrivacyScreen({ onBack }: PrivacyScreenProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Privacy & Security" showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto space-y-6">
        {/* Main Privacy Statement */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="text-center mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">Your Privacy Matters</h2>
            <p className="text-gray-600 mt-2">
              We protect your personal information with industry-leading security measures.
            </p>
          </div>
        </div>

        {/* Privacy Features */}
        <div className="space-y-3">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Eye className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">Limited Visibility</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Only your username and blood type are visible to hospitals. Your contact details remain completely private.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">App-to-App Communication</h4>
                <p className="text-sm text-gray-600 mt-1">
                  All calls and messages are routed through our secure platform. Your real phone number is never shared.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <UserCheck className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">Verified Users Only</h4>
                <p className="text-sm text-gray-600 mt-1">
                  All donors and hospitals undergo verification. Identity documents are required for account approval.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertOctagon className="h-5 w-5 text-red-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">Report & Block System</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Easily report inappropriate behavior. Our 24/7 moderation team takes swift action against violations.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Protection */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
          <h3 className="font-semibold text-gray-900 mb-2">Data Protection</h3>
          <div className="text-sm text-gray-700 space-y-1">
            <p>✅ End-to-end encryption for all communications</p>
            <p>✅ Data stored securely on Indian servers</p>
            <p>✅ GDPR & Indian data protection compliance</p>
            <p>✅ Regular security audits & penetration testing</p>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 rounded-xl p-4 border border-red-100">
          <h3 className="font-semibold text-red-900 mb-2">Report Issues</h3>
          <p className="text-sm text-red-800 mb-3">
            If you encounter any privacy violations or feel unsafe, contact us immediately.
          </p>
          <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors">
            Report Issue
          </button>
        </div>
      </div>
    </div>
  );
}