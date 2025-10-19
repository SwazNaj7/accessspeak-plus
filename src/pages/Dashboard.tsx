import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { DISABILITY_PROFILES } from '../constants/disabilities';
import {
  Home,
  MessageSquare,
  Map,
  GraduationCap,
  Users,
  ClipboardList,
  AlertCircle,
  Settings,
  Menu,
  Bell,
  TrendingUp,
  Calendar,
  Heart,
  Navigation,
  Mic,
  Eye,
  Volume2,
} from 'lucide-react';
import { useState } from 'react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, tasks, preferences, speakText } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const pendingTasks = tasks.filter(t => t.status === 'pending' || t.status === 'in-progress');
  const urgentTasks = tasks.filter(t => t.priority === 'urgent' && t.status !== 'completed');

  // Get personalized features based on user's disabilities
  const getPersonalizedFeatures = () => {
    const features = [];
    
    if (user?.disabilities.includes('visual')) {
      features.push(
        { icon: Eye, title: 'Screen Reader', desc: 'Enhanced navigation', color: 'bg-blue-500', action: () => navigate('/settings') },
        { icon: Volume2, title: 'Text-to-Speech', desc: 'Hear content aloud', color: 'bg-blue-600', action: () => navigate('/communication') },
      );
    }

    if (user?.disabilities.includes('hearing')) {
      features.push(
        { icon: MessageSquare, title: 'Sign Language', desc: 'Video translator', color: 'bg-purple-500', action: () => navigate('/communication') },
        { icon: Mic, title: 'Speech-to-Text', desc: 'Live captions', color: 'bg-purple-600', action: () => navigate('/communication') },
      );
    }

    if (user?.disabilities.includes('mobility')) {
      features.push(
        { icon: Navigation, title: 'Accessible Routes', desc: 'Find wheelchair paths', color: 'bg-green-500', action: () => navigate('/map') },
        { icon: Mic, title: 'Voice Control', desc: 'Hands-free navigation', color: 'bg-green-600', action: () => navigate('/settings') },
      );
    }

    if (user?.disabilities.includes('cognitive')) {
      features.push(
        { icon: ClipboardList, title: 'Task Helper', desc: 'Organized reminders', color: 'bg-yellow-500', action: () => navigate('/tasks') },
        { icon: GraduationCap, title: 'Easy Learning', desc: 'Step-by-step guides', color: 'bg-yellow-600', action: () => navigate('/learning') },
      );
    }

    if (user?.disabilities.includes('speech')) {
      features.push(
        { icon: MessageSquare, title: 'Quick Phrases', desc: 'Saved messages', color: 'bg-pink-500', action: () => navigate('/communication') },
        { icon: Volume2, title: 'Voice Synthesis', desc: 'Speak for you', color: 'bg-pink-600', action: () => navigate('/communication') },
      );
    }

    // Always add these core features
    features.push(
      { icon: Map, title: 'Accessibility Map', desc: 'Find accessible places', color: 'bg-indigo-500', action: () => navigate('/map') },
      { icon: Users, title: 'Community', desc: 'Connect with others', color: 'bg-cyan-500', action: () => navigate('/community') },
    );

    return features;
  };

  const personalizedFeatures = getPersonalizedFeatures();

  const mainFeatures = [
    { icon: MessageSquare, title: 'Communication Hub', path: '/communication', color: 'bg-primary-500', desc: 'Translate & communicate' },
    { icon: Map, title: 'Accessibility Map', path: '/map', color: 'bg-green-500', desc: 'Find accessible locations' },
    { icon: GraduationCap, title: 'Learning Center', path: '/learning', color: 'bg-purple-500', desc: 'Learn new skills' },
    { icon: Users, title: 'Community', path: '/community', color: 'bg-blue-500', desc: 'Connect & share' },
    { icon: ClipboardList, title: 'My Tasks', path: '/tasks', color: 'bg-yellow-500', desc: 'Manage requests', badge: pendingTasks.length },
    { icon: Settings, title: 'Settings', path: '/settings', color: 'bg-gray-500', desc: 'Customize app' },
  ];

  const handleSpeak = (text: string) => {
    if (preferences.textToSpeech) {
      speakText(text);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
                aria-label="Toggle menu"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Welcome back, {user?.name?.split(' ')[0] || 'Friend'}! 👋
                </h1>
                <p className="text-sm text-gray-600">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
                aria-label="Notifications"
              >
                <Bell className="w-6 h-6 text-gray-600" />
                {urgentTasks.length > 0 && (
                  <span className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                )}
              </button>
              
              <button
                onClick={() => navigate('/emergency')}
                className="btn btn-emergency px-4 py-2 text-sm font-bold"
                aria-label="Emergency assistance"
              >
                <AlertCircle className="w-5 h-5" />
                <span className="hidden sm:inline">SOS</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Urgent Tasks Alert */}
        {urgentTasks.length > 0 && (
          <div className="mb-8 card bg-red-50 border-2 border-red-200 animate-pulse-soft">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-red-900 mb-1">
                  You have {urgentTasks.length} urgent task{urgentTasks.length > 1 ? 's' : ''}!
                </h3>
                <p className="text-sm text-red-700 mb-3">
                  These require your immediate attention
                </p>
                <button
                  onClick={() => navigate('/tasks')}
                  className="btn btn-emergency text-sm px-4 py-2"
                >
                  View Urgent Tasks
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Personalized Features Section */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Your Personalized Tools
            </h2>
            <button
              onClick={() => handleSpeak('Your personalized tools based on your accessibility needs')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Read aloud"
            >
              <Volume2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          
          <p className="text-gray-600 mb-6">
            Based on your profile: {user?.disabilities.map(d => 
              DISABILITY_PROFILES.find(p => p.id === d)?.name
            ).join(', ')}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {personalizedFeatures.map((feature, idx) => (
              <button
                key={idx}
                onClick={feature.action}
                className="card text-left hover:scale-105 transition-transform duration-200 group"
              >
                <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
              <div className="flex items-center justify-between mb-2">
                <ClipboardList className="w-8 h-8" />
                <span className="text-3xl font-bold">{pendingTasks.length}</span>
              </div>
              <p className="text-sm opacity-90">Pending Tasks</p>
            </div>

            <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-8 h-8" />
                <span className="text-3xl font-bold">
                  {tasks.filter(t => t.status === 'completed').length}
                </span>
              </div>
              <p className="text-sm opacity-90">Completed Tasks</p>
            </div>

            <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
              <div className="flex items-center justify-between mb-2">
                <Calendar className="w-8 h-8" />
                <span className="text-3xl font-bold">
                  {tasks.filter(t => t.dueDate).length}
                </span>
              </div>
              <p className="text-sm opacity-90">Scheduled Items</p>
            </div>

            <div className="card bg-gradient-to-br from-pink-500 to-pink-600 text-white">
              <div className="flex items-center justify-between mb-2">
                <Heart className="w-8 h-8" />
                <span className="text-3xl font-bold">New</span>
              </div>
              <p className="text-sm opacity-90">Updates Available</p>
            </div>
          </div>
        </section>

        {/* Main Features Grid */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Features</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainFeatures.map((feature) => (
              <button
                key={feature.path}
                onClick={() => navigate(feature.path)}
                className="card text-left hover:scale-105 transition-transform duration-200 relative group"
              >
                {feature.badge && feature.badge > 0 && (
                  <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    {feature.badge}
                  </span>
                )}
                <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Community Highlights */}
        <section className="mb-8">
          <div className="card bg-gradient-to-r from-accent-500 to-purple-600 text-white">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">Join Our Community! 🎉</h2>
                <p className="mb-4 opacity-90">
                  Connect with thousands of users, share experiences, and get support from experts and peers.
                </p>
                <button
                  onClick={() => navigate('/community')}
                  className="bg-white text-accent-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Explore Community
                </button>
              </div>
              <Users className="w-24 h-24 opacity-20 hidden lg:block" />
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/tasks')}
              className="card text-left hover:bg-primary-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="bg-primary-100 p-3 rounded-lg">
                  <ClipboardList className="w-6 h-6 text-primary-600" />
                </div>
                <span className="font-semibold text-gray-900">Create New Task</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/map')}
              className="card text-left hover:bg-green-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Map className="w-6 h-6 text-green-600" />
                </div>
                <span className="font-semibold text-gray-900">Find Locations</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/communication')}
              className="card text-left hover:bg-purple-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-purple-600" />
                </div>
                <span className="font-semibold text-gray-900">Start Communication</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/learning')}
              className="card text-left hover:bg-yellow-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-yellow-600" />
                </div>
                <span className="font-semibold text-gray-900">Learn Skills</span>
              </div>
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 px-4 py-3 z-40">
        <div className="flex items-center justify-around">
          {[
            { icon: Home, label: 'Home', path: '/dashboard' },
            { icon: ClipboardList, label: 'Tasks', path: '/tasks', badge: pendingTasks.length },
            { icon: MessageSquare, label: 'Chat', path: '/communication' },
            { icon: Map, label: 'Map', path: '/map' },
          ].map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-1 relative"
              aria-label={item.label}
            >
              <item.icon className="w-6 h-6 text-gray-600" />
              <span className="text-xs text-gray-600">{item.label}</span>
              {item.badge && item.badge > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
