export type DisabilityType = 
  | 'visual'
  | 'hearing'
  | 'mobility'
  | 'cognitive'
  | 'speech'
  | 'multiple';

export interface DisabilityProfile {
  id: DisabilityType;
  name: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  disabilities: DisabilityType[];
  preferences: AccessibilityPreferences;
  emergencyContacts: EmergencyContact[];
  medicalInfo?: string;
  createdAt: Date;
}

export interface AccessibilityPreferences {
  fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  contrast: 'normal' | 'high' | 'low';
  colorScheme: 'light' | 'dark' | 'auto';
  readingSpeed: 'slow' | 'medium' | 'fast';
  voiceNavigation: boolean;
  screenReader: boolean;
  hapticFeedback: boolean;
  simplifiedMode: boolean;
  animations: boolean;
  textToSpeech: boolean;
  speechToText: boolean;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: 'documentation' | 'transportation' | 'medical' | 'shopping' | 'social' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  dueDate?: Date;
  assignedTo?: string;
  location?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AccessibleLocation {
  id: string;
  name: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  features: AccessibilityFeature[];
  rating: number;
  reviews: LocationReview[];
  verifiedBy?: string;
  lastUpdated: Date;
}

export interface AccessibilityFeature {
  type: 'ramp' | 'elevator' | 'accessible-restroom' | 'braille' | 'hearing-loop' | 'parking' | 'automatic-door' | 'tactile-paving' | 'sign-language-service';
  available: boolean;
  notes?: string;
}

export interface LocationReview {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  disabilityType: DisabilityType;
  createdAt: Date;
  helpful: number;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  title: string;
  content: string;
  category: 'discussion' | 'question' | 'success-story' | 'resource' | 'event';
  disabilityTags: DisabilityType[];
  replies: number;
  likes: number;
  createdAt: Date;
  isPinned?: boolean;
  isExpertVerified?: boolean;
}

export interface SavedPhrase {
  id: string;
  text: string;
  category: string;
  usageCount: number;
  lastUsed?: Date;
  audioUrl?: string;
}
