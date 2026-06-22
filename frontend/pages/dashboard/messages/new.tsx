'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  ArrowLeft,
  Send,
  Paperclip,
  X,
  User,
  Users,
  Building,
  Search,
  Plus,
  Trash2,
  Bold,
  Italic,
  List,
  Link,
  Smile,
  Image,
  Code,
  Eye,
  ChevronRight
} from 'lucide-react';

interface Recipient {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface Attachment {
  id: string;
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
}

export default function NewMessagePage() {
  const router = useRouter();
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestedRecipients, setSuggestedRecipients] = useState<Recipient[]>([]);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  // Mock data - Replace with API call
  useEffect(() => {
    // Load suggested recipients
    setSuggestedRecipients([
      { id: '1', name: 'Alex Johnson', email: 'alex@ayonton.com', role: 'Lead Developer' },
      { id: '2', name: 'Sarah Williams', email: 'sarah@ayonton.com', role: 'Security Specialist' },
      { id: '3', name: 'Michael Chen', email: 'michael@ayonton.com', role: 'AI Engineer' },
      { id: '4', name: 'Emma Davis', email: 'emma@ayonton.com', role: 'UX Designer' },
      { id: '5', name: 'Support Team', email: 'support@ayonton.com', role: 'Customer Support' },
      { id: '6', name: 'Design Team', email: 'design@ayonton.com', role: 'Design Department' },
      { id: '7', name: 'Development Team', email: 'dev@ayonton.com', role: 'Development Department' },
    ]);
  }, []);

