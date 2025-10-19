import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { DISABILITY_PROFILES } from '../constants/disabilities';
import {
  ArrowLeft,
  User,
  Palette,
  Accessibility,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Check,
} from 'lucide-react';

export default function Settings() {
  const navigate = useNavigate();
  const { user, preferences, updatePreferences, setUser, setIsOnboarded } = useApp();

  const handleLogout = () => {
    setUser(null);
    setIsOnboarded(false);
    navigate('/');
  };

  const toggleDisability = (disabilityId: string) => {
    if (!user) return;
    
    const disabilities = user.disabilities.includes(disabilityId as any)
      ? user.disabilities.filter(d => d !== disabilityId)
      : [...user.disabilities, disabilityId as any];
    
    setUser({ ...user, disabilities });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 pb-20 lg:pb-8">
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
              <p className="text-sm text-gray-600">Manage your preferences and account</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Section */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-6 h-6 text-primary-600" />
            Profile Information
          </h2>
          <div className="card">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  className="input"
                  value={user?.name || ''}
                  onChange={(e) => user && setUser({ ...user, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="input"
                  value={user?.email || ''}
                  onChange={(e) => user && setUser({ ...user, email: e.target.value })}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Accessibility Needs */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Accessibility className="w-6 h-6 text-primary-600" />
            Accessibility Needs
          </h2>
          <div className="card">
            <p className="text-gray-600 mb-4">
              Select the disabilities that apply to you. This helps us customize your experience.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {DISABILITY_PROFILES.map((profile) => {
                const isSelected = user?.disabilities.includes(profile.id);
                return (
                  <button
                    key={profile.id}
                    onClick={() => toggleDisability(profile.id)}
                    className={`
                      text-left p-4 rounded-lg border-2 transition-all
                      ${isSelected
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 bg-white hover:border-primary-300'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{profile.icon}</span>
                      {isSelected && (
                        <div className="bg-primary-500 text-white rounded-full p-1">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <h3 className="font-bold text-gray-900 text-sm">{profile.name}</h3>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Appearance & Display */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Palette className="w-6 h-6 text-primary-600" />
            Appearance & Display
          </h2>
          <div className="card space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Text Size
              </label>
              <div className="grid grid-cols-4 gap-2">
                {['small', 'medium', 'large', 'extra-large'].map((size) => (
                  <button
                    key={size}
                    onClick={() => updatePreferences({ fontSize: size as any })}
                    className={`
                      p-3 rounded-lg border-2 transition-all text-sm
                      ${preferences.fontSize === size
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
              <div className="grid grid-cols-3 gap-2">
                {['normal', 'high', 'low'].map((contrast) => (
                  <button
                    key={contrast}
                    onClick={() => updatePreferences({ contrast: contrast as any })}
                    className={`
                      p-3 rounded-lg border-2 transition-all
                      ${preferences.contrast === contrast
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

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Color Scheme
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['light', 'dark', 'auto'].map((scheme) => (
                  <button
                    key={scheme}
                    onClick={() => updatePreferences({ colorScheme: scheme as any })}
                    className={`
                      p-3 rounded-lg border-2 transition-all
                      ${preferences.colorScheme === scheme
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 bg-white hover:border-primary-300'
                      }
                    `}
                  >
                    <div className="font-semibold capitalize">{scheme}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Accessibility Features */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Accessibility className="w-6 h-6 text-primary-600" />
            Accessibility Features
          </h2>
          <div className="card space-y-4">
            {[
              { key: 'textToSpeech', label: 'Text-to-Speech', desc: 'Have text read aloud' },
              { key: 'speechToText', label: 'Speech-to-Text', desc: 'Convert speech to text' },
              { key: 'voiceNavigation', label: 'Voice Navigation', desc: 'Navigate using voice commands' },
              { key: 'hapticFeedback', label: 'Haptic Feedback', desc: 'Vibration for interactions' },
              { key: 'simplifiedMode', label: 'Simplified Mode', desc: 'Easier interface with fewer options' },
              { key: 'animations', label: 'Animations', desc: 'Enable smooth transitions' },
            ].map(({ key, label, desc }) => (
              <div
                key={key}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">{label}</h3>
                  <p className="text-sm text-gray-600">{desc}</p>
                </div>
                <button
                  onClick={() => 
                    updatePreferences({ 
                      [key]: !preferences[key as keyof typeof preferences] 
                    })
                  }
                  className={`
                    w-12 h-6 rounded-full transition-all relative
                    ${preferences[key as keyof typeof preferences]
                      ? 'bg-primary-500'
                      : 'bg-gray-300'
                    }
                  `}
                  aria-label={`Toggle ${label}`}
                >
                  <div
                    className={`
                      absolute top-1 w-4 h-4 bg-white rounded-full transition-all
                      ${preferences[key as keyof typeof preferences]
                        ? 'right-1'
                        : 'left-1'
                      }
                    `}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Reading Speed */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Reading Speed</h2>
          <div className="card">
            <div className="grid grid-cols-3 gap-3">
              {['slow', 'medium', 'fast'].map((speed) => (
                <button
                  key={speed}
                  onClick={() => updatePreferences({ readingSpeed: speed as any })}
                  className={`
                    p-4 rounded-lg border-2 transition-all
                    ${preferences.readingSpeed === speed
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 bg-white hover:border-primary-300'
                    }
                  `}
                >
                  <div className="font-semibold capitalize">{speed}</div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Other Settings */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Other Settings</h2>
          <div className="card space-y-2">
            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">Notifications</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">Privacy & Security</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">Help & Support</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </section>

        {/* Logout */}
        <section>
          <button
            onClick={handleLogout}
            className="card w-full text-left hover:bg-red-50 transition-colors border-2 border-red-200"
          >
            <div className="flex items-center gap-3 text-red-600">
              <LogOut className="w-5 h-5" />
              <span className="font-semibold">Logout</span>
            </div>
          </button>
        </section>
      </main>
    </div>
  );
}
