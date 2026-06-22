// frontend/pages/dashboard/team/index.tsx

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  Users,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  Briefcase,
  Target,
  Award,
  Star,
  Clock,
  Zap,
  Activity,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  Filter,
  Search,
  Grid,
  List,
  Download,
  Printer,
  Share2,
  Eye,
  Edit,
  Trash2,
  Copy,
  RefreshCw,
  ChevronRight,
  ChevronDown,
  Plus,
  X,
  CheckCircle,
  AlertCircle,
  Settings,
  Lock,
  Globe,
  MapPin,
  Coffee,
  MessageSquare,
  Video,
  Headphones,
  FileText,
  Database,
  Cloud,
  Code,
  Smartphone,
  Bot,
  Shield,
  GitMerge,
  Building,
  Palette,
  Server,
  Wifi,
  Terminal,
  Cpu,
  Brain,
  GitBranch,
  Layers,
  Package,
  Truck,
  ShoppingCart,
  CreditCard,
  Receipt,
  HelpCircle,
  Info,
  BookOpen
} from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'developer' | 'designer' | 'qa' | 'project_manager' | 'client';
  department: 'development' | 'design' | 'qa' | 'management' | 'sales' | 'support';
  status: 'active' | 'inactive' | 'away' | 'on_leave';
  avatar: string;
  joined: string;
  lastActive: string;
  hoursWorked: number;
  tasksCompleted: number;
  productivity: number;
  skills: string[];
  projects: string[];
  availability: 'available' | 'busy' | 'away' | 'offline';
  performance: number;
}

