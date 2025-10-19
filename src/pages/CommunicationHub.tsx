import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  ArrowLeft,
  Mic,
  Volume2,
  Video,
  BookMarked,
  Plus,
  Play,
  Pause,
  Save,
  Download,
  Settings,
  Languages,
} from 'lucide-react';

export default function CommunicationHub() {
  const navigate = useNavigate();
  const { preferences, updatePreferences, speakText } = useApp();
  const [activeTab, setActiveTab] = useState<'translator' | 'tts' | 'stt' | 'phrases'>('translator');
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [savedPhrases] = useState([
    { id: '1', text: 'Hello, how can I help you?', category: 'Greetings', usageCount: 15 },
    { id: '2', text: 'I need assistance, please.', category: 'Requests', usageCount: 8 },
    { id: '3', text: 'Thank you very much!', category: 'Gratitude', usageCount: 12 },
    { id: '4', text: 'Where is the accessible entrance?', category: 'Navigation', usageCount: 6 },
    { id: '5', text: 'Can you please speak slower?', category: 'Communication', usageCount: 4 },
  ]);

  const handleTextToSpeech = () => {
    if (inputText.trim()) {
      setIsSpeaking(true);
      speakText(inputText);
      setTimeout(() => setIsSpeaking(false), 2000);
    }
  };

  const handleSpeechToText = () => {
    setIsListening(!isListening);
    
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };
      
      if (!isListening) {
        recognition.start();
      } else {
        recognition.stop();
      }
    } else {
      alert('Speech recognition is not supported in your browser.');
    }
  };

  const handleSignLanguageTranslation = () => {
    // Simulated translation
    if (inputText.trim()) {
      setOutputText(`Sign language translation: [Animated signs for: "${inputText}"]`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-20 lg:pb-8">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Back to dashboard"
              >
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Communication Hub</h1>
                <p className="text-sm text-gray-600">
                  Translate, communicate, and connect
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate('/settings')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveTab('translator')}
            className={`
              px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-2
              ${activeTab === 'translator'
                ? 'bg-purple-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <Video className="w-5 h-5" />
            Sign Language
          </button>
          <button
            onClick={() => setActiveTab('tts')}
            className={`
              px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-2
              ${activeTab === 'tts'
                ? 'bg-purple-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <Volume2 className="w-5 h-5" />
            Text-to-Speech
          </button>
          <button
            onClick={() => setActiveTab('stt')}
            className={`
              px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-2
              ${activeTab === 'stt'
                ? 'bg-purple-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <Mic className="w-5 h-5" />
            Speech-to-Text
          </button>
          <button
            onClick={() => setActiveTab('phrases')}
            className={`
              px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all flex items-center gap-2
              ${activeTab === 'phrases'
                ? 'bg-purple-500 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <BookMarked className="w-5 h-5" />
            Saved Phrases
          </button>
        </div>

        {/* Sign Language Translator */}
        {activeTab === 'translator' && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Sign Language Translator</h2>
              <p className="text-gray-600 mb-6">
                Convert text to sign language animations or translate sign language videos to text
              </p>

              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Input Text
                  </label>
                  <textarea
                    className="input min-h-[150px] text-lg"
                    placeholder="Type your message here..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                  />
                  <button
                    onClick={handleSignLanguageTranslation}
                    className="btn btn-primary w-full mt-4"
                  >
                    <Languages className="w-5 h-5 mr-2" />
                    Translate to Sign Language
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Sign Language Output
                  </label>
                  <div className="bg-gray-100 rounded-lg p-6 min-h-[150px] flex items-center justify-center border-2 border-dashed border-gray-300">
                    {outputText ? (
                      <p className="text-gray-700 text-center">{outputText}</p>
                    ) : (
                      <div className="text-center text-gray-400">
                        <Video className="w-12 h-12 mx-auto mb-2" />
                        <p>Sign language animation will appear here</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <h3 className="text-lg font-bold mb-2">📹 Video Sign Language Recognition</h3>
              <p className="mb-4 opacity-90">
                Use your camera to translate sign language in real-time
              </p>
              <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                <Video className="w-5 h-5 inline mr-2" />
                Open Camera
              </button>
            </div>
          </div>
        )}

        {/* Text-to-Speech */}
        {activeTab === 'tts' && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Text-to-Speech</h2>
              <p className="text-gray-600 mb-6">
                Convert written text to natural-sounding speech
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Enter Text
                  </label>
                  <textarea
                    className="input min-h-[200px] text-lg"
                    placeholder="Type or paste text to be spoken..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Reading Speed
                    </label>
                    <select
                      className="input"
                      value={preferences.readingSpeed}
                      onChange={(e) => updatePreferences({ readingSpeed: e.target.value as any })}
                    >
                      <option value="slow">Slow</option>
                      <option value="medium">Medium</option>
                      <option value="fast">Fast</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Voice
                    </label>
                    <select className="input">
                      <option>Default</option>
                      <option>Male Voice</option>
                      <option>Female Voice</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Language
                    </label>
                    <select className="input">
                      <option>English (US)</option>
                      <option>English (UK)</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleTextToSpeech}
                    disabled={!inputText.trim()}
                    className={`
                      btn flex-1 flex items-center justify-center gap-2
                      ${isSpeaking ? 'bg-green-500 text-white' : 'btn-primary'}
                    `}
                  >
                    {isSpeaking ? (
                      <>
                        <Pause className="w-5 h-5" />
                        Speaking...
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5" />
                        Speak Text
                      </>
                    )}
                  </button>
                  
                  <button
                    disabled={!inputText.trim()}
                    className="btn btn-secondary flex items-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    Save
                  </button>
                  
                  <button
                    disabled={!inputText.trim()}
                    className="btn btn-secondary flex items-center gap-2"
                  >
                    <Download className="w-5 h-5" />
                    Export
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Speech-to-Text */}
        {activeTab === 'stt' && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Speech-to-Text</h2>
              <p className="text-gray-600 mb-6">
                Convert spoken words to written text with real-time transcription
              </p>

              <div className="text-center py-12">
                <button
                  onClick={handleSpeechToText}
                  className={`
                    w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 mx-auto mb-6
                    ${isListening
                      ? 'bg-red-500 hover:bg-red-600 animate-pulse shadow-2xl'
                      : 'bg-primary-500 hover:bg-primary-600 shadow-lg'
                    }
                  `}
                  aria-label={isListening ? 'Stop listening' : 'Start listening'}
                >
                  <Mic className="w-16 h-16 text-white" />
                </button>
                
                <p className="text-lg font-semibold text-gray-900 mb-2">
                  {isListening ? '🎤 Listening...' : 'Click to start speaking'}
                </p>
                <p className="text-sm text-gray-600">
                  {isListening ? 'Speak clearly into your microphone' : 'Your speech will be converted to text'}
                </p>
              </div>

              {inputText && (
                <div className="mt-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Transcribed Text
                  </label>
                  <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
                    <p className="text-lg text-gray-900">{inputText}</p>
                  </div>
                  
                  <div className="flex gap-3 mt-4">
                    <button className="btn btn-primary flex-1">
                      <Save className="w-5 h-5 mr-2" />
                      Save Transcription
                    </button>
                    <button className="btn btn-secondary">
                      <Download className="w-5 h-5 mr-2" />
                      Export
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Saved Phrases */}
        {activeTab === 'phrases' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Saved Phrases</h2>
                <p className="text-gray-600">Quick access to frequently used phrases</p>
              </div>
              <button className="btn btn-primary flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add Phrase
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {savedPhrases.map((phrase) => (
                <div key={phrase.id} className="card hover:shadow-xl transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full font-semibold">
                      {phrase.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      Used {phrase.usageCount} times
                    </span>
                  </div>
                  
                  <p className="text-lg text-gray-900 mb-4 font-medium">
                    "{phrase.text}"
                  </p>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => speakText(phrase.text)}
                      className="btn btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
                    >
                      <Volume2 className="w-4 h-4" />
                      Speak
                    </button>
                    <button className="btn btn-secondary text-sm">
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
