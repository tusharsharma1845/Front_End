import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Task } from '../../data/dummyData';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import { useToast } from '../../contexts/ToastContext';

interface HoursWorkedModalProps {
  task: Task;
  onClose: () => void;
  onHoursSubmit: (hours: number) => void;
}

const HoursWorkedModal: React.FC<HoursWorkedModalProps> = ({ task, onClose, onHoursSubmit }) => {
  const { showToast } = useToast();
  const [hours, setHours] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const hoursNum = parseFloat(hours);

    if (!hours || isNaN(hoursNum) || hoursNum < 0) {
      setError('Please enter a valid number of hours (non-negative)');
      return;
    }

    onHoursSubmit(hoursNum);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHours(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Enter Hours Worked</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <Input
            label={`Hours worked on "${task.title}"`}
            name="hours"
            type="number"
            value={hours}
            onChange={handleChange}
            placeholder="Enter hours worked"
            error={error}
            className="w-full"
            step="0.1"
            min="0"
          />

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              className="flex-1"
            >
              Submit Hours
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HoursWorkedModal;