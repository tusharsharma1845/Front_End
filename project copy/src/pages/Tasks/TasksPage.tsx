import React, { useState, useMemo } from 'react';
import {
  Plus,
  Filter,
  Search,
  Play,
  Pause,
  Clock,
  Calendar,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { DUMMY_TASKS, DUMMY_PROJECTS, Task } from '../../data/dummyData';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import Select from '../../components/UI/Select';
import CreateTaskModal from './CreateTaskModal';
import UpdateTaskModal from './UpdateTaskModal';

const TasksPage: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [tasks, setTasks] = useState(DUMMY_TASKS);

  const userTasks = useMemo(() => {
    return user?.role === 'manager'
      ? tasks
      : tasks.filter((t) => t.assignedTo === user?.id);
  }, [tasks, user]);

  const filteredTasks = useMemo(() => {
    let filtered = userTasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
      const matchesProject = projectFilter === 'all' || task.projectId === projectFilter;
      return matchesSearch && matchesStatus && matchesProject;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'dueDate') {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      return 0;
    });

    return filtered;
  }, [userTasks, searchTerm, statusFilter, projectFilter, sortBy]);

  const handleTimerToggle = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === taskId) {
          if (task.isRunning) {
            const now = Date.now();
            const minutesElapsed = task.lastStartTime
              ? Math.floor((now - task.lastStartTime) / 60000)
              : 0;
            showToast('info', 'Timer stopped', `Added ${minutesElapsed} minutes`);
            return {
              ...task,
              isRunning: false,
              timeSpent: task.timeSpent + minutesElapsed,
              lastStartTime: undefined,
            };
          } else {
            showToast('success', 'Timer started', 'Task timer running');
            return {
              ...task,
              isRunning: true,
              lastStartTime: Date.now(),
            };
          }
        }
        return task;
      })
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
    showToast('success', 'Task deleted', 'Task has been removed successfully');
  };

  const formatTime = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100 dark:bg-red-900/50 dark:text-red-300';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/50 dark:text-yellow-300';
      case 'low':
        return 'text-green-600 bg-green-100 dark:bg-green-900/50 dark:text-green-300';
      default:
        return 'text-gray-600 bg-gray-100 dark:bg-gray-700/50 dark:text-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo':
        return 'text-gray-600 bg-gray-100 dark:bg-gray-700/50 dark:text-gray-300';
      case 'in-progress':
        return 'text-blue-600 bg-blue-100 dark:bg-blue-900/50 dark:text-blue-300';
      case 'completed':
        return 'text-green-600 bg-green-100 dark:bg-green-900/50 dark:text-green-300';
      default:
        return '';
    }
  };

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
  ];

  const projectOptions = [
    { value: 'all', label: 'All Projects' },
    ...DUMMY_PROJECTS.map((p) => ({ value: p.id, label: p.name })),
  ];

  const sortOptions = [
    { value: 'dueDate', label: 'Due Date' },
    { value: 'priority', label: 'Priority' },
  ];

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Tasks</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Manage and track your tasks efficiently
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowCreateModal(true)} className="flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          Create Task
        </Button>
      </div>

      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Input
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<Search className="w-4 h-4 text-gray-400" />}
            className="w-full"
          />
          <Select options={statusOptions} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} />
          <Select options={projectOptions} value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)} />
          <Select options={sortOptions} value={sortBy} onChange={(e) => setSortBy(e.target.value)} />
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {filteredTasks.map((task) => {
          const project = DUMMY_PROJECTS.find((p) => p.id === task.projectId);
          return (
            <Card key={task.id} className="hover:shadow-lg transition-shadow duration-200 p-4">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                      {task.title}
                    </h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor(task.status)}`}>
                      {task.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">{task.description}</p>
                  <div className="flex flex-wrap text-xs text-gray-500 dark:text-gray-400 gap-2 sm:gap-4">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      Due: {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                    <span>Project: {project?.name}</span>
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {formatTime(task.timeSpent)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 w-full sm:w-auto">
                  <Button
                    size="sm"
                    variant={task.isRunning ? 'danger' : 'secondary'}
                    onClick={() => handleTimerToggle(task.id)}
                    className="flex items-center w-full sm:w-auto"
                  >
                    {task.isRunning ? (
                      <>
                        <Pause className="w-3 h-3 mr-1" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 mr-1" />
                        Start
                      </>
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setSelectedTask(task)}
                    className="flex items-center w-full sm:w-auto"
                  >
                    🔄 Update
                  </Button>
                  {user?.role === 'manager' && (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDeleteTask(task.id)}
                      className="flex items-center w-full sm:w-auto"
                    >
                      🗑️ Delete
                    </Button>
                  )}
                  {task.isRunning && (
                    <div className="flex items-center text-xs text-green-600 dark:text-green-400">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1" />
                      Running
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredTasks.length === 0 && (
        <Card className="p-6 text-center">
          <div className="py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <Clock className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No tasks found</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
              {searchTerm || statusFilter !== 'all' || projectFilter !== 'all'
                ? 'Try adjusting your filters or sorting to see more tasks.'
                : 'Get started by creating your first task.'}
            </p>
            <Button variant="primary" onClick={() => setShowCreateModal(true)}>
              Create Task
            </Button>
          </div>
        </Card>
      )}

      {showCreateModal && (
        <CreateTaskModal
          onClose={() => setShowCreateModal(false)}
          onTaskCreated={(newTask) => {
            setTasks((prev) => [...prev, newTask]);
            showToast('success', 'Task created', 'New task has been added successfully');
          }}
        />
      )}

      {selectedTask && (
        <UpdateTaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onTaskUpdated={(updatedTask) => {
            setTasks((prev) =>
              prev.map((t) =>
                t.id === updatedTask.id ? { ...t, ...updatedTask } : t
              )
            );
            showToast('success', 'Task updated', 'Changes saved successfully');
          }}
        />
      )}
    </div>
  );
};

export default TasksPage;
