'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  ArrowLeft,
  Reply,
  Forward,
  Archive,
  Trash2,
  MoreHorizontal,
  Star,
  StarOff,
  Paperclip,
  Download,
  User,
  Users,
  Calendar,
  Clock,
  ChevronRight,
  Mail,
  Phone,
  Building,
  Eye,
  EyeOff,
  Printer,
  Share2,
  Copy
} from 'lucide-react';
import { formatDate, formatRelativeTime } from '../../../utils/helpers/format';

interface Message {
  id: string;
  sender: {
    name: string;
    avatar?: string;
    role: string;
    email: string;
    phone?: string;
  };
  recipients: Array<{
    name: string;
    email: string;
    role?: string;
  }>;
  subject: string;
  body: string;
  timestamp: Date;
  read: boolean;
  important: boolean;
  attachments: Array<{
    name: string;
    size: number;
    type: string;
    url: string;
  }>;
  category: 'project' | 'support' | 'team' | 'announcement' | 'other';
  project?: string;
  replies?: Message[];
}

export default function MessageDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [message, setMessage] = useState<Message | null>(null);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState('');
  const [showReplyBox, setShowReplyBox] = useState(false);

  // Mock data - Replace with API call
  useEffect(() => {
    if (id) {
      // Simulate API call
      setTimeout(() => {
        setMessage({
          id: id as string,
          sender: {
            name: 'Alex Johnson',
            role: 'Lead Developer',
            email: 'alex@ayonton.com',
            phone: '+1 (555) 123-4567'
          },
          recipients: [
            { name: 'You', email: 'client@example.com', role: 'Client' },
            { name: 'Sarah Williams', email: 'sarah@ayonton.com', role: 'Security Specialist' }
          ],
          subject: 'Design Review Ready for E-commerce Platform',
          body: `Dear Team,

I'm pleased to announce that the UI/UX designs for the E-commerce Platform project are now complete and ready for your review.

**Key Highlights:**
- Modern, responsive design optimized for all devices
- Intuitive user journey with streamlined checkout process
- Integration with our design system for consistency
- Accessibility compliance (WCAG 2.1 AA)

**Next Steps:**
1. Please review the attached design files
2. Provide feedback by EOD Friday
3. Schedule a review meeting for next week

**Attached Files:**
- Complete design mockups (Figma)
- User flow diagrams
- Style guide and component library

We believe these designs will provide an excellent foundation for development. Your feedback is crucial to ensure we meet all requirements before moving to the development phase.

Best regards,
Alex Johnson
Lead Developer
Ayonton Systems`,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          read: false,
          important: true,
          attachments: [
            { name: 'design-mockups.fig', size: 1024 * 1024 * 15, type: 'design', url: '#' },
            { name: 'user-flow.pdf', size: 1024 * 512, type: 'document', url: '#' },
            { name: 'style-guide.pdf', size: 1024 * 1024 * 2, type: 'document', url: '#' }
          ],
          category: 'project',
          project: 'E-commerce Platform',
          replies: [
            {
              id: 'reply-1',
              sender: {
                name: 'You',
                role: 'Client',
                email: 'client@example.com'
              },
              recipients: [{ name: 'Alex Johnson', email: 'alex@ayonton.com' }],
              subject: 'Re: Design Review Ready for E-commerce Platform',
              body: 'Thanks Alex! The designs look great. I have a few minor suggestions:\n\n1. Can we make the checkout button more prominent?\n2. Add a quick view option for products\n3. Consider adding a dark mode toggle\n\nOverall, excellent work!',
              timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
              read: true,
              important: false,
              attachments: [],
              category: 'project'
            }
          ]
        });
        setLoading(false);
      }, 500);
    }
  }, [id]);

  const handleReply = () => {
    if (!replyText.trim()) return;

    const newReply: Message = {
      id: `reply-${Date.now()}`,
      sender: {
        name: 'You',
        role: 'Client',
        email: 'client@example.com'
      },
      recipients: [{ name: message!.sender.name, email: message!.sender.email }],
      subject: `Re: ${message!.subject}`,
      body: replyText,
      timestamp: new Date(),
      read: true,
      important: false,
      attachments: [],
      category: message!.category
    };

    setMessage(prev => ({
      ...prev!,
      replies: [...(prev!.replies || []), newReply]
    }));
    setReplyText('');
    setShowReplyBox(false);
  };

  const toggleImportant = () => {
    setMessage(prev => prev ? { ...prev, important: !prev.important } : null);
  };

  const markAsRead = () => {
    setMessage(prev => prev ? { ...prev, read: !prev.read } : null);
  };

  if (loading) {
    return (
      <DashboardLayout title="Message Details" subtitle="Loading message...">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600 dark:text-slate-400">Loading message details...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!message) {
    return (
      <DashboardLayout title="Message Not Found" subtitle="The requested message could not be found">
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
            <Trash2 className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Message Not Found</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            The message you're looking for doesn't exist or has been deleted.
          </p>
          <button
            onClick={() => router.push('/dashboard/messages')}
            className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            <ArrowLeft className="w-4 h-4 inline mr-2" />
            Back to Messages
          </button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Head>
        <title>{message.subject} | Message Details</title>
        <meta name="description" content={`Message: ${message.subject}`} />
      </Head>

      <DashboardLayout
        title={message.subject}
        subtitle={`From ${message.sender.name} • ${formatRelativeTime(message.timestamp)}`}
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/messages')}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </button>
            <button
              onClick={() => setShowReplyBox(true)}
              className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
            >
              <Reply className="w-4 h-4 mr-2" />
              Reply
            </button>
          </div>
        }
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Message Content */}
          <div className="lg:col-span-2">
            {/* Message Header */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 mb-6">
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                    <span className="font-bold text-white text-lg">
                      {message.sender.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center mb-2">
                      <h2 className="text-xl font-bold text-slate-900 dark:text-white mr-3">
                        {message.sender.name}
                      </h2>
                      {message.important && (
                        <Star className="w-5 h-5 text-yellow-500" />
                      )}
                      {!message.read && (
                        <span className="ml-2 w-3 h-3 bg-primary-500 rounded-full"></span>
                      )}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        {message.sender.email}
                      </div>
                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-2" />
                        {message.sender.role} • Ayonton Systems
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleImportant}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    title={message.important ? 'Mark as normal' : 'Mark as important'}
                  >
                    {message.important ? (
                      <Star className="w-5 h-5 text-yellow-500" />
                    ) : (
                      <StarOff className="w-5 h-5 text-slate-400" />
                    )}
                  </button>
                  <button
                    onClick={markAsRead}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    title={message.read ? 'Mark as unread' : 'Mark as read'}
                  >
                    {message.read ? (
                      <EyeOff className="w-5 h-5 text-slate-400" />
                    ) : (
                      <Eye className="w-5 h-5 text-slate-400" />
                    )}
                  </button>
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    <MoreHorizontal className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
              </div>

              {/* Message Metadata */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Users className="w-5 h-5 text-slate-400 mr-3" />
                    <div className="font-semibold text-slate-900 dark:text-white">Recipients</div>
                  </div>
                  <div className="space-y-2">
                    {message.recipients.map((recipient, index) => (
                      <div key={index} className="text-sm text-slate-600 dark:text-slate-400">
                        <span className="font-medium">{recipient.name}</span> • {recipient.email}
                        {recipient.role && ` • ${recipient.role}`}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Calendar className="w-5 h-5 text-slate-400 mr-3" />
                    <div className="font-semibold text-slate-900 dark:text-white">Message Details</div>
                  </div>
                  <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      Sent: {formatDate(message.timestamp, {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                        hour: 'numeric',
                        minute: 'numeric'
                      })}
                    </div>
                    {message.project && (
                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-2" />
                        Project: {message.project}
                      </div>
                    )}
                    <div className="flex items-center">
                      <Paperclip className="w-4 h-4 mr-2" />
                      {message.attachments.length} attachment{message.attachments.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                </div>
              </div>

              {/* Message Body */}
              <div className="mb-8">
                <div className="prose dark:prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-slate-900 dark:text-slate-300">
                    {message.body}
                  </pre>
                </div>
              </div>

              {/* Attachments */}
              {message.attachments.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                    <Paperclip className="w-5 h-5 mr-2" />
                    Attachments ({message.attachments.length})
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {message.attachments.map((attachment, index) => (
                      <div
                        key={index}
                        className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-200 dark:border-slate-700"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <Paperclip className="w-5 h-5 text-slate-400 mr-3" />
                            <div>
                              <div className="font-medium text-slate-900 dark:text-white">
                                {attachment.name}
                              </div>
                              <div className="text-sm text-slate-600 dark:text-slate-400">
                                {(attachment.size / 1024 / 1024).toFixed(2)} MB • {attachment.type}
                              </div>
                            </div>
                          </div>
                          <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Message Actions */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowReplyBox(true)}
                    className="px-4 py-2 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-500/20 transition-colors flex items-center"
                  >
                    <Reply className="w-4 h-4 mr-2" />
                    Reply
                  </button>
                  <button className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex items-center">
                    <Forward className="w-4 h-4 mr-2" />
                    Forward
                  </button>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    <Archive className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Reply Box */}
            {showReplyBox && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Reply to {message.sender.name}</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Your Reply
                    </label>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      rows={6}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      placeholder="Type your reply here..."
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <Paperclip className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setShowReplyBox(false)}
                        className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleReply}
                        className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-colors"
                      >
                        Send Reply
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Replies */}
            {message.replies && message.replies.length > 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
                  Replies ({message.replies.length})
                </h3>
                <div className="space-y-6">
                  {message.replies.map((reply, index) => (
                    <motion.div
                      key={reply.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-700"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                            <span className="font-bold text-white">
                              {reply.sender.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900 dark:text-white">
                              {reply.sender.name}
                            </div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">
                              {formatRelativeTime(reply.timestamp)}
                            </div>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                          <MoreHorizontal className="w-4 h-4 text-slate-400" />
                        </button>
                      </div>
                      <div className="prose dark:prose-invert max-w-none">
                        <pre className="whitespace-pre-wrap font-sans text-slate-900 dark:text-slate-300">
                          {reply.body}
                        </pre>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Actions & Info */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Message Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowReplyBox(true)}
                  className="w-full flex items-center justify-center px-4 py-3 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-500/20 transition-colors"
                >
                  <Reply className="w-5 h-5 mr-2" />
                  Reply
                </button>
                <button className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  <Forward className="w-5 h-5 mr-2" />
                  Forward
                </button>
                <button
                  onClick={toggleImportant}
                  className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  {message.important ? (
                    <>
                      <StarOff className="w-5 h-5 mr-2" />
                      Mark as Normal
                    </>
                  ) : (
                    <>
                      <Star className="w-5 h-5 mr-2" />
                      Mark as Important
                    </>
                  )}
                </button>
                <button
                  onClick={markAsRead}
                  className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  {message.read ? (
                    <>
                      <Eye className="w-5 h-5 mr-2" />
                      Mark as Unread
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-5 h-5 mr-2" />
                      Mark as Read
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Sender Information */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Sender Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                    <span className="font-bold text-white text-lg">
                      {message.sender.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{message.sender.name}</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">{message.sender.role}</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                    <Mail className="w-4 h-4 mr-3" />
                    {message.sender.email}
                  </div>
                  {message.sender.phone && (
                    <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                      <Phone className="w-4 h-4 mr-3" />
                      {message.sender.phone}
                    </div>
                  )}
                </div>
                <button className="w-full text-center py-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                  View Full Profile →
                </button>
              </div>
            </div>

            {/* Project Information */}
            {message.project && (
              <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl border border-primary-500/20 p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Related Project</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                    <div className="font-bold text-slate-900 dark:text-white mb-2">{message.project}</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      E-commerce Platform Development
                    </div>
                    <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                      <Clock className="w-4 h-4 mr-2" />
                      Active • 75% complete
                    </div>
                  </div>
                  <button
                    onClick={() => router.push(`/dashboard/projects/1`)}
                    className="w-full text-center py-3 bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    Go to Project
                  </button>
                </div>
              </div>
            )}

            {/* Export Options */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Export</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  <Printer className="w-5 h-5 mr-2" />
                  Print Conversation
                </button>
                <button className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  <Download className="w-5 h-5 mr-2" />
                  Download as PDF
                </button>
                <button className="w-full flex items-center justify-center px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
                  <Share2 className="w-5 h-5 mr-2" />
                  Share Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}