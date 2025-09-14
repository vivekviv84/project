import { User, Badge, Hospital, Certificate } from '../types';
import { NearbyDonor } from '../types';

export const badges: Badge[] = [
  {
    id: '1',
    name: 'New Donor',
    description: 'Welcome to LifeLink!',
    icon: '🩸',
    color: 'bg-red-100 text-red-600',
    requirement: 1
  },
  {
    id: '2',
    name: 'Regular Donor',
    description: 'Made 5+ donations',
    icon: '❤️',
    color: 'bg-pink-100 text-pink-600',
    requirement: 5
  },
  {
    id: '3',
    name: 'Consistent Hero',
    description: 'Made 10+ donations',
    icon: '🏆',
    color: 'bg-yellow-100 text-yellow-600',
    requirement: 10
  },
  {
    id: '4',
    name: 'Life Saver',
    description: 'Made 25+ donations',
    icon: '⭐',
    color: 'bg-blue-100 text-blue-600',
    requirement: 25
  }
];

export const mockUser: User = {
  id: '1',
  name: 'Arjun Kumar',
  age: 28,
  gender: 'Male',
  bloodType: 'O+',
  location: 'Mumbai, Maharashtra',
  contact: '+91 98765 43210',
  hasRareBloodGroup: false,
  joinDate: new Date('2024-06-15'),
  totalDonations: 7,
  nextEligibilityDate: new Date('2025-03-15'),
  currentBadge: badges[1],
  incentivesEarned: 3500,
  certificates: []
};

export const hospitals: Hospital[] = [
  {
    id: '1',
    name: 'Apollo Hospitals',
    location: 'Andheri West',
    distance: '2.3 km',
    rating: 4.8,
    bloodStock: [
      { bloodType: 'O+', units: 45, urgentLevel: 'low' },
      { bloodType: 'O-', units: 8, urgentLevel: 'high' },
      { bloodType: 'A+', units: 32, urgentLevel: 'medium' },
      { bloodType: 'A-', units: 12, urgentLevel: 'medium' },
      { bloodType: 'B+', units: 28, urgentLevel: 'low' },
      { bloodType: 'B-', units: 5, urgentLevel: 'high' },
      { bloodType: 'AB+', units: 15, urgentLevel: 'medium' },
      { bloodType: 'AB-', units: 3, urgentLevel: 'high' }
    ],
    urgentNeeds: ['O-', 'B-', 'AB-']
  },
  {
    id: '2',
    name: 'Lilavati Hospital',
    location: 'Bandra West',
    distance: '4.1 km',
    rating: 4.6,
    bloodStock: [
      { bloodType: 'O+', units: 38, urgentLevel: 'medium' },
      { bloodType: 'O-', units: 15, urgentLevel: 'medium' },
      { bloodType: 'A+', units: 22, urgentLevel: 'medium' },
      { bloodType: 'A-', units: 7, urgentLevel: 'high' },
      { bloodType: 'B+', units: 35, urgentLevel: 'low' },
      { bloodType: 'B-', units: 9, urgentLevel: 'medium' },
      { bloodType: 'AB+', units: 18, urgentLevel: 'low' },
      { bloodType: 'AB-', units: 6, urgentLevel: 'medium' }
    ],
    urgentNeeds: ['A-']
  },
  {
    id: '3',
    name: 'KEM Hospital',
    location: 'Parel East',
    distance: '6.8 km',
    rating: 4.4,
    bloodStock: [
      { bloodType: 'O+', units: 52, urgentLevel: 'low' },
      { bloodType: 'O-', units: 4, urgentLevel: 'high' },
      { bloodType: 'A+', units: 29, urgentLevel: 'low' },
      { bloodType: 'A-', units: 11, urgentLevel: 'medium' },
      { bloodType: 'B+', units: 19, urgentLevel: 'medium' },
      { bloodType: 'B-', units: 2, urgentLevel: 'high' },
      { bloodType: 'AB+', units: 14, urgentLevel: 'medium' },
      { bloodType: 'AB-', units: 1, urgentLevel: 'high' }
    ],
    urgentNeeds: ['O-', 'B-', 'AB-']
  }
];

export const sampleCertificates: Certificate[] = [
  {
    id: '1',
    donorName: 'Arjun Kumar',
    bloodType: 'O+',
    donationDate: new Date('2024-12-15'),
    hospitalName: 'Apollo Hospitals',
    certificateNumber: 'CERT-2024-001234'
  },
  {
    id: '2',
    donorName: 'Arjun Kumar',
    bloodType: 'O+',
    donationDate: new Date('2024-10-20'),
    hospitalName: 'Lilavati Hospital',
    certificateNumber: 'CERT-2024-001156'
  }
];

export const discountTiers = [
  {
    level: 'New Donor',
    discount: '5%',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    requirement: '1-4 donations'
  },
  {
    level: 'Regular Donor',
    discount: '10%',
    color: 'text-pink-600',
    bgColor: 'bg-pink-50',
    requirement: '5-9 donations'
  },
  {
    level: 'Consistent Hero',
    discount: '15%',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    requirement: '10+ donations'
  }
];

export const nearbyDonors: NearbyDonor[] = [
  {
    id: '1',
    username: 'Ravi K.',
    bloodType: 'O+',
    distance: '1.2 km',
    distanceKm: 1.2,
    status: 'available',
    lastActive: '2 hours ago',
    location: { lat: 19.0760, lng: 72.8777 }
  },
  {
    id: '2',
    username: 'Priya S.',
    bloodType: 'A+',
    distance: '2.8 km',
    distanceKm: 2.8,
    status: 'available',
    lastActive: '30 minutes ago',
    location: { lat: 19.0896, lng: 72.8656 }
  },
  {
    id: '3',
    username: 'Donor #1023',
    bloodType: 'O-',
    distance: '3.5 km',
    distanceKm: 3.5,
    status: 'available',
    lastActive: '1 hour ago',
    location: { lat: 19.0625, lng: 72.8908 }
  },
  {
    id: '4',
    username: 'Amit R.',
    bloodType: 'B+',
    distance: '4.1 km',
    distanceKm: 4.1,
    status: 'unavailable',
    lastActive: '1 day ago',
    location: { lat: 19.1136, lng: 72.8697 }
  },
  {
    id: '5',
    username: 'Sneha M.',
    bloodType: 'AB-',
    distance: '5.2 km',
    distanceKm: 5.2,
    status: 'available',
    lastActive: '45 minutes ago',
    location: { lat: 19.0330, lng: 72.8570 }
  },
  {
    id: '6',
    username: 'Donor #2156',
    bloodType: 'A-',
    distance: '6.8 km',
    distanceKm: 6.8,
    status: 'available',
    lastActive: '3 hours ago',
    location: { lat: 19.1197, lng: 72.9073 }
  }
];