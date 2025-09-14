export interface User {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodType: string;
  location: string;
  contact: string;
  hasRareBloodGroup: boolean;
  joinDate: Date;
  totalDonations: number;
  nextEligibilityDate: Date;
  currentBadge: Badge;
  incentivesEarned: number;
  certificates: Certificate[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  requirement: number;
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  distance: string;
  bloodStock: BloodStock[];
  urgentNeeds: string[];
  rating: number;
}

export interface BloodStock {
  bloodType: string;
  units: number;
  urgentLevel: 'low' | 'medium' | 'high';
}

export interface Certificate {
  id: string;
  donorName: string;
  bloodType: string;
  donationDate: Date;
  hospitalName: string;
  certificateNumber: string;
}

export interface DonationForm {
  hospitalId: string;
  donorId: string;
  preferredDate: string;
  preferredTime: string;
  donationType: 'walk-in' | 'pickup';
  notes: string;
}

export type Screen = 
  | 'splash'
  | 'registration'
  | 'donor-dashboard'
  | 'hospital-list'
  | 'donation-form'
  | 'badges'
  | 'certificates'
  | 'privacy'
  | 'incentives'
  | 'hospital-dashboard'
  | 'donor-finder'
  | 'contact-donor';

export interface NearbyDonor {
  id: string;
  username: string;
  bloodType: string;
  distance: string;
  distanceKm: number;
  status: 'available' | 'unavailable';
  lastActive: string;
  location: {
    lat: number;
    lng: number;
  };
}

export interface ContactOption {
  type: 'call' | 'message' | 'urgent';
  icon: string;
  title: string;
  description: string;
}