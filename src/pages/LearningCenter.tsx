import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  GraduationCap,
  Play,
  BookOpen,
  Award,
  TrendingUp,
  Clock,
  Star,
} from 'lucide-react';

export default function LearningCenter() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Courses', icon: BookOpen },
    { id: 'sign-language', name: 'Sign Language', icon: GraduationCap },
    { id: 'daily-skills', name: 'Daily Skills', icon: Star },
    { id: 'technology', name: 'Technology', icon: TrendingUp },
  ];

  const courses = [
    {
      id: '1',
      title: 'Sign Language Basics',
      description: 'Learn essential sign language for everyday communication',
      category: 'sign-language',
      duration: '4 weeks',
      lessons: 16,
      progress: 45,
      difficulty: 'Beginner',
      color: 'bg-blue-500',
    },
    {
      id: '2',
      title: 'Advanced Sign Language',
      description: 'Master complex conversations and expressions',
      category: 'sign-language',
      duration: '6 weeks',
      lessons: 24,
      progress: 12,
      difficulty: 'Advanced',
      color: 'bg-purple-500',
    },
    {
      id: '3',
      title: 'Navigating Public Spaces',
      description: 'Tips and techniques for accessible travel',
      category: 'daily-skills',
      duration: '2 weeks',
      lessons: 8,
      progress: 75,
      difficulty: 'Beginner',
      color: 'bg-green-500',
    },
    {
      id: '4',
      title: 'Assistive Technology Guide',
      description: 'Explore tools and apps that enhance independence',
      category: 'technology',
      duration: '3 weeks',
      lessons: 12,
      progress: 0,
      difficulty: 'Intermediate',
      color: 'bg-yellow-500',
    },
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(c => c.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50 pb-20 lg:pb-8">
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
                <h1 className="text-2xl font-bold text-gray-900">Learning Center</h1>
                <p className="text-sm text-gray-600">Expand your skills and knowledge</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <GraduationCap className="w-8 h-8" />
              <span className="text-3xl font-bold">8</span>
            </div>
            <p className="text-sm opacity-90">Courses Enrolled</p>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <Award className="w-8 h-8" />
              <span className="text-3xl font-bold">3</span>
            </div>
            <p className="text-sm opacity-90">Certificates Earned</p>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8" />
              <span className="text-3xl font-bold">42%</span>
            </div>
            <p className="text-sm opacity-90">Average Progress</p>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Categories</h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2
                  ${selectedCategory === category.id
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                  }
                `}
              >
                <category.icon className="w-5 h-5" />
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredCourses.map((course) => (
            <div key={course.id} className="card hover:shadow-xl transition-all">
              <div className={`${course.color} h-3 -mt-6 -mx-6 mb-4 rounded-t-xl`}></div>
              
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full font-semibold">
                  {course.difficulty}
                </span>
              </div>

              <p className="text-gray-600 mb-4">{course.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  {course.lessons} lessons
                </div>
              </div>

              {course.progress > 0 && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-semibold text-primary-600">{course.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${course.color} transition-all duration-500`}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <button className="btn btn-primary w-full flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                {course.progress > 0 ? 'Continue Learning' : 'Start Course'}
              </button>
            </div>
          ))}
        </div>

        {/* Featured Section */}
        <div className="card mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">🎓 Earn Certificates</h2>
              <p className="mb-4 opacity-90">
                Complete courses and earn verified certificates to showcase your skills
              </p>
              <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                View My Certificates
              </button>
            </div>
            <Award className="w-24 h-24 opacity-20 hidden lg:block" />
          </div>
        </div>
      </main>
    </div>
  );
}
