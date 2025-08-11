import React, { useState } from 'react';
import { Users, Plus, UserPlus, CheckSquare, Clock } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { DUMMY_TEAMS, DUMMY_TASKS, DUMMY_PROJECTS } from '../../data/dummyData';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

type TabType = 'todo' | 'members' | 'tasks' | 'progress';

const TeamsPage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('todo');

  // Redirect if user is employee (this should be handled by routing, but adding as safety)
  if (user?.role === 'employee') {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Card className="text-center max-w-md">
          <div className="p-8">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Access Restricted
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Team management is only available for managers.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  const tabs = [
    { key: 'todo' as TabType, label: 'To-Do', icon: CheckSquare },
    { key: 'members' as TabType, label: 'Team Members', icon: Users },
    { key: 'tasks' as TabType, label: 'Tasks', icon: CheckSquare },
    { key: 'progress' as TabType, label: 'Progress', icon: Clock }
  ];

  const todoTasks = DUMMY_TASKS.filter(task => task.status === 'todo');
  const inProgressTasks = DUMMY_TASKS.filter(task => task.status === 'in-progress');
  const teamMembers = [
    { id: '1', name: 'John Manager', role: 'Manager', avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1' },
    { id: '2', name: 'Jane Employee', role: 'Employee', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'todo':
        return (
          <div className="space-y-4">
            {todoTasks.map(task => {
              const project = DUMMY_PROJECTS.find(p => p.id === task.projectId);
              return (
                <Card key={task.id}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{task.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{project?.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{task.description}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-gray-500">Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                      <div className={`mt-1 px-2 py-1 rounded-full text-xs font-medium ${
                        task.priority === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300' :
                        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                        'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                      }`}>
                        {task.priority}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        );

      case 'members':
        return (
          <div className="space-y-4">
            {teamMembers.map(member => (
              <Card key={member.id}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{member.name}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{member.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      View Profile
                    </Button>
                    <Button variant="secondary" size="sm">
                      <UserPlus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        );

      case 'tasks':
        return (
          <div className="space-y-4">
            {DUMMY_TASKS.map(task => {
              const project = DUMMY_PROJECTS.find(p => p.id === task.projectId);
              const assignee = teamMembers.find(m => m.id === task.assignedTo);
              
              return (
                <Card key={task.id}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-medium text-gray-900 dark:text-white">{task.title}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                          task.status === 'in-progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                        }`}>
                          {task.status.replace('-', ' ')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {project?.name} • Assigned to {assignee?.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">
                        {Math.floor(task.timeSpent / 60)}h {task.timeSpent % 60}m logged
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        );

      case 'progress':
        return (
          <div className="space-y-4">
            {inProgressTasks.map(task => {
              const project = DUMMY_PROJECTS.find(p => p.id === task.projectId);
              const assignee = teamMembers.find(m => m.id === task.assignedTo);
              
              return (
                <Card key={task.id}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white">{task.title}</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        {project?.name} • {assignee?.name}
                      </p>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: '65%' }}
                        />
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">65%</p>
                      <p className="text-xs text-gray-500">
                        {task.isRunning ? 'Running' : 'Paused'}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Teams</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your teams and track progress
          </p>
        </div>
        <Button variant="primary" className="flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Create Team
        </Button>
      </div>

      {/* Team Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Teams</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{DUMMY_TEAMS.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <UserPlus className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Team Members</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{teamMembers.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <CheckSquare className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Tasks</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{DUMMY_TASKS.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Card padding={false}>
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.key
                    ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {renderTabContent()}
        </div>
      </Card>
    </div>
  );
};

export default TeamsPage;