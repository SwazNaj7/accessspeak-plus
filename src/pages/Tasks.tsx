import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TASK_CATEGORIES, PRIORITY_LEVELS } from '../constants/disabilities';
import { Task } from '../types';
import {
  Plus,
  ArrowLeft,
  Filter,
  Check,
  X,
  Trash2,
  Calendar,
  MapPin,
  AlertCircle,
  Clock,
  CheckCircle2,
} from 'lucide-react';

export default function Tasks() {
  const navigate = useNavigate();
  const { tasks, addTask, updateTask, deleteTask } = useApp();
  const [isCreating, setIsCreating] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all');
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: 'other' as Task['category'],
    priority: 'medium' as Task['priority'],
    status: 'pending' as Task['status'],
    location: '',
    dueDate: '',
  });

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  }).sort((a, b) => {
    // Sort by priority and date
    const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  const handleCreateTask = () => {
    if (newTask.title.trim() === '') return;

    addTask({
      ...newTask,
      dueDate: newTask.dueDate ? new Date(newTask.dueDate) : undefined,
    });

    // Reset form
    setNewTask({
      title: '',
      description: '',
      category: 'other',
      priority: 'medium',
      status: 'pending',
      location: '',
      dueDate: '',
    });
    setIsCreating(false);
  };

  const handleStatusChange = (taskId: string, status: Task['status']) => {
    updateTask(taskId, { status });
  };

  const getPriorityColor = (priority: Task['priority']) => {
    const colors = {
      low: 'bg-gray-200 text-gray-700 border-gray-300',
      medium: 'bg-yellow-200 text-yellow-800 border-yellow-300',
      high: 'bg-orange-200 text-orange-800 border-orange-300',
      urgent: 'bg-red-200 text-red-800 border-red-300',
    };
    return colors[priority];
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-600 animate-spin" style={{ animationDuration: '3s' }} />;
      case 'cancelled':
        return <X className="w-5 h-5 text-gray-400" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getCategoryDetails = (category: Task['category']) => {
    return TASK_CATEGORIES.find(c => c.id === category) || TASK_CATEGORIES[TASK_CATEGORIES.length - 1];
  };

  const taskStats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 pb-20 lg:pb-8">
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
                <h1 className="text-2xl font-bold text-gray-900">My Tasks & Requests</h1>
                <p className="text-sm text-gray-600">
                  Manage your assistance requests and activities
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCreating(true)}
              className="btn btn-primary flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">New Task</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="text-3xl font-bold mb-1">{taskStats.total}</div>
            <p className="text-sm opacity-90">Total Tasks</p>
          </div>
          <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
            <div className="text-3xl font-bold mb-1">{taskStats.pending}</div>
            <p className="text-sm opacity-90">Pending</p>
          </div>
          <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="text-3xl font-bold mb-1">{taskStats.inProgress}</div>
            <p className="text-sm opacity-90">In Progress</p>
          </div>
          <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="text-3xl font-bold mb-1">{taskStats.completed}</div>
            <p className="text-sm opacity-90">Completed</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex items-center gap-3 overflow-x-auto pb-2">
          <Filter className="w-5 h-5 text-gray-600 flex-shrink-0" />
          {['all', 'pending', 'in-progress', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as typeof filter)}
              className={`
                px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all
                ${filter === status
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              {status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
            </button>
          ))}
        </div>

        {/* Task Creation Modal */}
        {isCreating && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Create New Task</h2>
                  <button
                    onClick={() => setIsCreating(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label htmlFor="task-title" className="block text-sm font-semibold text-gray-700 mb-2">
                    Task Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="task-title"
                    className="input text-lg"
                    placeholder="E.g., Help with documentation pickup"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="task-desc" className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    id="task-desc"
                    className="input text-lg min-h-[100px]"
                    placeholder="Provide more details about this task..."
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Category
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {TASK_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setNewTask({ ...newTask, category: cat.id as Task['category'] })}
                          className={`
                            p-3 rounded-lg border-2 transition-all text-left
                            ${newTask.category === cat.id
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-200 bg-white hover:border-primary-300'
                            }
                          `}
                        >
                          <div className="text-2xl mb-1">{cat.icon}</div>
                          <div className="text-sm font-semibold">{cat.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Priority
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {PRIORITY_LEVELS.map((priority) => (
                        <button
                          key={priority.id}
                          onClick={() => setNewTask({ ...newTask, priority: priority.id as Task['priority'] })}
                          className={`
                            p-3 rounded-lg border-2 transition-all font-semibold
                            ${newTask.priority === priority.id
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-200 bg-white hover:border-primary-300'
                            }
                          `}
                        >
                          {priority.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="task-location" className="block text-sm font-semibold text-gray-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Location (Optional)
                  </label>
                  <input
                    type="text"
                    id="task-location"
                    className="input"
                    placeholder="Where is this task located?"
                    value={newTask.location}
                    onChange={(e) => setNewTask({ ...newTask, location: e.target.value })}
                  />
                </div>

                <div>
                  <label htmlFor="task-due" className="block text-sm font-semibold text-gray-700 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Due Date (Optional)
                  </label>
                  <input
                    type="datetime-local"
                    id="task-due"
                    className="input"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="p-6 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-3">
                <button
                  onClick={() => setIsCreating(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateTask}
                  disabled={newTask.title.trim() === ''}
                  className="btn btn-primary"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create Task
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No tasks found
              </h3>
              <p className="text-gray-600 mb-6">
                {filter === 'all' 
                  ? "You haven't created any tasks yet. Click 'New Task' to get started!"
                  : `No ${filter.replace('-', ' ')} tasks at the moment.`
                }
              </p>
              {filter === 'all' && (
                <button
                  onClick={() => setIsCreating(true)}
                  className="btn btn-primary"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Create Your First Task
                </button>
              )}
            </div>
          ) : (
            filteredTasks.map((task) => {
              const categoryDetails = getCategoryDetails(task.category);
              return (
                <div
                  key={task.id}
                  className="card hover:shadow-xl transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      {getStatusIcon(task.status)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">
                            {task.title}
                          </h3>
                          {task.description && (
                            <p className="text-gray-600 text-sm mb-2">
                              {task.description}
                            </p>
                          )}
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 whitespace-nowrap ${getPriorityColor(task.priority)}`}>
                          {task.priority.toUpperCase()}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-3">
                        <span className={`${categoryDetails.color} px-2 py-1 rounded-lg font-semibold`}>
                          {categoryDetails.icon} {categoryDetails.name}
                        </span>

                        {task.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {task.location}
                          </span>
                        )}

                        {task.dueDate && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(task.dueDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {task.status !== 'completed' && (
                          <>
                            {task.status === 'pending' && (
                              <button
                                onClick={() => handleStatusChange(task.id, 'in-progress')}
                                className="text-sm px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                              >
                                Start Task
                              </button>
                            )}
                            {task.status === 'in-progress' && (
                              <button
                                onClick={() => handleStatusChange(task.id, 'completed')}
                                className="text-sm px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center gap-1"
                              >
                                <Check className="w-4 h-4" />
                                Mark Complete
                              </button>
                            )}
                          </>
                        )}
                        
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="text-sm px-3 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors flex items-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
