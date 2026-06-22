'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import {
  CheckCircle,
  Clock,
  AlertCircle,
  MoreHorizontal,
  User,
  Calendar,
  Tag,
  MessageSquare,
  Paperclip,
  Plus,
  GripVertical,
  ChevronRight
} from 'lucide-react';
import { formatDate } from '../../utils/helpers/format';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignee?: {
    id: string;
    name: string;
    avatar?: string;
  };
  project?: {
    id: string;
    name: string;
    color: string;
  };
  dueDate?: Date;
  estimate?: number; // hours
  timeSpent?: number; // hours
  attachments: number;
  comments: number;
  labels: string[];
  createdAt: Date;
  updatedAt: Date;
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface TaskBoardProps {
  tasks: Task[];
  loading?: boolean;
  onTaskClick?: (task: Task) => void;
  onTaskAdd?: (columnId: string) => void;
  onTaskMove?: (taskId: string, sourceColumn: string, destinationColumn: string) => void;
  onTaskUpdate?: (taskId: string, updates: Partial<Task>) => void;
}

export default function TaskBoard({
  tasks = [],
  loading = false,
  onTaskClick,
  onTaskAdd,
  onTaskMove,
  onTaskUpdate
}: TaskBoardProps) {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'todo',
      title: 'To Do',
      tasks: tasks.filter(t => t.status === 'todo'),
      color: 'bg-slate-500',
      icon: Clock
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      tasks: tasks.filter(t => t.status === 'in-progress'),
      color: 'bg-blue-500',
      icon: AlertCircle
    },
    {
      id: 'review',
      title: 'Review',
      tasks: tasks.filter(t => t.status === 'review'),
      color: 'bg-yellow-500',
      icon: MessageSquare
    },
    {
      id: 'completed',
      title: 'Completed',
      tasks: tasks.filter(t => t.status === 'completed'),
      color: 'bg-green-500',
      icon: CheckCircle
    }
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-slate-500';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'critical': return 'Critical';
      case 'high': return 'High';
      case 'medium': return 'Medium';
      case 'low': return 'Low';
      default: return 'Low';
    }
  };

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    // Dropped outside the list
    if (!destination) return;

    // Dropped in the same position
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) return;

    // Find the task being dragged
    const sourceColumn = columns.find(col => col.id === source.droppableId);
    const destinationColumn = columns.find(col => col.id === destination.droppableId);

    if (!sourceColumn || !destinationColumn) return;

    // Get the task
    const task = sourceColumn.tasks.find(t => t.id === draggableId);
    if (!task) return;

    // Remove from source column
    const newSourceTasks = [...sourceColumn.tasks];
    newSourceTasks.splice(source.index, 1);

    // Add to destination column
    const newDestinationTasks = [...destinationColumn.tasks];
    newDestinationTasks.splice(destination.index, 0, {
      ...task,
      status: destinationColumn.id as Task['status']
    });

    // Update columns
    const newColumns = columns.map(col => {
      if (col.id === source.droppableId) {
        return { ...col, tasks: newSourceTasks };
      }
      if (col.id === destination.droppableId) {
        return { ...col, tasks: newDestinationTasks };
      }
      return col;
    });

    setColumns(newColumns);

    // Callback for parent component
    onTaskMove?.(draggableId, source.droppableId, destination.droppableId);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
            <div className="h-6 w-32 bg-slate-200 dark:bg-slate-700 rounded animate-pulse mb-6"></div>
            <div className="space-y-4">
              {[1, 2, 3].map(j => (
                <div key={j} className="h-24 bg-slate-200 dark:bg-slate-700 rounded-lg animate-pulse"></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map(column => {
          const ColumnIcon = column.icon;
          
          return (
            <div
              key={column.id}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
            >
              {/* Column Header */}
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full ${column.color} mr-3`}></div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {column.title}
                    </h3>
                    <span className="ml-2 px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded-full text-xs">
                      {column.tasks.length}
                    </span>
                  </div>
                  <button
                    onClick={() => onTaskAdd?.(column.id)}
                    className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                  <ColumnIcon className="w-4 h-4 mr-2" />
                  {column.id === 'todo' && 'Tasks waiting to be started'}
                  {column.id === 'in-progress' && 'Tasks currently being worked on'}
                  {column.id === 'review' && 'Tasks awaiting review'}
                  {column.id === 'completed' && 'Tasks completed this week'}
                </div>
              </div>

              {/* Tasks List */}
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-h-[200px] p-6 transition-colors ${
                      snapshot.isDraggingOver
                        ? 'bg-primary-50 dark:bg-primary-900/10'
                        : 'bg-transparent'
                    }`}
                  >
                    {column.tasks.length === 0 ? (
                      <div className="text-center py-8">
                        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                          <ColumnIcon className="w-6 h-6 text-slate-400" />
                        </div>
                        <p className="text-slate-600 dark:text-slate-400">
                          No tasks in this column
                        </p>
                        <button
                          onClick={() => onTaskAdd?.(column.id)}
                          className="mt-4 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium"
                        >
                          + Add new task
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {column.tasks.map((task, index) => (
                          <Draggable
                            key={task.id}
                            draggableId={task.id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <motion.div
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  whileHover={{ scale: 1.02 }}
                                  onClick={() => onTaskClick?.(task)}
                                  className={`bg-white dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-700 p-4 cursor-pointer transition-all hover:shadow-lg ${
                                    snapshot.isDragging ? 'shadow-xl border-primary-500' : ''
                                  }`}
                                >
                                  {/* Drag Handle */}
                                  <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                      <div className="flex items-center mb-2">
                                        <GripVertical className="w-4 h-4 text-slate-400 mr-2" />
                                        <h4 className="font-semibold text-slate-900 dark:text-white flex-1">
                                          {task.title}
                                        </h4>
                                        <span
                                          className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)} ml-2`}
                                          title={getPriorityText(task.priority)}
                                        ></span>
                                      </div>
                                      
                                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                                        {task.description}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Task Metadata */}
                                  <div className="space-y-3">
                                    {/* Project & Labels */}
                                    <div className="flex items-center justify-between">
                                      {task.project && (
                                        <span
                                          className="px-2 py-1 rounded text-xs font-medium"
                                          style={{
                                            backgroundColor: `${task.project.color}20`,
                                            color: task.project.color
                                          }}
                                        >
                                          {task.project.name}
                                        </span>
                                      )}
                                      
                                      <div className="flex flex-wrap gap-1">
                                        {task.labels.slice(0, 2).map(label => (
                                          <span
                                            key={label}
                                            className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs"
                                          >
                                            {label}
                                          </span>
                                        ))}
                                        {task.labels.length > 2 && (
                                          <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs">
                                            +{task.labels.length - 2}
                                          </span>
                                        )}
                                      </div>
                                    </div>

                                    {/* Assignee & Due Date */}
                                    <div className="flex items-center justify-between text-sm">
                                      <div className="flex items-center">
                                        {task.assignee ? (
                                          <>
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-2">
                                              <span className="text-white text-xs font-bold">
                                                {task.assignee.name.charAt(0)}
                                              </span>
                                            </div>
                                            <span className="text-slate-600 dark:text-slate-400">
                                              {task.assignee.name}
                                            </span>
                                          </>
                                        ) : (
                                          <div className="flex items-center text-slate-400">
                                            <User className="w-4 h-4 mr-1" />
                                            Unassigned
                                          </div>
                                        )}
                                      </div>
                                      
                                      {task.dueDate && (
                                        <div className={`flex items-center ${
                                          new Date(task.dueDate) < new Date() && task.status !== 'completed'
                                            ? 'text-red-600 dark:text-red-400'
                                            : 'text-slate-600 dark:text-slate-400'
                                        }`}>
                                          <Calendar className="w-4 h-4 mr-1" />
                                          {formatDate(task.dueDate, { month: 'short', day: 'numeric' })}
                                        </div>
                                      )}
                                    </div>

                                    {/* Stats */}
                                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                                      <div className="flex items-center space-x-4">
                                        {task.attachments > 0 && (
                                          <div className="flex items-center">
                                            <Paperclip className="w-3 h-3 mr-1" />
                                            {task.attachments}
                                          </div>
                                        )}
                                        
                                        {task.comments > 0 && (
                                          <div className="flex items-center">
                                            <MessageSquare className="w-3 h-3 mr-1" />
                                            {task.comments}
                                          </div>
                                        )}
                                        
                                        {task.estimate && (
                                          <div className="flex items-center">
                                            <Clock className="w-3 h-3 mr-1" />
                                            {task.estimate}h
                                          </div>
                                        )}
                                      </div>
                                      
                                      <div className="text-xs">
                                        Updated {formatDate(task.updatedAt, { month: 'short', day: 'numeric' })}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Progress Bar for In-Progress Tasks */}
                                  {task.status === 'in-progress' && task.estimate && task.timeSpent && (
                                    <div className="mt-3">
                                      <div className="flex justify-between text-xs mb-1">
                                        <span>Progress</span>
                                        <span>{Math.round((task.timeSpent / task.estimate) * 100)}%</span>
                                      </div>
                                      <div className="h-1 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                        <div
                                          className="h-full bg-blue-500"
                                          style={{ width: `${Math.min((task.timeSpent / task.estimate) * 100, 100)}%` }}
                                        ></div>
                                      </div>
                                    </div>
                                  )}
                                </motion.div>
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}