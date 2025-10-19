import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Accessibility, Heart, Users } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();
  const { isOnboarded } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isOnboarded) {
        navigate('/dashboard');
      } else {
        navigate('/onboarding');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [isOnboarded, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-accent-500 to-purple-600 flex items-center justify-center p-4">
      <div className="text-center animate-fade-in">
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-white/30 rounded-full blur-xl animate-pulse-soft"></div>
            <div className="relative bg-white rounded-full p-6 shadow-2xl">
              <Accessibility className="w-16 h-16 text-primary-600" strokeWidth={2.5} />
            </div>
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
          AccessAll
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 font-medium">
          Empowering Accessibility for Everyone
        </p>

        <div className="flex items-center justify-center gap-8 text-white/80">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6" />
            <span className="text-sm font-medium">Inclusive</span>
          </div>
          <div className="w-px h-6 bg-white/40"></div>
          <div className="flex items-center gap-2">
            <Users className="w-6 h-6" />
            <span className="text-sm font-medium">Connected</span>
          </div>
          <div className="w-px h-6 bg-white/40"></div>
          <div className="flex items-center gap-2">
            <Accessibility className="w-6 h-6" />
            <span className="text-sm font-medium">Accessible</span>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
