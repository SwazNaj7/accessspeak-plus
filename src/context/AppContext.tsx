import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile, AccessibilityPreferences, Task } from '../types';

interface AppContextType {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  preferences: AccessibilityPreferences;
  updatePreferences: (preferences: Partial<AccessibilityPreferences>) => void;
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  isOnboarded: boolean;
  setIsOnboarded: (value: boolean) => void;
  fontSize: number;
  speakText: (text: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const defaultPreferences: AccessibilityPreferences = {
  fontSize: 'medium',
  contrast: 'normal',
  colorScheme: 'light',
  readingSpeed: 'medium',
  voiceNavigation: false,
  screenReader: false,
  hapticFeedback: true,
  simplifiedMode: false,
  animations: true,
  textToSpeech: false,
  speechToText: false,
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUserState] = useState<UserProfile | null>(null);
  const [preferences, setPreferences] = useState<AccessibilityPreferences>(defaultPreferences);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isOnboarded, setIsOnboardedState] = useState(false);
  const [speechSynthesis, setSpeechSynthesis] = useState<SpeechSynthesis | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedPreferences = localStorage.getItem('preferences');
    const savedTasks = localStorage.getItem('tasks');
    const savedOnboarded = localStorage.getItem('isOnboarded');

    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUserState(parsedUser);
    }

    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences));
    }

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    if (savedOnboarded) {
      setIsOnboardedState(JSON.parse(savedOnboarded));
    }

    // Initialize speech synthesis
    if ('speechSynthesis' in window) {
      setSpeechSynthesis(window.speechSynthesis);
    }
  }, []);

  const setUser = (newUser: UserProfile | null) => {
    setUserState(newUser);
    if (newUser) {
      localStorage.setItem('user', JSON.stringify(newUser));
      setPreferences(newUser.preferences);
    } else {
      localStorage.removeItem('user');
    }
  };

  const updatePreferences = (newPreferences: Partial<AccessibilityPreferences>) => {
    const updated = { ...preferences, ...newPreferences };
    setPreferences(updated);
    localStorage.setItem('preferences', JSON.stringify(updated));
    
    if (user) {
      const updatedUser = { ...user, preferences: updated };
      setUser(updatedUser);
    }
  };

  const addTask = (taskData: Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      userId: user?.id || 'guest',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, ...updates, updatedAt: new Date() } : task
    );
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const deleteTask = (id: string) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  const setIsOnboarded = (value: boolean) => {
    setIsOnboardedState(value);
    localStorage.setItem('isOnboarded', JSON.stringify(value));
  };

  const getFontSize = () => {
    const sizes = {
      small: 14,
      medium: 16,
      large: 20,
      'extra-large': 24,
    };
    return sizes[preferences.fontSize];
  };

  const speakText = (text: string) => {
    if (speechSynthesis && preferences.textToSpeech) {
      speechSynthesis.cancel(); // Cancel any ongoing speech
      const utterance = new SpeechSynthesisUtterance(text);
      
      const rate = preferences.readingSpeed === 'slow' ? 0.8 : 
                    preferences.readingSpeed === 'fast' ? 1.2 : 1.0;
      utterance.rate = rate;
      utterance.pitch = 1;
      utterance.volume = 1;
      
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        preferences,
        updatePreferences,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        isOnboarded,
        setIsOnboarded,
        fontSize: getFontSize(),
        speakText,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
