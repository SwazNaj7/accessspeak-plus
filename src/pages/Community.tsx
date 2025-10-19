import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MessageSquare,
  ThumbsUp,
  Pin,
  Plus,
  Calendar,
  Users,
  BookOpen,
  Heart,
  CheckCircle,
} from 'lucide-react';

export default function Community() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'discussions' | 'events' | 'resources'>('discussions');

  const discussions = [
    {
      id: '1',
      title: 'Best accessible restaurants in downtown',
      content: 'Looking for recommendations for wheelchair-accessible restaurants with good parking...',
      author: 'Sarah M.',
      avatar: '👩',
      category: 'discussion',
      disabilityTags: ['mobility'],
      replies: 12,
      likes: 24,
      isPinned: true,
      createdAt: '2 hours ago',
    },
    {
      id: '2',
      title: 'Tips for first-time hearing aid users',
      content: 'Just got my first hearing aids and would love some advice from experienced users...',
      author: 'Michael K.',
      avatar: '👨',
      category: 'question',
      disabilityTags: ['hearing'],
      replies: 8,
      likes: 15,
      isExpertVerified: true,
      createdAt: '5 hours ago',
    },
    {
      id: '3',
      title: 'Successfully completed marathon with prosthetic!',
      content: 'After months of training, I finally finished my first marathon. Never give up on your dreams! 🎉',
      author: 'James R.',
      avatar: '🏃',
      category: 'success-story',
      disabilityTags: ['mobility'],
      replies: 45,
      likes: 234,
      createdAt: '1 day ago',
    },
  ];

  const events = [
    {
      id: '1',
      title: 'Accessibility Technology Expo',
      date: 'Nov 15, 2025',
      time: '10:00 AM - 4:00 PM',
      location: 'Convention Center',
      type: 'In-person',
      attendees: 156,
    },
    {
      id: '2',
      title: 'Sign Language Practice Group',
      date: 'Nov 20, 2025',
      time: '6:00 PM - 8:00 PM',
      location: 'Virtual (Zoom)',
      type: 'Virtual',
      attendees: 43,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50 pb-20 lg:pb-8">
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Community</h1>
                <p className="text-sm text-gray-600">Connect, share, and support each other</p>
              </div>
            </div>

            <button className="btn btn-primary flex items-center gap-2">
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">New Post</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('discussions')}
            className={`
              px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-2
              ${activeTab === 'discussions'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <MessageSquare className="w-5 h-5" />
            Discussions
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`
              px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-2
              ${activeTab === 'events'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <Calendar className="w-5 h-5" />
            Events
          </button>
          <button
            onClick={() => setActiveTab('resources')}
            className={`
              px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-2
              ${activeTab === 'resources'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <BookOpen className="w-5 h-5" />
            Resources
          </button>
        </div>

        {/* Discussions Tab */}
        {activeTab === 'discussions' && (
          <div className="space-y-4">
            {discussions.map((post) => (
              <div key={post.id} className="card hover:shadow-xl transition-all">
                {post.isPinned && (
                  <div className="flex items-center gap-2 text-primary-600 mb-3 text-sm font-semibold">
                    <Pin className="w-4 h-4" />
                    Pinned Post
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="text-4xl">{post.avatar}</div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">
                          {post.title}
                          {post.isExpertVerified && (
                            <CheckCircle className="inline w-5 h-5 text-blue-500 ml-2" />
                          )}
                        </h3>
                        <p className="text-sm text-gray-600">
                          By {post.author} • {post.createdAt}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-700 mb-3">{post.content}</p>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex gap-2">
                        {post.disabilityTags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600 ml-auto">
                        <button className="flex items-center gap-1 hover:text-primary-600 transition-colors">
                          <ThumbsUp className="w-4 h-4" />
                          {post.likes}
                        </button>
                        <button className="flex items-center gap-1 hover:text-primary-600 transition-colors">
                          <MessageSquare className="w-4 h-4" />
                          {post.replies}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="card hover:shadow-xl transition-all">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-100 p-4 rounded-lg">
                    <Calendar className="w-8 h-8 text-primary-600" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <p>📅 {event.date} at {event.time}</p>
                      <p>📍 {event.location}</p>
                      <p className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {event.attendees} attendees
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <button className="btn btn-primary">
                        Register
                      </button>
                      <button className="btn btn-secondary">
                        Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Disability Rights Guide',
                description: 'Comprehensive guide to understanding your rights',
                icon: '📚',
                color: 'bg-blue-500',
              },
              {
                title: 'Financial Assistance Programs',
                description: 'Find funding and support for equipment and services',
                icon: '💰',
                color: 'bg-green-500',
              },
              {
                title: 'Healthcare Resources',
                description: 'Directory of accessible healthcare providers',
                icon: '🏥',
                color: 'bg-red-500',
              },
              {
                title: 'Employment Support',
                description: 'Job opportunities and workplace accommodations',
                icon: '💼',
                color: 'bg-purple-500',
              },
            ].map((resource, idx) => (
              <div key={idx} className="card hover:shadow-xl transition-all">
                <div className={`${resource.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-3xl`}>
                  {resource.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>
                <button className="btn btn-primary w-full">
                  View Resource
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Community Highlight */}
        <div className="card mt-8 bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">💙 Join Our Support Groups</h2>
              <p className="mb-4 opacity-90">
                Connect with people who understand your journey. Share experiences, get advice, and build friendships.
              </p>
              <button className="bg-white text-cyan-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                <Heart className="w-5 h-5 inline mr-2" />
                Find Your Group
              </button>
            </div>
            <Users className="w-24 h-24 opacity-20 hidden lg:block" />
          </div>
        </div>
      </main>
    </div>
  );
}
