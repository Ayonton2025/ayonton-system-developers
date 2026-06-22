'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  MessageSquare,
  Send,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  User,
  Users,
  Building,
  Calendar,
  Paperclip,
  Star,
  StarOff,
  Archive,
  Trash2,
  Bell,
  BellOff,
  Eye,
  EyeOff,
  ChevronRight,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { formatDate, formatRelativeTime } from '../../../utils/helpers/format';

interface Message {
  id: string;
  sender: {
    name: string;
    avatar?: string;
    role: string;
  };
  recipients: string[];
  subject: string;
  preview: string;
  body: string;
  timestamp: Date;
  read: boolean;
  important: boolean;
  attachments: number;
  category: 'project' | 'support' | 'team' | 'announcement' | 'other';
  project?: string;
}

export default function MessagesPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedMessages, setSelectedMessages] = useState<string[]>([]);

  // Messages will be loaded from API - currently empty state until messages are received
  // useEffect hook removed - no mock data, just empty array

  const filteredMessages = messages.filter(message => {
    const matchesSearch = 
      message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.sender.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.preview.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.project?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || message.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const unreadCount = messages.filter(m => !m.read).length;
  const importantCount = messages.filter(m => m.important).length;

  const toggleMessageRead = (id: string) => {
    setMessages(messages.map(msg =>
      msg.id === id ? { ...msg, read: !msg.read } : msg
    ));
  };

  const toggleMessageImportant = (id: string) => {
    setMessages(messages.map(msg =>
      msg.id === id ? { ...msg, important: !msg.important } : msg
    ));
  };

  const selectAllMessages = () => {
    if (selectedMessages.length === filteredMessages.length) {
      setSelectedMessages([]);
    } else {
      setSelectedMessages(filteredMessages.map(m => m.id));
    }
  };

  return (
    <>
      <Head>
        <title>Messages | Dashboard</title>
        <meta name="description" content="Manage your communications" />
      </Head>

      <DashboardLayout
        title="Messages"
        subtitle="Communicate with your team and support"
        actions={
          <button
            onClick={() => router.push('/dashboard/messages/new')}
            className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Message
          </button>
        }
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Messages List */}
          <div className="lg:col-span-2">
            {/* Stats & Filters */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search messages..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="all">All Categories</option>
                    <option value="project">Project</option>
                    <option value="support">Support</option>
                    <option value="team">Team</option>
                    <option value="announcement">Announcement</option>
                    <option value="other">Other</option>
                  </select>

                  <button className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                    <Filter className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Quick Filters */}
              <div className="flex flex-wrap gap-2 mt-4">
                <button
                  onClick={() => setCategoryFilter('all')}
                  className={`px-3 py-1.5 rounded-full text-sm ${
                    categoryFilter === 'all'
                      ? 'bg-primary-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  All ({messages.length})
                </button>
                <button
                  onClick={() => setSelectedMessages(messages.filter(m => !m.read).map(m => m.id))}
                  className={`px-3 py-1.5 rounded-full text-sm ${
                    selectedMessages.length === unreadCount && unreadCount > 0
                      ? 'bg-blue-500 text-white'
                      : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                  }`}
                >
                  Unread ({unreadCount})
                </button>
                <button
                  onClick={() => setSelectedMessages(messages.filter(m => m.important).map(m => m.id))}
                  className={`px-3 py-1.5 rounded-full text-sm ${
                    selectedMessages.length === importantCount && importantCount > 0
                      ? 'bg-yellow-500 text-white'
                      : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                  }`}
                >
                  Important ({importantCount})
                </button>
                <button
                  onClick={() => setCategoryFilter('project')}
                  className={`px-3 py-1.5 rounded-full text-sm ${
                    categoryFilter === 'project'
                      ? 'bg-green-500 text-white'
                      : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                  }`}
                >
                  Project ({messages.filter(m => m.category === 'project').length})
                </button>
              </div>
            </div>

            {/* Messages List */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedMessages.length === filteredMessages.length && filteredMessages.length > 0}
                      onChange={selectAllMessages}
                      className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
                    />
                    <span className="ml-3 text-sm text-slate-600 dark:text-slate-400">
                      {selectedMessages.length > 0 ? `${selectedMessages.length} selected` : 'Select all'}
                    </span>
                  </div>
                  {selectedMessages.length > 0 && (
                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <Archive className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-700">
                {filteredMessages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => router.push(`/dashboard/messages/${message.id}`)}
                    className={`p-6 cursor-pointer transition-colors ${
                      message.read
                        ? 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/30'
                        : 'bg-blue-50 dark:bg-blue-900/10 hover:bg-blue-100 dark:hover:bg-blue-900/20'
                    }`}
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mr-4">
                        <input
                          type="checkbox"
                          checked={selectedMessages.includes(message.id)}
                          onChange={(e) => {
                            e.stopPropagation();
                            setSelectedMessages(prev =>
                              prev.includes(message.id)
                                ? prev.filter(id => id !== message.id)
                                : [...prev, message.id]
                            );
                          }}
                          className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                              <span className="font-bold text-white text-sm">
                                {message.sender.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <div className="flex items-center">
                                <span className={`font-semibold ${
                                  message.read ? 'text-slate-900 dark:text-white' : 'text-primary-600 dark:text-primary-400'
                                }`}>
                                  {message.sender.name}
                                </span>
                                {message.important && (
                                  <Star className="w-4 h-4 text-yellow-500 ml-2" />
                                )}
                                {!message.read && (
                                  <span className="ml-2 w-2 h-2 bg-primary-500 rounded-full"></span>
                                )}
                              </div>
                              <div className="text-sm text-slate-600 dark:text-slate-400">
                                {message.sender.role}
                                {message.project && ` • ${message.project}`}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center space-x-3">
                            <span className="text-sm text-slate-500 dark:text-slate-400">
                              {formatRelativeTime(message.timestamp)}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleMessageImportant(message.id);
                              }}
                              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              title={message.important ? 'Mark as normal' : 'Mark as important'}
                            >
                              {message.important ? (
                                <Star className="w-4 h-4 text-yellow-500" />
                              ) : (
                                <StarOff className="w-4 h-4 text-slate-400" />
                              )}
                            </button>
                          </div>
                        </div>

                        <h3 className={`font-semibold mb-2 ${
                          message.read ? 'text-slate-900 dark:text-white' : 'text-primary-600 dark:text-primary-400'
                        }`}>
                          {message.subject}
                        </h3>

                        <p className="text-slate-600 dark:text-slate-400 mb-3 line-clamp-2">
                          {message.preview}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                              <Users className="w-4 h-4 mr-2" />
                              {message.recipients.length} recipients
                            </div>
                            {message.attachments > 0 && (
                              <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                                <Paperclip className="w-4 h-4 mr-2" />
                                {message.attachments} attachment{message.attachments !== 1 ? 's' : ''}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center space-x-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleMessageRead(message.id);
                              }}
                              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              title={message.read ? 'Mark as unread' : 'Mark as read'}
                            >
                              {message.read ? (
                                <EyeOff className="w-4 h-4 text-slate-400" />
                              ) : (
                                <Eye className="w-4 h-4 text-slate-400" />
                              )}
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                // Handle more options
                              }}
                              className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                              title="More options"
                            >
                              <MoreHorizontal className="w-4 h-4 text-slate-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {filteredMessages.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <MessageSquare className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No messages found</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {searchTerm ? 'Try adjusting your search terms' : 'Send your first message to get started'}
                </p>
                <button
                  onClick={() => router.push('/dashboard/messages/new')}
                  className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  <Plus className="w-4 h-4 inline mr-2" />
                  New Message
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Quick Actions & Stats */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Message Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg mr-3">
                      <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">Total Messages</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">This month</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{messages.length}</div>
                </div>

                <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 bg-red-100 dark:bg-red-800 rounded-lg mr-3">
                      <Bell className="w-5 h-5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">Unread</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Requires attention</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">{unreadCount}</div>
                </div>

                <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <div className="flex items-center">
                    <div className="p-2 bg-yellow-100 dark:bg-yellow-800 rounded-lg mr-3">
                      <Star className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">Important</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Priority messages</div>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{importantCount}</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl border border-primary-500/20 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => router.push('/dashboard/messages/new')}
                  className="w-full flex items-center justify-center px-4 py-3 bg-primary-500/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-500/30 transition-colors"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Compose Message
                </button>
                <button className="w-full flex items-center justify-center px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  <Archive className="w-5 h-5 mr-2" />
                  Archive Selected
                </button>
                <button className="w-full flex items-center justify-center px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                  <Trash2 className="w-5 h-5 mr-2" />
                  Delete Selected
                </button>
              </div>
            </div>

            {/* Recent Contacts */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Recent Contacts</h3>
              <div className="space-y-3">
                {Array.from(new Set(messages.map(m => m.sender.name)))
                  .slice(0, 4)
                  .map((senderName, index) => {
                    const sender = messages.find(m => m.sender.name === senderName)?.sender;
                    return (
                      <button
                        key={index}
                        onClick={() => router.push(`/dashboard/messages/new?to=${senderName}`)}
                        className="w-full flex items-center p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg transition-colors"
                      >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                          <span className="font-bold text-white">
                            {senderName.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1 text-left">
                          <div className="font-medium text-slate-900 dark:text-white">{senderName}</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400">{sender?.role}</div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Notification Settings */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Notifications</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Bell className="w-5 h-5 text-slate-400 mr-3" />
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">Email Notifications</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Receive email alerts</div>
                    </div>
                  </div>
                  <div className="relative inline-block w-12 h-6">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-12 h-6 bg-slate-300 dark:bg-slate-700 rounded-full peer-checked:bg-primary-500 transition-colors"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MessageSquare className="w-5 h-5 text-slate-400 mr-3" />
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">Push Notifications</div>
                      <div className="text-sm text-slate-600 dark:text-slate-400">Browser notifications</div>
                    </div>
                  </div>
                  <div className="relative inline-block w-12 h-6">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-12 h-6 bg-slate-300 dark:bg-slate-700 rounded-full peer-checked:bg-primary-500 transition-colors"></div>
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}