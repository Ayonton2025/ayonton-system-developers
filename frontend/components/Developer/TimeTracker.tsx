'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Square,
  Clock,
  Calendar,
  DollarSign,
  Target,
  TrendingUp,
  MoreHorizontal,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Folder
} from 'lucide-react';
import { formatTime, formatCurrency } from '../../utils/helpers/format';

interface TimeEntry {
  id: string;
  projectId: string;
  projectName: string;
  projectColor: string;
  task: string;
  description?: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in minutes
  billable: boolean;
  rate?: number;
  status: 'running' | 'paused' | 'stopped';
  tags: string[];
}

interface TimeTrackerProps {
  entries: TimeEntry[];
  loading?: boolean;
  onStartTimer: (projectId: string, task: string) => void;
  onPauseTimer: (entryId: string) => void;
  onStopTimer: (entryId: string, description?: string) => void;
  onEditEntry: (entryId: string) => void;
  onDeleteEntry: (entryId: string) => void;
  onAddManualEntry: () => void;
  defaultRate?: number;
}

export default function TimeTracker({
  entries,
  loading = false,
  onStartTimer,
  onPauseTimer,
  onStopTimer,
  onEditEntry,
  onDeleteEntry,
  onAddManualEntry,
  defaultRate = 50
}: TimeTrackerProps) {
  const [selectedProject, setSelectedProject] = useState<string>('');
  const [currentTask, setCurrentTask] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [isBillable, setIsBillable] = useState<boolean>(true);
  const [expandedEntry, setExpandedEntry] = useState<string | null>(null);
  
  const runningEntry = entries.find(e => e.status === 'running');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [elapsedTime, setElapsedTime] = useState<number>(0);

  // Helper function to format minutes to HH:MM format
  const formatMinutes = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  // Helper function to format time from Date
  const formatTimeFromDate = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  useEffect(() => {
    if (runningEntry) {
      intervalRef.current = setInterval(() => {
        const now = new Date();
        const start = new Date(runningEntry.startTime);
        const minutes = Math.floor((now.getTime() - start.getTime()) / 60000);
        setElapsedTime(minutes);
      }, 60000); // Update every minute

      // Initial calculation
      const now = new Date();
      const start = new Date(runningEntry.startTime);
      const minutes = Math.floor((now.getTime() - start.getTime()) / 60000);
      setElapsedTime(minutes);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setElapsedTime(0);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [runningEntry]);

  const handleStart = () => {
    if (selectedProject && currentTask.trim()) {
      onStartTimer(selectedProject, currentTask);
      setDescription('');
    }
  };

  const handleStop = () => {
    if (runningEntry) {
      onStopTimer(runningEntry.id, description);
      setDescription('');
      setSelectedProject('');
      setCurrentTask('');
    }
  };

  const getTodayEntries = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return entries.filter(entry => {
      const entryDate = new Date(entry.startTime);
      entryDate.setHours(0, 0, 0, 0);
      return entryDate.getTime() === today.getTime();
    });
  };

  const getWeekEntries = () => {
    const today = new Date();
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay()); // Start of week (Sunday)
    weekStart.setHours(0, 0, 0, 0);
    
    return entries.filter(entry => {
      const entryDate = new Date(entry.startTime);
      return entryDate >= weekStart;
    });
  };

  const calculateTotals = (entryList: TimeEntry[]) => {
    const totalMinutes = entryList.reduce((sum, entry) => sum + entry.duration, 0);
    const billableMinutes = entryList
      .filter(entry => entry.billable)
      .reduce((sum, entry) => sum + entry.duration, 0);
    const revenue = entryList
      .filter(entry => entry.billable)
      .reduce((sum, entry) => sum + (entry.duration / 60) * (entry.rate || defaultRate), 0);
    
    return { totalMinutes, billableMinutes, revenue };
  };

  const todayEntries = getTodayEntries();
  const weekEntries = getWeekEntries();
  const todayTotals = calculateTotals(todayEntries);
  const weekTotals = calculateTotals(weekEntries);

  const projects = [
    { id: '1', name: 'E-commerce Platform', color: '#8B5CF6' },
    { id: '2', name: 'Mobile Banking App', color: '#10B981' },
    { id: '3', name: 'AI Chatbot System', color: '#F59E0B' },
    { id: '4', name: 'Patient Portal', color: '#3B82F6' },
  ];

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-6"></div>
        <div className="h-32 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-6"></div>
        <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div>
          <div className="flex items-center mb-2">
            <Clock className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3" />
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              Time Tracker
            </h3>
            {runningEntry && (
              <span className="ml-3 px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-xs font-semibold animate-pulse">
                LIVE
              </span>
            )}
          </div>
          <p className="text-slate-600 dark:text-slate-400">
            Track your work hours and billable time
          </p>
        </div>

        <div className="mt-4 md:mt-0">
          <button
            onClick={onAddManualEntry}
            className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center"
          >
            <Clock className="w-4 h-4 mr-2" />
            Add Manual Entry
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Today</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatMinutes(todayTotals.totalMinutes)}
              </div>
            </div>
            <Calendar className="w-8 h-8 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {todayEntries.length} entries • {formatMinutes(todayTotals.billableMinutes)} billable
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">This Week</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatMinutes(weekTotals.totalMinutes)}
              </div>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {weekEntries.length} entries • {formatCurrency(weekTotals.revenue, 'USD', 0)} billable
          </div>
        </div>

        <div className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Billable Rate</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatCurrency(defaultRate, 'USD', 0)}/hr
              </div>
            </div>
            <DollarSign className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            {Math.round((weekTotals.billableMinutes / weekTotals.totalMinutes) * 100) || 0}% billable
          </div>
        </div>
      </div>

      {/* Timer */}
      <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-xl border border-primary-500/20 p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
              {runningEntry ? 'Currently Tracking' : 'Start New Timer'}
            </h4>
            {runningEntry ? (
              <div className="flex items-center">
                <div
                  className="w-3 h-3 rounded-full mr-3"
                  style={{ backgroundColor: runningEntry.projectColor }}
                ></div>
                <span className="text-slate-600 dark:text-slate-400">
                  {runningEntry.projectName} • {runningEntry.task}
                </span>
              </div>
            ) : (
              <p className="text-slate-600 dark:text-slate-400">
                Select a project and task to begin tracking
              </p>
            )}
          </div>

          <div className="mt-4 md:mt-0">
            {runningEntry ? (
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-slate-900 dark:text-white">
                    {formatMinutes(elapsedTime)}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Elapsed time
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-900 dark:text-white">
                  00:00
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Ready to start
                </div>
              </div>
            )}
          </div>
        </div>

        {runningEntry ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Notes / Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                placeholder="Add notes about what you're working on..."
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onPauseTimer(runningEntry.id)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors flex items-center"
                >
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </button>
                
                <button
                  onClick={handleStop}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center"
                >
                  <Square className="w-4 h-4 mr-2" />
                  Stop & Save
                </button>
              </div>

              <div className="text-sm text-slate-600 dark:text-slate-400">
                Billable: {formatCurrency((elapsedTime / 60) * defaultRate, 'USD', 2)}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Project
                </label>
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select a project</option>
                  {projects.map(project => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Task / Activity
                </label>
                <input
                  type="text"
                  value={currentTask}
                  onChange={(e) => setCurrentTask(e.target.value)}
                  placeholder="e.g., Frontend Development, Bug Fix, Meeting"
                  className="w-full px-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={isBillable}
                      onChange={(e) => setIsBillable(e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                      isBillable
                        ? 'bg-primary-500 border-primary-500'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}>
                      {isBillable && (
                        <CheckCircle className="w-3 h-3 text-white" />
                      )}
                    </div>
                  </div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">
                    Billable ({formatCurrency(defaultRate, 'USD', 0)}/hr)
                  </span>
                </label>

                {selectedProject && (
                  <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                    <Folder className="w-4 h-4 mr-2" />
                    {projects.find(p => p.id === selectedProject)?.name}
                  </div>
                )}
              </div>

              <button
                onClick={handleStart}
                disabled={!selectedProject || !currentTask.trim()}
                className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Timer
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Recent Entries */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-slate-900 dark:text-white">
            Recent Time Entries
          </h4>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Showing {todayEntries.length} of {entries.length} entries
          </div>
        </div>

        {todayEntries.length === 0 ? (
          <div className="text-center py-8">
            <Clock className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-400">
              No time entries for today
            </p>
            <button
              onClick={onAddManualEntry}
              className="mt-4 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium"
            >
              + Add your first time entry
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {todayEntries.slice(0, 5).map(entry => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
              >
                <div
                  className="p-4 cursor-pointer"
                  onClick={() => setExpandedEntry(expandedEntry === entry.id ? null : entry.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div
                        className="w-3 h-3 rounded-full mr-3"
                        style={{ backgroundColor: entry.projectColor }}
                      ></div>
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {entry.task}
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {entry.projectName}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {formatMinutes(entry.duration)}
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {entry.billable ? formatCurrency((entry.duration / 60) * (entry.rate || defaultRate), 'USD', 2) : 'Non-billable'}
                        </div>
                      </div>

                      {expandedEntry === entry.id ? (
                        <ChevronUp className="w-5 h-5 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                  </div>
                </div>

                {expandedEntry === entry.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-4 pb-4 border-t border-slate-200 dark:border-slate-700"
                  >
                    <div className="pt-4">
                      {entry.description && (
                        <div className="mb-4">
                          <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Description
                          </div>
                          <p className="text-slate-600 dark:text-slate-400">
                            {entry.description}
                          </p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="text-slate-500 dark:text-slate-400 mb-1">Start</div>
                          <div className="text-slate-900 dark:text-white">
                            {formatTimeFromDate(new Date(entry.startTime))}
                          </div>
                        </div>

                        <div>
                          <div className="text-slate-500 dark:text-slate-400 mb-1">End</div>
                          <div className="text-slate-900 dark:text-white">
                            {entry.endTime
                              ? formatTimeFromDate(new Date(entry.endTime))
                              : 'Running'}
                          </div>
                        </div>

                        <div>
                          <div className="text-slate-500 dark:text-slate-400 mb-1">Rate</div>
                          <div className="text-slate-900 dark:text-white">
                            {entry.billable ? formatCurrency(entry.rate || defaultRate, 'USD', 0) + '/hr' : 'Non-billable'}
                          </div>
                        </div>

                        <div>
                          <div className="text-slate-500 dark:text-slate-400 mb-1">Status</div>
                          <div className="flex items-center">
                            {entry.status === 'running' ? (
                              <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded text-xs">
                                Active
                              </span>
                            ) : entry.status === 'paused' ? (
                              <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 rounded text-xs">
                                Paused
                              </span>
                            ) : (
                              <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400 rounded text-xs">
                                Completed
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {entry.tags.length > 0 && (
                        <div className="mt-4">
                          <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                            Tags
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {entry.tags.map(tag => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          Created {formatTimeFromDate(new Date(entry.startTime))}
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onEditEntry(entry.id)}
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteEntry(entry.id)}
                            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {todayEntries.length > 5 && (
          <div className="text-center mt-4">
            <button
              onClick={() => {/* Navigate to full time entries page */}}
              className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium"
            >
              View all {entries.length} entries →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}