// Interfaces
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'developer' | 'manager' | 'admin';
  avatarUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  projectId: string;
  assignedTo: string;
  status: 'todo' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  dueDate: string;
  timeSpent: number; // in minutes
  isRunning: boolean;
  lastStartTime?: number;
}

export interface Team {
  id: string;
  name: string;
  description: string;
  managerId: string;
  memberIds: string[];
  createdAt: string;
}

export interface TimeEntry {
  id: string;
  taskId: string;
  userId: string;
  startTime: string;
  endTime?: string;
  duration: number; // in minutes
  description?: string;
}

// Dummy Users
export const DUMMY_USERS: User[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    role: 'manager',
    avatarUrl: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    role: 'developer',
    avatarUrl: 'https://i.pravatar.cc/150?img=2',
  },
  {
    id: '3',
    name: 'Charlie Davis',
    email: 'charlie@example.com',
    role: 'developer',
    avatarUrl: 'https://i.pravatar.cc/150?img=3',
  }
];

// Dummy Projects
export const DUMMY_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'E-commerce Platform',
    description: 'Building a modern e-commerce platform with React and Node.js',
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Mobile App Development',
    description: 'Cross-platform mobile application using React Native',
    status: 'active',
    createdAt: '2024-02-01'
  }
];

// Dummy Tasks
export const DUMMY_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design User Authentication Flow',
    description: 'Create wireframes and mockups for login/signup process',
    projectId: '1',
    assignedTo: '2',
    status: 'completed',
    priority: 'high',
    createdAt: '2024-01-16',
    dueDate: '2024-01-25',
    timeSpent: 480,
    isRunning: false
  },
  {
    id: '2',
    title: 'Implement Shopping Cart',
    description: 'Build shopping cart functionality with add/remove items',
    projectId: '1',
    assignedTo: '2',
    status: 'in-progress',
    priority: 'high',
    createdAt: '2024-01-20',
    dueDate: '2024-02-05',
    timeSpent: 240,
    isRunning: false
  },
  {
    id: '3',
    title: 'Setup Payment Gateway',
    description: 'Integrate Stripe payment processing',
    projectId: '1',
    assignedTo: '1',
    status: 'todo',
    priority: 'medium',
    createdAt: '2024-01-22',
    dueDate: '2024-02-10',
    timeSpent: 0,
    isRunning: false
  },
  {
    id: '4',
    title: 'Mobile App UI Design',
    description: 'Create responsive UI components for mobile app',
    projectId: '2',
    assignedTo: '2',
    status: 'in-progress',
    priority: 'high',
    createdAt: '2024-02-02',
    dueDate: '2024-02-15',
    timeSpent: 360,
    isRunning: false
  },
  {
    id: '5',
    title: 'API Integration',
    description: 'Connect mobile app with backend APIs',
    projectId: '2',
    assignedTo: '1',
    status: 'todo',
    priority: 'medium',
    createdAt: '2024-02-05',
    dueDate: '2024-02-20',
    timeSpent: 0,
    isRunning: false
  },
  {
    id: '6',
    title: 'Database Optimization',
    description: 'Optimize database queries for better performance',
    projectId: '1',
    assignedTo: '1',
    status: 'completed',
    priority: 'low',
    createdAt: '2024-01-18',
    dueDate: '2024-01-30',
    timeSpent: 300,
    isRunning: false
  },
  {
    id: '7',
    title: 'Testing & QA',
    description: 'Comprehensive testing of all features',
    projectId: '2',
    assignedTo: '2',
    status: 'todo',
    priority: 'high',
    createdAt: '2024-02-08',
    dueDate: '2024-02-25',
    timeSpent: 0,
    isRunning: false
  }
];

// Dummy Teams
export const DUMMY_TEAMS: Team[] = [
  {
    id: '1',
    name: 'Frontend Development Team',
    description: 'Responsible for all frontend development tasks',
    managerId: '1',
    memberIds: ['1', '2'],
    createdAt: '2024-01-10'
  },
  {
    id: '2',
    name: 'Mobile Development Team',
    description: 'Focused on mobile application development',
    managerId: '1',
    memberIds: ['2'],
    createdAt: '2024-02-01'
  }
];

// Dummy Time Entries
export const DUMMY_TIME_ENTRIES: TimeEntry[] = [
  {
    id: '1',
    taskId: '1',
    userId: '2',
    startTime: '2024-01-16T09:00:00Z',
    endTime: '2024-01-16T17:00:00Z',
    duration: 480,
    description: 'Completed authentication flow design'
  },
  {
    id: '2',
    taskId: '2',
    userId: '2',
    startTime: '2024-01-20T10:00:00Z',
    endTime: '2024-01-20T14:00:00Z',
    duration: 240,
    description: 'Working on shopping cart implementation'
  },
  {
    id: '3',
    taskId: '4',
    userId: '2',
    startTime: '2024-02-02T09:30:00Z',
    endTime: '2024-02-02T15:30:00Z',
    duration: 360,
    description: 'Mobile UI components development'
  },
  {
    id: '4',
    taskId: '6',
    userId: '1',
    startTime: '2024-01-18T08:00:00Z',
    endTime: '2024-01-18T13:00:00Z',
    duration: 300,
    description: 'Database query optimization'
  }
];

// Helper Functions
export const getProjectById = (id: string) => DUMMY_PROJECTS.find(p => p.id === id);
export const getTasksByProject = (projectId: string) => DUMMY_TASKS.filter(t => t.projectId === projectId);
export const getTasksByStatus = (status: Task['status']) => DUMMY_TASKS.filter(t => t.status === status);
export const getTasksByUser = (userId: string) => DUMMY_TASKS.filter(t => t.assignedTo === userId);
export const getTeamsByManager = (managerId: string) => DUMMY_TEAMS.filter(t => t.managerId === managerId);
export const getTimeEntriesByTask = (taskId: string) => DUMMY_TIME_ENTRIES.filter(e => e.taskId === taskId);
export const getUserById = (id: string) => DUMMY_USERS.find(u => u.id === id);
export const getUsersByRole = (role: User['role']) => DUMMY_USERS.filter(u => u.role === role);
