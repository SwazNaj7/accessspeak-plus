import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { DISABILITY_PROFILES } from '../constants/disabilities';
import { DisabilityType, UserProfile, AccessibilityPreferences } from '../types';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';

export default function Onboarding() {
  const navigate = useNavigate();
  const { setUser, updatePreferences, setIsOnboarded } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    disabilities: [] as DisabilityType[],
    preferences: {
      fontSize: 'medium' as const,
      contrast: 'normal' as const,
      colorScheme: 'light' as const,
      readingSpeed: 'medium' as const,
      voiceNavigation: false,
      screenReader: false,
      hapticFeedback: true,
      simplifiedMode: false,
      animations: true,
      textToSpeech: false,
      speechToText: false,
    } as AccessibilityPreferences,
  });

  const totalSteps = 4;

  const handleDisabilityToggle = (disabilityId: DisabilityType) => {
    setFormData(prev => ({
      ...prev,
      disabilities: prev.disabilities.includes(disabilityId)
        ? prev.disabilities.filter(d => d !== disabilityId)
        : [...prev.disabilities, disabilityId]
    }));
  };

  const handlePreferenceChange = (key: keyof AccessibilityPreferences, value: any) => {
    setFormData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value
      }
    }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      completeOnboarding();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const completeOnboarding = () => {
    const user: UserProfile = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      disabilities: formData.disabilities,
      preferences: formData.preferences,
      emergencyContacts: [],
      createdAt: new Date(),
    };

    setUser(user);
    updatePreferences(formData.preferences);
    setIsOnboarded(true);
    navigate('/dashboard');
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return true;
      case 2:
        return formData.name.trim() !== '' && formData.email.trim() !== '';
      case 3:
        return formData.disabilities.length > 0;
      case 4:
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-accent-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {step} of {totalSteps}
            </span>
            <span className="text-sm font-medium text-primary-600">
              {Math.round((step / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500"
              style={{ width: `${(step / totalSteps) * 100}%` }}
              role="progressbar"
              aria-valuenow={step}
              aria-valuemin={1}
              aria-valuemax={totalSteps}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="card animate-slide-up">
          {step === 1 && (
            <div className="text-center">
              <div className="text-6xl mb-6">👋</div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Welcome to AccessAll!
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Let's personalize your experience to meet your unique needs
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="p-6 bg-primary-50 rounded-lg border-2 border-primary-200">
                  <div className="text-3xl mb-3">🎯</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Personalized</h3>
                  <p className="text-sm text-gray-600">
                    Tailored features based on your accessibility needs
                  </p>
                </div>
                <div className="p-6 bg-accent-50 rounded-lg border-2 border-accent-200">
                  <div className="text-3xl mb-3">🤝</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Community</h3>
                  <p className="text-sm text-gray-600">
                    Connect with others and share experiences
                  </p>
                </div>
                <div className="p-6 bg-purple-50 rounded-lg border-2 border-purple-200">
                  <div className="text-3xl mb-3">🚀</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Empowering</h3>
                  <p className="text-sm text-gray-600">
                    Tools to help you navigate the world independently
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Let's get to know you</h2>
              <p className="text-gray-600 mb-8">Tell us a bit about yourself</p>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="input text-lg"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    aria-required="true"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="input text-lg"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    aria-required="true"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Select your accessibility needs
              </h2>
              <p className="text-gray-600 mb-8">
                Choose one or more that apply to you. This helps us customize your experience.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                {DISABILITY_PROFILES.map((profile) => {
                  const isSelected = formData.disabilities.includes(profile.id);
                  return (
                    <button
                      key={profile.id}
                      onClick={() => handleDisabilityToggle(profile.id)}
                      className={`
                        text-left p-6 rounded-xl border-3 transition-all duration-200
                        ${isSelected
                          ? 'border-primary-500 bg-primary-50 shadow-lg scale-105'
                          : 'border-gray-200 bg-white hover:border-primary-300 hover:shadow-md'
                        }
                      `}
                      aria-pressed={isSelected}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="text-4xl">{profile.icon}</div>
                        {isSelected && (
                          <div className="bg-primary-500 text-white rounded-full p-1">
                            <Check className="w-5 h-5" />
                          </div>
                        )}
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2">
                        {profile.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {profile.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {profile.features.slice(0, 3).map((feature, idx) => (
                          <span
                            key={idx}
                            className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Accessibility Preferences
              </h2>
              <p className="text-gray-600 mb-8">
                Customize your experience (you can change these anytime)
              </p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Text Size
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {['small', 'medium', 'large', 'extra-large'].map((size) => (
                      <button
                        key={size}
                        onClick={() => handlePreferenceChange('fontSize', size)}
                        className={`
                          p-4 rounded-lg border-2 transition-all
                          ${formData.preferences.fontSize === size
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 bg-white hover:border-primary-300'
                          }
                        `}
                      >
                        <div className="font-semibold capitalize">{size}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Contrast
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['normal', 'high', 'low'].map((contrast) => (
                      <button
                        key={contrast}
                        onClick={() => handlePreferenceChange('contrast', contrast)}
                        className={`
                          p-4 rounded-lg border-2 transition-all
                          ${formData.preferences.contrast === contrast
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 bg-white hover:border-primary-300'
                          }
                        `}
                      >
                        <div className="font-semibold capitalize">{contrast}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { key: 'textToSpeech', label: 'Text-to-Speech', icon: '🔊' },
                    { key: 'speechToText', label: 'Speech-to-Text', icon: '🎤' },
                    { key: 'voiceNavigation', label: 'Voice Navigation', icon: '🗣️' },
                    { key: 'hapticFeedback', label: 'Haptic Feedback', icon: '📳' },
                  ].map(({ key, label, icon }) => (
                    <button
                      key={key}
                      onClick={() => handlePreferenceChange(key as keyof AccessibilityPreferences, !formData.preferences[key as keyof AccessibilityPreferences])}
                      className={`
                        p-4 rounded-lg border-2 transition-all text-left
                        ${formData.preferences[key as keyof AccessibilityPreferences]
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 bg-white hover:border-primary-300'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{icon}</span>
                        <span className="font-semibold">{label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className="btn btn-secondary flex items-center gap-2 disabled:opacity-0"
            aria-label="Go back"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="btn btn-primary flex items-center gap-2"
            aria-label={step === totalSteps ? 'Complete setup' : 'Continue'}
          >
            {step === totalSteps ? 'Get Started' : 'Continue'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
