'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  Calendar as CalendarIcon,
  Clock,
  Users,
  MapPin,
  Video,
  Plus,
  Filter,
  Search,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Edit,
  Trash2,
  Share2,
  Download,
  Printer,
  Bell,
  CheckCircle,
  XCircle,
  AlertCircle,
  Tag,
  User,
  Building,
  Home,
  Briefcase
} from 'lucide-react';
import { formatDate, formatCurrency } from '../../../utils/helpers/format';
import { calendarService } from '../../../utils/api/calendar';

interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  start: Date;
  end: Date;
  type: 'meeting' | 'deadline' | 'milestone' | 'reminder' | 'other';
  project?: string;
  attendees: string[];
  location?: string;
  onlineMeeting?: boolean;
  status: 'scheduled' | 'completed' | 'cancelled';
  color: string;
}

export default function CalendarPage() {
  const router = useRouter();
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  // Fetch events from API
  // Fix the useEffect section
useEffect(() => {
  const fetchEvents = async () => {
    try {
      const response = await calendarService.getEvents();
      
      // Handle both single event and array of events
      let eventsData = response.data;
      
      // If it's a single event, wrap it in an array
      if (!Array.isArray(eventsData)) {
        eventsData = [eventsData];
      }
      
      setEvents(eventsData.map((event: any) => ({
        ...event,
        start: new Date(event.start),
        end: new Date(event.end)
      })));
    } catch (error) {
      console.error('Failed to fetch events:', error);
      // Keep mock data as fallback
      setEvents([
        {
          id: '1',
          title: 'Project Kickoff Meeting',
          description: 'Initial meeting with client to discuss project requirements',
          start: new Date(2024, 5, 20, 10, 0),
          end: new Date(2024, 5, 20, 11, 30),
          type: 'meeting',
          project: 'E-commerce Platform',
          attendees: ['Alex Johnson', 'Sarah Williams', 'Client'],
          location: 'Conference Room A',
          onlineMeeting: true,
          status: 'scheduled',
          color: 'bg-blue-500'
        },
        {
          id: '2',
          title: 'Design Review',
          description: 'Review UI/UX designs with design team',
          start: new Date(2024, 5, 22, 14, 0),
          end: new Date(2024, 5, 22, 16, 0),
          type: 'meeting',
          project: 'Mobile Banking App',
          attendees: ['Design Team', 'Sarah Williams'],
          onlineMeeting: false,
          status: 'scheduled',
          color: 'bg-purple-500'
        },
        {
          id: '3',
          title: 'Payment Gateway Integration',
          description: 'Milestone: Complete Stripe integration',
          start: new Date(2024, 5, 25, 9, 0),
          end: new Date(2024, 5, 25, 17, 0),
          type: 'milestone',
          project: 'E-commerce Platform',
          attendees: ['Alex Johnson', 'Backend Team'],
          status: 'scheduled',
          color: 'bg-green-500'
        },
        {
          id: '4',
          title: 'Security Audit',
          description: 'Penetration testing and security review',
          start: new Date(2024, 5, 28, 13, 0),
          end: new Date(2024, 5, 28, 17, 0),
          type: 'deadline',
          project: 'Mobile Banking App',
          attendees: ['Security Team'],
          status: 'scheduled',
          color: 'bg-red-500'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };
  
  fetchEvents();
}, []);

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + (direction === 'next' ? 1 : -1));
      return newDate;
    });
  };

  const getEventsForDate = (date: Date) => {
    return events.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate.getDate() === date.getDate() &&
             eventDate.getMonth() === date.getMonth() &&
             eventDate.getFullYear() === date.getFullYear();
    });
  };

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };

  const filteredEvents = events.filter(event => {
    if (filter === 'all') return true;
    if (filter === 'meetings') return event.type === 'meeting';
    if (filter === 'deadlines') return event.type === 'deadline';
    if (filter === 'milestones') return event.type === 'milestone';
    return true;
  });

  return (
    <>
      <Head>
        <title>Calendar | Dashboard</title>
        <meta name="description" content="Manage your schedule and events" />
      </Head>

      <DashboardLayout
        title="Calendar"
        subtitle="Schedule meetings, track deadlines, and manage milestones"
        actions={
          <button
            onClick={() => router.push('/dashboard/calendar/new')}
            className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Event
          </button>
        }
      >
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-600 dark:text-slate-400">Loading events...</p>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Calendar */}
            <div className="lg:col-span-2">
              {/* Calendar Controls */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </h2>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => navigateMonth('prev')}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setCurrentDate(new Date())}
                        className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors text-sm"
                      >
                        Today
                      </button>
                      <button
                        onClick={() => navigateMonth('next')}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mt-4 md:mt-0">
                    <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                      {(['month', 'week', 'day'] as const).map((viewType) => (
                        <button
                          key={viewType}
                          onClick={() => setView(viewType)}
                          className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                            view === viewType
                              ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {viewType}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <div key={day} className="text-center p-2 font-semibold text-slate-600 dark:text-slate-400">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth()) }).map((_, index) => {
                    const day = index + 1;
                    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                    const dayEvents = getEventsForDate(date);
                    const isToday = new Date().toDateString() === date.toDateString();
                    
                    return (
                      <motion.div
                        key={day}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.01 }}
                        onClick={() => {
                          // Navigate to day view or create event
                        }}
                        className={`min-h-32 p-2 rounded-lg border cursor-pointer transition-all ${
                          isToday
                            ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-700'
                            : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className={`font-semibold ${
                            isToday
                              ? 'text-primary-600 dark:text-primary-400'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}>
                            {day}
                          </span>
                          {dayEvents.length > 0 && (
                            <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
                              {dayEvents.length}
                            </span>
                          )}
                        </div>
                        
                        <div className="space-y-1">
                          {dayEvents.slice(0, 2).map((event) => (
                            <div
                              key={event.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEventClick(event);
                              }}
                              className={`text-xs p-1.5 rounded truncate cursor-pointer hover:opacity-90 transition-opacity ${
                                event.color
                              } text-white`}
                              title={event.title}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              +{dayEvents.length - 2} more
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Upcoming Events */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Upcoming Events</h3>
                <div className="space-y-4">
                  {filteredEvents
                    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())
                    .slice(0, 5)
                    .map((event) => (
                      <div
                        key={event.id}
                        onClick={() => handleEventClick(event)}
                        className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <div className={`w-3 h-3 rounded-full ${event.color} mr-3`} />
                              <h4 className="font-semibold text-slate-900 dark:text-white">{event.title}</h4>
                              <span className={`ml-3 px-2 py-1 rounded text-xs ${
                                event.status === 'scheduled' ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400' :
                                event.status === 'completed' ? 'bg-green-500/20 text-green-600 dark:text-green-400' :
                                'bg-red-500/20 text-red-600 dark:text-red-400'
                              }`}>
                                {event.status}
                              </span>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{event.description}</p>
                            <div className="flex flex-wrap gap-4 text-sm">
                              <div className="flex items-center text-slate-600 dark:text-slate-400">
                                <Clock className="w-4 h-4 mr-2" />
                                {formatDate(event.start, { hour: 'numeric', minute: 'numeric' })} - {formatDate(event.end, { hour: 'numeric', minute: 'numeric' })}
                              </div>
                              {event.project && (
                                <div className="flex items-center text-slate-600 dark:text-slate-400">
                                  <Briefcase className="w-4 h-4 mr-2" />
                                  {event.project}
                                </div>
                              )}
                              {event.onlineMeeting && (
                                <div className="flex items-center text-slate-600 dark:text-slate-400">
                                  <Video className="w-4 h-4 mr-2" />
                                  Online Meeting
                                </div>
                              )}
                            </div>
                          </div>
                          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors ml-4">
                            <MoreHorizontal className="w-5 h-5 text-slate-400" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* Right Column - Filters & Quick Stats */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Calendar Overview</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center">
                      <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg mr-3">
                        <CalendarIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">This Week</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {events.filter(e => {
                            const now = new Date();
                            const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
                            const endOfWeek = new Date(now.setDate(now.getDate() + 6));
                            return new Date(e.start) >= startOfWeek && new Date(e.start) <= endOfWeek;
                          }).length} events scheduled
                        </div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {events.filter(e => {
                        const now = new Date();
                        const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
                        const endOfWeek = new Date(now.setDate(now.getDate() + 6));
                        return new Date(e.start) >= startOfWeek && new Date(e.start) <= endOfWeek;
                      }).length}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="flex items-center">
                      <div className="p-2 bg-purple-100 dark:bg-purple-800 rounded-lg mr-3">
                        <Clock className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">Today</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {events.filter(e => {
                            const today = new Date();
                            return e.start.getDate() === today.getDate() && 
                                   e.start.getMonth() === today.getMonth() && 
                                   e.start.getFullYear() === today.getFullYear();
                          }).length} meetings
                        </div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {events.filter(e => {
                        const today = new Date();
                        return e.start.getDate() === today.getDate() && 
                               e.start.getMonth() === today.getMonth() && 
                               e.start.getFullYear() === today.getFullYear();
                      }).length}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="flex items-center">
                      <div className="p-2 bg-green-100 dark:bg-green-800 rounded-lg mr-3">
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">Completed</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {events.filter(e => e.status === 'completed').length} events this month
                        </div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                      {events.filter(e => e.status === 'completed').length}
                    </div>
                  </div>
                </div>
              </div>

              {/* Event Filters */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Filters</h3>
                <div className="space-y-2">
                  {[
                    { id: 'all', label: 'All Events', count: events.length, color: 'bg-slate-500' },
                    { id: 'meetings', label: 'Meetings', count: events.filter(e => e.type === 'meeting').length, color: 'bg-blue-500' },
                    { id: 'deadlines', label: 'Deadlines', count: events.filter(e => e.type === 'deadline').length, color: 'bg-red-500' },
                    { id: 'milestones', label: 'Milestones', count: events.filter(e => e.type === 'milestone').length, color: 'bg-green-500' },
                    { id: 'reminders', label: 'Reminders', count: events.filter(e => e.type === 'reminder').length, color: 'bg-yellow-500' },
                  ].map((filterItem) => (
                    <button
                      key={filterItem.id}
                      onClick={() => setFilter(filterItem.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                        filter === filterItem.id
                          ? 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-700'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full ${filterItem.color} mr-3`} />
                        <span className={`font-medium ${
                          filter === filterItem.id
                            ? 'text-primary-600 dark:text-primary-400'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}>
                          {filterItem.label}
                        </span>
                      </div>
                      <span className="px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-xs text-slate-600 dark:text-slate-400">
                        {filterItem.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl border border-primary-500/20 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button 
                    onClick={() => router.push('/dashboard/calendar/new')}
                    className="w-full flex items-center justify-center px-4 py-3 bg-primary-500/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-500/30 transition-colors"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Schedule Meeting
                  </button>
                  <button className="w-full flex items-center justify-center px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <Share2 className="w-5 h-5 mr-2" />
                    Share Calendar
                  </button>
                  <button className="w-full flex items-center justify-center px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <Download className="w-5 h-5 mr-2" />
                    Export Schedule
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </>
  );
}