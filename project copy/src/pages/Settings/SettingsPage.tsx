import React, { useState } from 'react';
import { Lock, Palette, Type, Bell, Shield, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useToast } from '../../contexts/ToastContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import Select from '../../components/UI/Select';

const SettingsPage: React.FC = () => {
  const { theme, fontStyle, toggleTheme, setFontStyle } = useTheme();
  const { showToast } = useToast();
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showToast('error', 'Password mismatch', 'New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      showToast('error', 'Password too short', 'Password must be at least 6 characters');
      return;
    }

    // In a real app, this would make an API call
    showToast('success', 'Password updated', 'Your password has been changed successfully');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const fontOptions = [
    { value: 'default', label: 'Default (Inter)' },
    { value: 'serif', label: 'Serif (Georgia)' },
    { value: 'mono', label: 'Monospace (Fira Code)' }
  ];

  const handleFontChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFontStyle(e.target.value as any);
    showToast('success', 'Font updated', 'Font style has been changed');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Security Settings */}
        <Card>
          <div className="flex items-center mb-6">
            <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg mr-3">
              <Lock className="w-5 h-5 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Change Password
            </h2>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handleInputChange}
              placeholder="Enter current password"
            />

            <Input
              label="New Password"
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handleInputChange}
              placeholder="Enter new password"
            />

            <Input
              label="Confirm New Password"
              type="password"
              name="confirmPassword"
              value={passwordData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm new password"
            />

            <Button type="submit" variant="primary" className="w-full">
              Update Password
            </Button>
          </form>
        </Card>

        {/* Appearance Settings */}
        <Card>
          <div className="flex items-center mb-6">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg mr-3">
              <Palette className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Appearance
            </h2>
          </div>

          <div className="space-y-6">
            {/* Theme Toggle */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Theme
              </label>
              <div className="flex items-center space-x-3">
                <Button
                  variant={theme === 'light' ? 'primary' : 'ghost'}
                  onClick={theme === 'dark' ? toggleTheme : undefined}
                  className="flex items-center"
                >
                  <Sun className="w-4 h-4 mr-2" />
                  Light
                </Button>
                <Button
                  variant={theme === 'dark' ? 'primary' : 'ghost'}
                  onClick={theme === 'light' ? toggleTheme : undefined}
                  className="flex items-center"
                >
                  <Moon className="w-4 h-4 mr-2" />
                  Dark
                </Button>
              </div>
            </div>

            {/* Font Style */}
            <div>
              <Select
                label="Font Style"
                value={fontStyle}
                onChange={handleFontChange}
                options={fontOptions}
              />
            </div>

            {/* Color Preview */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Color Scheme
              </label>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Primary</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-red-600 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Accent</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card>
          <div className="flex items-center mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg mr-3">
              <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Notifications
            </h2>
          </div>

          <div className="space-y-4">
            {[
              { label: 'Task assignments', description: 'Get notified when tasks are assigned to you' },
              { label: 'Deadline reminders', description: 'Receive alerts before task deadlines' },
              { label: 'Team updates', description: 'Stay informed about team activities' },
              { label: 'Profile changes', description: 'Notifications for profile updates' }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
                </label>
              </div>
            ))}
          </div>
        </Card>

        {/* Privacy Settings */}
        <Card>
          <div className="flex items-center mb-6">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg mr-3">
              <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Privacy & Security
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Two-factor authentication</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Add an extra layer of security</p>
              </div>
              <Button variant="secondary" size="sm">
                Enable
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Activity log</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">View your account activity</p>
              </div>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Data export</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Download your data</p>
              </div>
              <Button variant="ghost" size="sm">
                Export
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SettingsPage;