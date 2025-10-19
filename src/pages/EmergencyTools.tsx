import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  Phone,
  MapPin,
  AlertCircle,
  Plus,
  Edit2,
  Trash2,
  FileText,
  Share2,
} from 'lucide-react';

export default function EmergencyTools() {
  const navigate = useNavigate();
  const { user } = useApp();
  const [showMedicalInfo, setShowMedicalInfo] = useState(false);

  const emergencyNumbers = [
    { id: '1', name: 'Emergency Services', number: '911', icon: '🚨', color: 'bg-red-500' },
    { id: '2', name: 'Crisis Hotline', number: '988', icon: '💙', color: 'bg-blue-500' },
    { id: '3', name: 'Poison Control', number: '1-800-222-1222', icon: '☎️', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 pb-20 lg:pb-8">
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
                <h1 className="text-2xl font-bold text-gray-900">Emergency Tools</h1>
                <p className="text-sm text-gray-600">Quick access to emergency services</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Emergency Numbers */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Emergency Numbers</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {emergencyNumbers.map((item) => (
              <button
                key={item.id}
                onClick={() => window.open(`tel:${item.number}`)}
                className={`card ${item.color} text-white hover:scale-105 transition-transform`}
              >
                <div className="text-5xl mb-3">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                <p className="text-2xl font-bold">{item.number}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Emergency Contacts */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Emergency Contacts</h2>
            <button className="btn btn-primary flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add Contact
            </button>
          </div>

          {user?.emergencyContacts && user.emergencyContacts.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-4">
              {user.emergencyContacts.map((contact) => (
                <div key={contact.id} className="card">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{contact.name}</h3>
                      <p className="text-sm text-gray-600">{contact.relationship}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <p className="text-gray-700 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {contact.phone}
                    </p>
                    {contact.email && (
                      <p className="text-gray-700 text-sm">{contact.email}</p>
                    )}
                  </div>

                  <button
                    onClick={() => window.open(`tel:${contact.phone}`)}
                    className="btn btn-emergency w-full"
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📞</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No emergency contacts yet
              </h3>
              <p className="text-gray-600 mb-6">
                Add trusted contacts who can be reached in case of emergency
              </p>
              <button className="btn btn-primary">
                <Plus className="w-5 h-5 mr-2" />
                Add Your First Contact
              </button>
            </div>
          )}
        </section>

        {/* Medical Information Card */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Medical Information</h2>
          <div className="card bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-blue-500 p-3 rounded-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Emergency Medical Card</h3>
                  <p className="text-sm text-gray-600">For first responders</p>
                </div>
              </div>
              <button
                onClick={() => setShowMedicalInfo(!showMedicalInfo)}
                className="btn btn-secondary text-sm"
              >
                {showMedicalInfo ? 'Hide' : 'Show'}
              </button>
            </div>

            {showMedicalInfo && (
              <div className="bg-white rounded-lg p-6 space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Personal Information</h4>
                  <p className="text-gray-700">Name: {user?.name}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Disabilities</h4>
                  <div className="flex flex-wrap gap-2">
                    {user?.disabilities.map((d) => (
                      <span
                        key={d}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                {user?.medicalInfo && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Additional Medical Information</h4>
                    <p className="text-gray-700">{user.medicalInfo}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button className="btn btn-primary flex-1">
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                  <button className="btn btn-secondary flex-1">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <button className="card text-left hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-red-100 p-4 rounded-lg">
                  <MapPin className="w-8 h-8 text-red-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Share My Location</h3>
                  <p className="text-sm text-gray-600">Send current location to emergency contacts</p>
                </div>
              </div>
            </button>

            <button className="card text-left hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-4 rounded-lg">
                  <AlertCircle className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Alert Contacts</h3>
                  <p className="text-sm text-gray-600">Notify all emergency contacts immediately</p>
                </div>
              </div>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