export default function TeamPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  // Mock team data
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Alex Johnson',
      email: 'alex@ayonton.com',
      role: 'admin',
      department: 'management',
      status: 'active',
      avatar: 'AJ',
      joined: '2023-01-15',
      lastActive: '2024-05-20 14:30',
      hoursWorked: 1560,
      tasksCompleted: 245,
      productivity: 92,
      skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
      projects: ['E-commerce Platform', 'Banking App'],
      availability: 'available',
      performance: 4.8
    },
    {
      id: '2',
      name: 'Sarah Williams',
      email: 'sarah@ayonton.com',
      role: 'developer',
      department: 'development',
      status: 'active',
      avatar: 'SW',
      joined: '2023-03-10',
      lastActive: '2024-05-20 13:45',
      hoursWorked: 1420,
      tasksCompleted: 198,
      productivity: 88,
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      projects: ['AI Chatbot', 'Data Analytics'],
      availability: 'busy',
      performance: 4.6
    },
    {
      id: '3',
      name: 'Michael Chen',
      email: 'michael@ayonton.com',
      role: 'designer',
      department: 'design',
      status: 'active',
      avatar: 'MC',
      joined: '2023-05-22',
      lastActive: '2024-05-19 16:20',
      hoursWorked: 1280,
      tasksCompleted: 167,
      productivity: 85,
      skills: ['Figma', 'UI/UX', 'Prototyping', 'Illustration'],
      projects: ['Mobile App Design', 'Website Redesign'],
      availability: 'available',
      performance: 4.7
    },
    {
      id: '4',
      name: 'Emma Davis',
      email: 'emma@ayonton.com',
      role: 'qa',
      department: 'qa',
      status: 'active',
      avatar: 'ED',
      joined: '2023-07-18',
      lastActive: '2024-05-20 10:15',
      hoursWorked: 1120,
      tasksCompleted: 189,
      productivity: 90,
      skills: ['Testing', 'Automation', 'Selenium', 'Jest'],
      projects: ['Security Testing', 'Performance Testing'],
      availability: 'away',
      performance: 4.5
    },
    {
      id: '5',
      name: 'David Kim',
      email: 'david@ayonton.com',
      role: 'project_manager',
      department: 'management',
      status: 'active',
      avatar: 'DK',
      joined: '2023-09-05',
      lastActive: '2024-05-20 15:45',
      hoursWorked: 980,
      tasksCompleted: 156,
      productivity: 82,
      skills: ['Agile', 'Scrum', 'Jira', 'Project Planning'],
      projects: ['Enterprise Solution', 'Cloud Migration'],
      availability: 'available',
      performance: 4.4
    },
    {
      id: '6',
      name: 'Priya Sharma',
      email: 'priya@ayonton.com',
      role: 'developer',
      department: 'development',
      status: 'on_leave',
      avatar: 'PS',
      joined: '2023-11-30',
      lastActive: '2024-05-15 09:30',
      hoursWorked: 860,
      tasksCompleted: 134,
      productivity: 78,
      skills: ['Java', 'Spring Boot', 'Microservices', 'Kubernetes'],
      projects: ['Backend API', 'System Integration'],
      availability: 'offline',
      performance: 4.2
    },
  ]);

  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    role: 'developer' as TeamMember['role'],
    department: 'development' as TeamMember['department'],
  });

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = 
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesRole = roleFilter === 'all' || member.role === roleFilter;
    const matchesDepartment = departmentFilter === 'all' || member.department === departmentFilter;
    const matchesStatus = statusFilter === 'all' || member.status === statusFilter;
    
    return matchesSearch && matchesRole && matchesDepartment && matchesStatus;
  });

  const stats = {
    total: teamMembers.length,
    active: teamMembers.filter(m => m.status === 'active').length,
    onLeave: teamMembers.filter(m => m.status === 'on_leave').length,
    avgProductivity: teamMembers.reduce((acc, m) => acc + m.productivity, 0) / teamMembers.length,
    totalHours: teamMembers.reduce((acc, m) => acc + m.hoursWorked, 0),
    totalTasks: teamMembers.reduce((acc, m) => acc + m.tasksCompleted, 0),
  };

  const handleAddMember = () => {
    if (!newMember.name.trim() || !newMember.email.trim()) return;

    const member: TeamMember = {
      id: `member-${Date.now()}`,
      name: newMember.name,
      email: newMember.email,
      role: newMember.role,
      department: newMember.department,
      status: 'active',
      avatar: newMember.name.split(' ').map(n => n[0]).join(''),
      joined: new Date().toISOString().split('T')[0],
      lastActive: new Date().toISOString(),
      hoursWorked: 0,
      tasksCompleted: 0,
      productivity: 0,
      skills: [],
      projects: [],
      availability: 'available',
      performance: 0
    };

    setTeamMembers([member, ...teamMembers]);
    setNewMember({ name: '', email: '', role: 'developer', department: 'development' });
    setShowAddModal(false);
  };

  const handleRemoveMember = (id: string) => {
    setTeamMembers(teamMembers.filter(member => member.id !== id));
  };

  const getRoleColor = (role: string) => {
    switch(role) {
      case 'admin': return 'bg-purple-500/20 text-purple-600 dark:text-purple-400';
      case 'developer': return 'bg-blue-500/20 text-blue-600 dark:text-blue-400';
      case 'designer': return 'bg-pink-500/20 text-pink-600 dark:text-pink-400';
      case 'qa': return 'bg-green-500/20 text-green-600 dark:text-green-400';
      case 'project_manager': return 'bg-orange-500/20 text-orange-600 dark:text-orange-400';
      default: return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-500/20 text-green-600 dark:text-green-400';
      case 'inactive': return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
      case 'away': return 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400';
      case 'on_leave': return 'bg-blue-500/20 text-blue-600 dark:text-blue-400';
      default: return 'bg-gray-500/20 text-gray-600 dark:text-gray-400';
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch(availability) {
      case 'available': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'away': return 'bg-orange-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getDepartmentIcon = (department: string) => {
    switch(department) {
      case 'development': return Code;
      case 'design': return Palette;
      case 'qa': return Shield;
      case 'management': return Briefcase;
      case 'sales': return Users;
      case 'support': return Headphones;
      default: return Users;
    }
  };

  return (
    <>
      <Head>
        <title>Team Management | Dashboard</title>
        <meta name="description" content="Manage your team members and permissions" />
      </Head>

      <DashboardLayout
        title="Team Management"
        subtitle="Manage team members, roles, and performance"
        actions={
          <div className="flex items-center space-x-3">
            <button className="hidden md:flex items-center px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Member
            </button>
          </div>
        }
      >
        {/* Add Member Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-md w-full border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Add Team Member</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={newMember.email}
                    onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                    className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="member@company.com"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Role
                    </label>
                    <select
                      value={newMember.role}
                      onChange={(e) => setNewMember({...newMember, role: e.target.value as any})}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="admin">Admin</option>
                      <option value="developer">Developer</option>
                      <option value="designer">Designer</option>
                      <option value="qa">QA Engineer</option>
                      <option value="project_manager">Project Manager</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Department
                    </label>
                    <select
                      value={newMember.department}
                      onChange={(e) => setNewMember({...newMember, department: e.target.value as any})}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="development">Development</option>
                      <option value="design">Design</option>
                      <option value="qa">QA</option>
                      <option value="management">Management</option>
                      <option value="sales">Sales</option>
                      <option value="support">Support</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-8">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-2 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddMember}
                  className="px-6 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                  disabled={!newMember.name.trim() || !newMember.email.trim()}
                >
                  Add Member
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-primary-500/10">
                <Users className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.total}</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Total Members</div>
            <div className="text-xs text-green-600 dark:text-green-400 mt-2">
              {stats.active} active, {stats.onLeave} on leave
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-green-500/10">
                <Activity className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.avgProductivity.toFixed(1)}%</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Avg Productivity</div>
            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-4">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                style={{ width: `${stats.avgProductivity}%` }}
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {Math.floor(stats.totalHours / 160)}
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">FTE (Full Time Equivalent)</div>
            <div className="text-xs text-blue-600 dark:text-blue-400 mt-2">
              {stats.totalHours.toLocaleString()} total hours
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-purple-500/10">
                <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.totalTasks}</div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Tasks Completed</div>
            <div className="text-xs text-purple-600 dark:text-purple-400 mt-2">
              Avg {Math.round(stats.totalTasks / stats.total)} per member
            </div>
          </motion.div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search team members by name, email, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-3">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Roles</option>
                <option value="admin">Admin</option>
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="qa">QA Engineer</option>
                <option value="project_manager">Project Manager</option>
              </select>

              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Departments</option>
                <option value="development">Development</option>
                <option value="design">Design</option>
                <option value="qa">QA</option>
                <option value="management">Management</option>
                <option value="sales">Sales</option>
                <option value="support">Support</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="away">Away</option>
                <option value="on_leave">On Leave</option>
              </select>

              <button className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <Filter className="w-5 h-5" />
              </button>

              <div className="flex items-center bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-3 ${viewMode === 'grid' ? 'bg-white dark:bg-slate-800' : ''}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-3 ${viewMode === 'list' ? 'bg-white dark:bg-slate-800' : ''}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setRoleFilter('all')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                roleFilter === 'all' ? 'bg-primary-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              All ({teamMembers.length})
            </button>
            <button
              onClick={() => setRoleFilter('developer')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                roleFilter === 'developer' ? 'bg-blue-500 text-white' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
              }`}
            >
              Developers ({teamMembers.filter(m => m.role === 'developer').length})
            </button>
            <button
              onClick={() => setRoleFilter('designer')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                roleFilter === 'designer' ? 'bg-pink-500 text-white' : 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400'
              }`}
            >
              Designers ({teamMembers.filter(m => m.role === 'designer').length})
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'active' ? 'bg-green-500 text-white' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
              }`}
            >
              Active ({stats.active})
            </button>
            <button
              onClick={() => setStatusFilter('on_leave')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                statusFilter === 'on_leave' ? 'bg-blue-500 text-white' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
              }`}
            >
              On Leave ({stats.onLeave})
            </button>
          </div>
        </div>

        {/* Team Members Display */}
        {viewMode === 'grid' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-slate-300 dark:hover:border-slate-600 transition-colors group cursor-pointer"
                onClick={() => setSelectedMember(member)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                      <span className="font-bold text-white text-xl">{member.avatar}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{member.email}</p>
                      <div className="flex items-center mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs ${getRoleColor(member.role)} mr-2`}>
                          {member.role.replace('_', ' ')}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(member.status)}`}>
                          {member.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                      <MoreHorizontal className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {member.hoursWorked}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Hours</div>
                  </div>
                  <div className="text-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {member.tasksCompleted}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Tasks</div>
                  </div>
                  <div className="text-center p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {member.productivity}%
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">Productivity</div>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <div className="text-sm text-slate-600 dark:text-slate-400 mb-2">Skills</div>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs text-slate-700 dark:text-slate-300">
                        {skill}
                      </span>
                    ))}
                    {member.skills.length > 3 && (
                      <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs text-slate-700 dark:text-slate-300">
                        +{member.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                  <div className="flex items-center">
                    <div className={`w-2 h-2 rounded-full mr-2 ${getAvailabilityColor(member.availability)}`} />
                    <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">
                      {member.availability}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Message">
                      <MessageSquare className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="View Profile">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveMember(member.id);
                      }}
                      className="p-1 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-lg transition-colors text-red-600 dark:text-red-400"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-white">Member</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-white">Role</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-white">Department</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-white">Status</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-white">Productivity</th>
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMembers.map((member, index) => {
                    const DepartmentIcon = getDepartmentIcon(member.department);
                    return (
                      <tr 
                        key={member.id} 
                        className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
                        onClick={() => setSelectedMember(member)}
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-4">
                              <span className="font-bold text-white">{member.avatar}</span>
                            </div>
                            <div>
                              <div className="font-semibold text-slate-900 dark:text-white">{member.name}</div>
                              <div className="text-sm text-slate-600 dark:text-slate-400">{member.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 rounded-full text-xs ${getRoleColor(member.role)}`}>
                            {member.role.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <DepartmentIcon className="w-4 h-4 text-slate-400 mr-2" />
                            <span className="capitalize">{member.department}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <div className={`w-2 h-2 rounded-full mr-2 ${getAvailabilityColor(member.availability)}`} />
                            <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(member.status)}`}>
                              {member.status.replace('_', ' ')}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <div className="w-24 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mr-3">
                              <div
                                className={`h-full ${
                                  member.productivity >= 90 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                                  member.productivity >= 80 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                                  member.productivity >= 70 ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                                  'bg-gradient-to-r from-red-500 to-pink-500'
                                }`}
                                style={{ width: `${member.productivity}%` }}
                              />
                            </div>
                            <span className="font-medium">{member.productivity}%</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Message">
                              <MessageSquare className="w-4 h-4" />
                            </button>
                            <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="View Profile">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRemoveMember(member.id);
                              }}
                              className="p-1 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-lg transition-colors text-red-600 dark:text-red-400"
                              title="Remove"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {filteredMembers.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Users className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">No team members found</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first team member'}
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-8 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              <UserPlus className="w-5 h-5 inline mr-2" />
              Add Team Member
            </button>
          </div>
        )}

        {/* Selected Member Modal */}
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 max-w-4xl w-full border border-slate-200 dark:border-slate-700 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-6">
                    <span className="font-bold text-white text-3xl">{selectedMember.avatar}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedMember.name}</h3>
                    <p className="text-slate-600 dark:text-slate-400">{selectedMember.email}</p>
                    <div className="flex items-center mt-2">
                      <span className={`px-3 py-1 rounded-full text-sm ${getRoleColor(selectedMember.role)} mr-3`}>
                        {selectedMember.role.replace('_', ' ')}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(selectedMember.status)}`}>
                        {selectedMember.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div>
                  {/* Performance Stats */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6 mb-6">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Performance Overview</h4>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm text-slate-600 dark:text-slate-400">Productivity</span>
                          <span className="font-medium">{selectedMember.productivity}%</span>
                        </div>
                        <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              selectedMember.productivity >= 90 ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                              selectedMember.productivity >= 80 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                              selectedMember.productivity >= 70 ? 'bg-gradient-to-r from-yellow-500 to-amber-500' :
                              'bg-gradient-to-r from-red-500 to-pink-500'
                            }`}
                            style={{ width: `${selectedMember.productivity}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                            {selectedMember.hoursWorked}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">Hours Worked</div>
                        </div>
                        <div className="text-center p-3 bg-white dark:bg-slate-800 rounded-lg">
                          <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                            {selectedMember.tasksCompleted}
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">Tasks Completed</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Skills & Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedMember.skills.map((skill, index) => (
                        <span key={index} className="px-3 py-2 bg-white dark:bg-slate-800 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div>
                  {/* Projects */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6 mb-6">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Active Projects</h4>
                    <div className="space-y-3">
                      {selectedMember.projects.map((project, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-lg">
                          <div className="flex items-center">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary-500/20 to-accent-500/20 flex items-center justify-center mr-3">
                              <Briefcase className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                            </div>
                            <span className="font-medium">{project}</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      ))}
                      {selectedMember.projects.length === 0 && (
                        <p className="text-slate-600 dark:text-slate-400 text-sm">No active projects assigned</p>
                      )}
                    </div>
                  </div>

                  {/* Contact & Actions */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-6">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Contact & Actions</h4>
                    <div className="space-y-3">
                      <button className="w-full flex items-center justify-center p-3 bg-white dark:bg-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <MessageSquare className="w-4 h-4 mr-3" />
                        Send Message
                      </button>
                      <button className="w-full flex items-center justify-center p-3 bg-white dark:bg-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <Video className="w-4 h-4 mr-3" />
                        Schedule Video Call
                      </button>
                      <button className="w-full flex items-center justify-center p-3 bg-white dark:bg-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <FileText className="w-4 h-4 mr-3" />
                        View Performance Report
                      </button>
                      <button 
                        onClick={() => handleRemoveMember(selectedMember.id)}
                        className="w-full flex items-center justify-center p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                      >
                        <UserMinus className="w-4 h-4 mr-3" />
                        Remove from Team
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </DashboardLayout>
    </>
  );
}