  // Filter suggested recipients based on search
  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = suggestedRecipients.filter(recipient =>
        !recipients.some(r => r.id === recipient.id) &&
        (recipient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         recipient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
         recipient.role.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setSuggestedRecipients(filtered);
    }
  }, [searchTerm, recipients]);

  const addRecipient = (recipient: Recipient) => {
    if (!recipients.some(r => r.id === recipient.id)) {
      setRecipients([...recipients, recipient]);
      setSearchTerm('');
    }
  };

  const removeRecipient = (id: string) => {
    setRecipients(recipients.filter(r => r.id !== id));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach(file => {
      const newAttachment: Attachment = {
        id: Date.now().toString(),
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl: URL.createObjectURL(file)
      };
      setAttachments([...attachments, newAttachment]);
    });
  };

  const removeAttachment = (id: string) => {
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const handleSend = async () => {
    if (!recipients.length || !subject.trim() || !message.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSending(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In real app, send to API
    console.log('Sending message:', {
      recipients: recipients.map(r => ({ name: r.name, email: r.email })),
      subject,
      message,
      attachments: attachments.length
    });
    
    setIsSending(false);
    router.push('/dashboard/messages');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' bytes';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
  };

  return (
    <>
      <Head>
        <title>New Message | Dashboard</title>
        <meta name="description" content="Compose a new message" />
      </Head>

      <DashboardLayout
        title="New Message"
        subtitle="Compose and send messages to your team"
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push('/dashboard/messages')}
              className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </button>
            <button
              onClick={handleSend}
              disabled={isSending}
              className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </>
              )}
            </button>
          </div>
        }
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Message Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
              {/* Recipients */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  To: <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  {/* Selected Recipients */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {recipients.map(recipient => (
                      <div
                        key={recipient.id}
                        className="inline-flex items-center px-3 py-1.5 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-full"
                      >
                        <User className="w-3 h-3 mr-2" />
                        <span className="text-sm">{recipient.name}</span>
                        <button
                          onClick={() => removeRecipient(recipient.id)}
                          className="ml-2 hover:text-primary-800 dark:hover:text-primary-300"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Search Input */}
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search team members by name or email..."
                      className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  {/* Suggestions Dropdown */}
                  {searchTerm && suggestedRecipients.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {suggestedRecipients.map(recipient => (
                        <button
                          key={recipient.id}
                          onClick={() => addRecipient(recipient)}
                          className="w-full flex items-center p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                        >
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                            <span className="font-bold text-white text-sm">
                              {recipient.name.charAt(0)}
                            </span>
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-medium text-slate-900 dark:text-white">{recipient.name}</div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">{recipient.email}</div>
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{recipient.role}</div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Quick Add Buttons */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <button
                    onClick={() => addRecipient({ id: 'team', name: 'Development Team', email: 'dev@ayonton.com', role: 'Team' })}
                    className="text-xs px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    + Development Team
                  </button>
                  <button
                    onClick={() => addRecipient({ id: 'design', name: 'Design Team', email: 'design@ayonton.com', role: 'Team' })}
                    className="text-xs px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    + Design Team
                  </button>
                  <button
                    onClick={() => addRecipient({ id: 'support', name: 'Support Team', email: 'support@ayonton.com', role: 'Team' })}
                    className="text-xs px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    + Support Team
                  </button>
                </div>
              </div>

              {/* Subject */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Subject: <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Enter message subject..."
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Message Editor */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-slate-900 dark:text-white">
                    Message: <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setPreviewMode(!previewMode)}
                      className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                      title={previewMode ? 'Edit mode' : 'Preview mode'}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <div className="flex items-center space-x-1">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Bold">
                        <Bold className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Italic">
                        <Italic className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="List">
                        <List className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Link">
                        <Link className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Code">
                        <Code className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {previewMode ? (
                  <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 min-h-48">
                    <div className="prose dark:prose-invert max-w-none">
                      <pre className="whitespace-pre-wrap font-sans text-slate-900 dark:text-slate-300">
                        {message || 'No message content to preview'}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={12}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none font-mono"
                    placeholder="Type your message here... (Markdown supported)"
                  />
                )}
              </div>

              {/* Attachments */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  Attachments
                </label>
                
                {/* File Upload Area */}
                <label className="block cursor-pointer">
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                  <div className="p-8 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg text-center hover:border-primary-500 dark:hover:border-primary-500 transition-colors">
                    <Paperclip className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <div className="font-medium text-slate-900 dark:text-white mb-2">
                      Drop files here or click to upload
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      Supports images, documents, PDFs up to 10MB each
                    </div>
                  </div>
                </label>

                {/* Attachments List */}
                {attachments.length > 0 && (
                  <div className="mt-4 space-y-3">
                    {attachments.map(attachment => (
                      <div
                        key={attachment.id}
                        className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-200 dark:border-slate-700"
                      >
                        <div className="flex items-center">
                          <Paperclip className="w-5 h-5 text-slate-400 mr-3" />
                          <div>
                            <div className="font-medium text-slate-900 dark:text-white">
                              {attachment.name}
                            </div>
                            <div className="text-sm text-slate-600 dark:text-slate-400">
                              {formatFileSize(attachment.size)} • {attachment.type}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => removeAttachment(attachment.id)}
                          className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Send Options */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center space-x-4">
                  <label className="flex items-center cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500" defaultChecked />
                    <span className="ml-2 text-sm text-slate-700 dark:text-slate-300">Save as draft</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 text-primary-600 rounded border-slate-300 focus:ring-primary-500" defaultChecked />
                    <span className="ml-2 text-sm text-slate-700 dark:text-slate-300">Request read receipt</span>
                  </label>
                </div>
                <button
                  onClick={handleSend}
                  disabled={isSending || !recipients.length || !subject.trim() || !message.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isSending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Tools & Templates */}
          <div className="space-y-6">
            {/* Quick Templates */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Quick Templates</h3>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setSubject('Project Update Request');
                    setMessage('Hi Team,\n\nCould you please provide an update on the project progress? I would appreciate:\n\n1. Current status\n2. Any blockers\n3. Next milestones\n\nThanks!');
                  }}
                  className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="font-medium text-slate-900 dark:text-white">Project Update</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Request project progress update</div>
                </button>
                <button
                  onClick={() => {
                    setSubject('Meeting Request');
                    setMessage('Hi,\n\nI would like to schedule a meeting to discuss:\n\n- Project progress\n- Next steps\n- Any concerns\n\nPlease let me know your availability this week.\n\nBest regards');
                  }}
                  className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="font-medium text-slate-900 dark:text-white">Meeting Request</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Schedule a project meeting</div>
                </button>
                <button
                  onClick={() => {
                    setSubject('Feedback Request');
                    setMessage('Hello,\n\nI would appreciate your feedback on:\n\n- Design mockups\n- Implementation approach\n- Timeline estimates\n\nPlease review and let me know your thoughts.\n\nThank you!');
                  }}
                  className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="font-medium text-slate-900 dark:text-white">Feedback Request</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Request feedback on deliverables</div>
                </button>
                <button
                  onClick={() => {
                    setSubject('Support Ticket');
                    setMessage('Support Team,\n\nI am experiencing an issue with:\n\n- [Describe the issue]\n- [Steps to reproduce]\n- [Expected vs actual behavior]\n\nPlease assist with resolving this issue.\n\nThanks!');
                  }}
                  className="w-full text-left p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                >
                  <div className="font-medium text-slate-900 dark:text-white">Support Request</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Create a support ticket</div>
                </button>
              </div>
            </div>

            {/* Recent Projects */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Recent Projects</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mr-3">
                    <Building className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-slate-900 dark:text-white">E-commerce Platform</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Active • 75% complete</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </button>
                <button className="w-full flex items-center p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mr-3">
                    <Building className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-slate-900 dark:text-white">Mobile Banking App</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Active • 90% complete</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </button>
                <button className="w-full flex items-center p-3 hover:bg-slate-50 dark:hover:bg-slate-700/30 rounded-lg transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mr-3">
                    <Building className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-slate-900 dark:text-white">AI Chatbot System</div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">Planning • 15% complete</div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Formatting Tips */}
            <div className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl border border-primary-500/20 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Formatting Tips</h3>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-center">
                  <Bold className="w-4 h-4 mr-3" />
                  <span>**bold** for bold text</span>
                </div>
                <div className="flex items-center">
                  <Italic className="w-4 h-4 mr-3" />
                  <span>*italic* for italic text</span>
                </div>
                <div className="flex items-center">
                  <List className="w-4 h-4 mr-3" />
                  <span>- for bullet points</span>
                </div>
                <div className="flex items-center">
                  <Link className="w-4 h-4 mr-3" />
                  <span>[text](url) for links</span>
                </div>
                <div className="flex items-center">
                  <Code className="w-4 h-4 mr-3" />
                  <span>`code` for inline code</span>
                </div>
              </div>
            </div>

            {/* Message Stats */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Message Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Recipients:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{recipients.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Characters:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{message.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Words:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{message.trim() ? message.trim().split(/\s+/).length : 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Attachments:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{attachments.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </>
  );
}