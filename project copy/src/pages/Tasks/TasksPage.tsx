import React, { useState, useMemo } from 'react';
import { Plus, Search, Calendar } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { DUMMY_TASKS, DUMMY_PROJECTS, Task } from '../../data/dummyData';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import Select from '../../components/UI/Select';
import CreateTaskModal from './CreateTaskModal';
import UpdateTaskModal from './UpdateTaskModal';
import HoursWorkedModal from './HoursWorkedModal';

const TasksPage: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showHoursModal, setShowHoursModal] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [projectFilter, setProjectFilter] = useState('all');
  const [sortBy, setSortBy] = useState('status');
  const [tasks, setTasks] = useState(DUMMY_TASKS);
  const [activeTab, setActiveTab] = useState<'myTasks' | 'teamTasks'>('myTasks');

  const userTasks = useMemo(() => {
    return user?.role === 'manager'
      ? tasks
      : tasks.filter((t) => t.assignedTo === user?.id);
  }, [tasks, user]);

  const teamTasks = useMemo(() => {
    if (user?.role === 'manager') {
      return tasks.filter((t) => t.assignedTo !== user?.id);
    }
    const userProjectIds = new Set(
      tasks
        .filter((t) => t.assignedTo === user?.id)
        .map((t) => t.projectId)
    );
    return tasks.filter(
      (t) => userProjectIds.has(t.projectId) && t.assignedTo !== user?.id
    );
  }, [tasks, user]);

  const filteredTasks = useMemo(() => {
    const taskSource = activeTab === 'myTasks' ? userTasks : teamTasks;

    let filtered = taskSource.filter((task) => {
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
      if (sortBy === 'status') {
        const statusOrder = { 'todo': 1, 'in-progress': 2, 'completed': 3 };
        return statusOrder[a.status] - statusOrder[b.status];
      }
      return 0;
    });

    return filtered;
  }, [userTasks, teamTasks, activeTab, searchTerm, statusFilter, projectFilter, sortBy]);

  const handleStatusChange = (taskId: string, newStatus: Task['status']) => {
    const taskToUpdate = tasks.find((task) => task.id === taskId);
    if (!taskToUpdate) return;

    const currentStatus = taskToUpdate.status;

    if (currentStatus === 'completed' && newStatus !== 'completed') {
      showToast('error', 'Invalid change', 'Cannot revert a completed task.');
      return;
    }

    if (currentStatus === 'todo' && newStatus === 'completed') {
      showToast('error', 'Invalid change', 'Task must be in progress before completing.');
      return;
    }

    if (newStatus === 'completed') {
      setShowHoursModal(taskToUpdate);
    } else {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId ? { ...task, status: newStatus } : task
        )
      );
      showToast('success', 'Status updated', `Task status changed to ${newStatus}`);
    }
  };

  const handleHoursSubmit = (taskId: string, hours: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, status: 'completed', timeSpent: hours } : task
      )
    );
    showToast('success', 'Task completed', `Task marked as completed with ${hours} hours worked`);
    setShowHoursModal(null);
  };

  const getPriorityColor = (priority: string) => {
    return 'text-black bg-gray-200 dark:bg-gray-800 dark:text-white';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo':
        return 'bg-blue-200 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'in-progress':
        return 'bg-yellow-200 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'completed':
        return 'bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200';
      default:
        return 'bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  const statusOptions = [
    { value: 'todo', label: 'To Do' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
  ];

  const filterStatusOptions = [
    { value: 'all', label: 'All Status' },
    ...statusOptions
  ];

  const projectOptions = [
    { value: 'all', label: 'All Projects' },
    ...DUMMY_PROJECTS.map((p) => ({ value: p.id, label: p.name })),
  ];

  const sortOptions = [
    { value: 'status', label: 'Status' },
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
        <Button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center bg-black text-white px-4 py-2 rounded"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Task
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 w-full">
        <Button
          onClick={() => setActiveTab('myTasks')}
          className={`text-sm flex-1 ${
            activeTab === 'myTasks'
              ? 'bg-black text-white'
              : 'bg-white text-black border border-black'
          }`}
        >
          My Tasks
        </Button>
        <Button
          onClick={() => setActiveTab('teamTasks')}
          className={`text-sm flex-1 ${
            activeTab === 'teamTasks'
              ? 'bg-black text-white'
              : 'bg-white text-black border border-black'
          }`}
        >
          My Team Tasks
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
          <Select options={filterStatusOptions} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} />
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
                  </div>
                </div>

                <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2 w-full sm:w-auto">
                  <Select
                    options={statusOptions}
                    value={task.status}
                    onChange={(e) => handleStatusChange(task.id, e.target.value as Task['status'])}
                    className="w-full sm:w-32"
                  />
                  <Button
                    size="sm"
                    onClick={() => setSelectedTask(task)}
                    className="flex items-center w-full sm:w-auto bg-black text-white"
                  >
                    🔄 Update
                  </Button>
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
              <Calendar className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No tasks found</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
              {searchTerm || statusFilter !== 'all' || projectFilter !== 'all'
                ? 'Try adjusting your filters or sorting to see more tasks.'
                : 'Get started by creating your first task.'}
            </p>
            <Button
              onClick={() => setShowCreateModal(true)}
              className="bg-black text-white px-4 py-2 rounded"
            >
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

      {showHoursModal && (
        <HoursWorkedModal
          task={showHoursModal}
          onClose={() => setShowHoursModal(null)}
          onHoursSubmit={(hours) => handleHoursSubmit(showHoursModal.id, hours)}
        />
      )}
    </div>
  );
};

export default TasksPage;