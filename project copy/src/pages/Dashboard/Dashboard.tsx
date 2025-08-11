import React, { useState, useMemo } from 'react';
import { 
  CheckSquare, 
  Clock, 
  Users, 
  TrendingUp,
  Play,
  Pause,
  BarChart3,
  Calendar,
  Award
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { DUMMY_TASKS, DUMMY_PROJECTS, DUMMY_TEAMS, getTasksByStatus, getTasksByUser } from '../../data/dummyData';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

type FilterType = 'all' | 'todo' | 'in-progress' | 'completed';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState<FilterType>('all');

  const userTasks = useMemo(() => {
    if (user?.role === 'manager') {
      return DUMMY_TASKS;
    }
    return getTasksByUser(user?.id || '');
  }, [user]);

  const filteredTasks = useMemo(() => {
    if (filter === 'all') return userTasks;
    return userTasks.filter(task => task.status === filter);
  }, [userTasks, filter]);

  const stats = useMemo(() => {
    const totalTasks = userTasks.length;
    const completedTasks = userTasks.filter(t => t.status === 'completed').length;
    const inProgressTasks = userTasks.filter(t => t.status === 'in-progress').length;
    const todoTasks = userTasks.filter(t => t.status === 'todo').length;
    const totalTimeSpent = userTasks.reduce((acc, task) => acc + task.timeSpent, 0);

    return {
      totalTasks,
      completedTasks,
      inProgressTasks,
      todoTasks,
      totalTimeSpent,
      completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
    };
  }, [userTasks]);

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const filterButtons = [
    { key: 'all' as FilterType, label: 'All Tasks', count: stats.totalTasks },
    { key: 'todo' as FilterType, label: 'To-Do', count: stats.todoTasks },
    { key: 'in-progress' as FilterType, label: 'In Progress', count: stats.inProgressTasks },
    { key: 'completed' as FilterType, label: 'Completed', count: stats.completedTasks }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Here's what's happening with your projects today.
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <CheckSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Tasks</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalTasks}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.completionRate}%</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Time Logged</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatTime(stats.totalTimeSpent)}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Projects</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{DUMMY_PROJECTS.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3">
        {filterButtons.map(button => (
          <Button
            key={button.key}
            variant={filter === button.key ? 'primary' : 'ghost'}
            onClick={() => setFilter(button.key)}
            className="flex items-center space-x-2"
          >
            <span>{button.label}</span>
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs">
              {button.count}
            </span>
          </Button>
        ))}
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tasks */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {filter === 'all' ? 'Recent Tasks' : `${filterButtons.find(b => b.key === filter)?.label}`}
            </h3>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>
          
          <div className="space-y-3">
            {filteredTasks.slice(0, 5).map(task => {
              const project = DUMMY_PROJECTS.find(p => p.id === task.projectId);
              const statusColors = {
                'todo': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
                'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
                'completed': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
              };

              return (
                <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 dark:text-white">{task.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{project?.name}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[task.status]}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                    <div className="flex items-center space-x-1">
                      {task.isRunning ? (
                        <Pause className="w-4 h-4 text-red-600" />
                      ) : (
                        <Play className="w-4 h-4 text-green-600" />
                      )}
                      <span className="text-xs text-gray-500">{formatTime(task.timeSpent)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Overview</h3>
          
          <div className="space-y-4">
            {/* Progress Bar */}
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Weekly Progress</span>
                <span className="font-medium text-gray-900 dark:text-white">{stats.completionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-600 to-red-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${stats.completionRate}%` }}
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <Button variant="secondary" size="sm" className="flex items-center justify-center">
                <BarChart3 className="w-4 h-4 mr-2" />
                Reports
              </Button>
              <Button variant="ghost" size="sm" className="flex items-center justify-center">
                <Calendar className="w-4 h-4 mr-2" />
                Calendar
              </Button>
            </div>

            {/* Manager-only features */}
            {user?.role === 'manager' && (
              <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Manager Tools</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Teams</span>
                    <span className="font-medium text-gray-900 dark:text-white">{DUMMY_TEAMS.length}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full flex items-center justify-center">
                    <Award className="w-4 h-4 mr-2" />
                    View Leaderboard
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;