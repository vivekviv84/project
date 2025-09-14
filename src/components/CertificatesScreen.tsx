import React, { useState } from 'react';
import { Download, Share2, Award, Calendar } from 'lucide-react';
import { sampleCertificates } from '../data/mockData';
import Header from './Header';

interface CertificatesScreenProps {
  onBack: () => void;
}

export default function CertificatesScreen({ onBack }: CertificatesScreenProps) {
  const [selectedCert, setSelectedCert] = useState(sampleCertificates[0]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const handleDownload = () => {
    alert('Certificate downloaded to your device!');
  };

  const handleShare = () => {
    alert('Sharing certificate on LinkedIn...');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="My Certificates" showBack onBack={onBack} />
      
      <div className="p-6 max-w-md mx-auto space-y-6">
        {/* Certificate List */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Available Certificates</h3>
          <div className="space-y-2">
            {sampleCertificates.map((cert) => (
              <button
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedCert.id === cert.id 
                    ? 'border-red-600 bg-red-50' 
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{cert.hospitalName}</p>
                    <p className="text-sm text-gray-600">{formatDate(cert.donationDate)}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-red-600">{cert.bloodType}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Certificate Preview */}
        <div className="bg-white rounded-xl shadow-sm p-6 border-2 border-gray-100">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="h-8 w-8 text-red-600" />
            </div>
            
            <h2 className="text-lg font-bold text-gray-900 mb-2">Certificate of Donation</h2>
            
            <div className="bg-gray-50 p-4 rounded-lg mb-4 text-left">
              <p className="text-sm mb-2">
                <strong>This is to certify that</strong>
              </p>
              <p className="text-lg font-semibold text-red-600 mb-2">{selectedCert.donorName}</p>
              <p className="text-sm mb-1">
                <strong>Blood Type:</strong> {selectedCert.bloodType}
              </p>
              <p className="text-sm mb-1">
                <strong>Donation Date:</strong> {formatDate(selectedCert.donationDate)}
              </p>
              <p className="text-sm mb-1">
                <strong>Hospital:</strong> {selectedCert.hospitalName}
              </p>
              <p className="text-sm">
                <strong>Certificate No:</strong> {selectedCert.certificateNumber}
              </p>
            </div>
            
            <p className="text-xs text-gray-600 mb-4">
              has voluntarily donated blood to help save lives. This noble act demonstrates exceptional commitment to community health and humanitarian values.
            </p>
            
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
              <Calendar className="h-3 w-3" />
              <span>Verified digital certificate</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleDownload}
            className="bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </button>
          
          <button
            onClick={handleShare}
            className="bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Share2 className="h-4 w-4" />
            <span>Share on LinkedIn</span>
          </button>
        </div>

        {/* Info */}
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
          <p className="text-sm text-blue-800">
            🏆 <strong>Professional Recognition:</strong> Share your certificates on LinkedIn to showcase your contribution to society.
          </p>
        </div>
      </div>
    </div>
  );
}