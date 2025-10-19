import { DisabilityProfile } from '../types';

export const DISABILITY_PROFILES: DisabilityProfile[] = [
  {
    id: 'visual',
    name: 'Visual Impairment',
    description: 'Low vision, blindness, or color blindness',
    icon: '👁️',
    color: 'bg-blue-500',
    features: [
      'Screen reader optimization',
      'High contrast mode',
      'Text-to-speech',
      'Voice navigation',
      'Large text options',
      'Audio descriptions'
    ]
  },
  {
    id: 'hearing',
    name: 'Hearing Impairment',
    description: 'Deaf or hard of hearing',
    icon: '👂',
    color: 'bg-purple-500',
    features: [
      'Sign language translator',
      'Speech-to-text captions',
      'Visual notifications',
      'Vibration alerts',
      'Video call support',
      'Text-based communication'
    ]
  },
  {
    id: 'mobility',
    name: 'Mobility Impairment',
    description: 'Limited movement or dexterity',
    icon: '♿',
    color: 'bg-green-500',
    features: [
      'Voice control',
      'Switch access',
      'Large touch targets',
      'Accessible route planning',
      'Wheelchair-friendly locations',
      'One-handed mode'
    ]
  },
  {
    id: 'cognitive',
    name: 'Cognitive Impairment',
    description: 'Learning disabilities, memory issues, or autism',
    icon: '🧠',
    color: 'bg-yellow-500',
    features: [
      'Simplified interface',
      'Easy-read mode',
      'Visual aids and icons',
      'Task reminders',
      'Step-by-step guides',
      'Reduced distractions'
    ]
  },
  {
    id: 'speech',
    name: 'Speech Impairment',
    description: 'Difficulty speaking or being understood',
    icon: '💬',
    color: 'bg-pink-500',
    features: [
      'Text-to-speech communication',
      'Saved phrases library',
      'Symbol-based communication',
      'Typing support',
      'Alternative AAC tools',
      'Voice synthesis'
    ]
  },
  {
    id: 'multiple',
    name: 'Multiple Disabilities',
    description: 'Combination of different disabilities',
    icon: '🌟',
    color: 'bg-indigo-500',
    features: [
      'All accessibility features',
      'Customizable interface',
      'Adaptive technology support',
      'Personalized assistance',
      'Multi-modal communication',
      'Comprehensive support'
    ]
  }
];

export const TASK_CATEGORIES = [
  { id: 'documentation', name: 'Documentation', icon: '📄', color: 'bg-blue-100 text-blue-700' },
  { id: 'transportation', name: 'Transportation', icon: '🚗', color: 'bg-green-100 text-green-700' },
  { id: 'medical', name: 'Medical', icon: '🏥', color: 'bg-red-100 text-red-700' },
  { id: 'shopping', name: 'Shopping', icon: '🛒', color: 'bg-purple-100 text-purple-700' },
  { id: 'social', name: 'Social', icon: '👥', color: 'bg-pink-100 text-pink-700' },
  { id: 'other', name: 'Other', icon: '📌', color: 'bg-gray-100 text-gray-700' },
];

export const PRIORITY_LEVELS = [
  { id: 'low', name: 'Low', color: 'bg-gray-200 text-gray-700' },
  { id: 'medium', name: 'Medium', color: 'bg-yellow-200 text-yellow-800' },
  { id: 'high', name: 'High', color: 'bg-orange-200 text-orange-800' },
  { id: 'urgent', name: 'Urgent', color: 'bg-red-200 text-red-800' },
];
