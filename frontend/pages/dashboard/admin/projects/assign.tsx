'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Users,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  User,
  Mail,
  Code,
  Database,
  Smartphone,
  Shield,
  Globe,
  Clock,
  Star,
  ChevronRight,
  Plus,
  X,
  UserCheck,
  UserPlus
} from 'lucide-react';
import Sidebar from '../../../../components/Dashboard/Sidebar';
import Topbar from '../../../../components/Dashboard/Topbar';

interface Developer {
  _id: string;
  name: string;
  email: string;
  role: 'developer';
  profile: {
    skills: string[];
    experience: string;
    hourlyRate?: number;
    availability: 'available' | 'busy' | 'away';
    rating?: number;
    completedProjects: number;
  };
  isActive: boolean;
}

interface Project {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  requiredSkills: string[];
}

export default function AssignTeamPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const projectId = searchParams.get('projectId');

  const [developers, setDevelopers] = useState<Developer[]>([]);
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [selectedDevelopers, setSelectedDevelopers] = useState<string[]>([]);
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // TODO: Replace with actual API calls
      // Load project data
      const simulatedProject: Project = {
        _id: projectId || 'proj1',
        title: 'E-commerce Platform',
        description: 'A full-featured e-commerce platform with admin dashboard and payment integration.',
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'AWS'],
        requiredSkills: ['Frontend Development', 'Backend Development', 'Full Stack', 'API Development']
      };
      
      // Load developers data
      const simulatedDevelopers: Developer[] = [
        {
          _id: 'dev1',
          name: 'Alice Johnson',
          email: 'alice@ayonton.com',
          role: 'developer',
          profile: {
            skills: ['Frontend Development', 'React', 'TypeScript', 'UI/UX Design'],
            experience: '3-5 years',
            hourlyRate: 75,
            availability: 'available',
            rating: 4.8,
            completedProjects: 24
          },
          isActive: true
        },
        {
          _id: 'dev2',
          name: 'Bob Smith',
          email: 'bob@ayonton.com',
          role: 'developer',
          profile: {
            skills: ['Backend Development', 'Node.js', 'MongoDB', 'API Development', 'DevOps'],
            experience: '5-10 years',
            hourlyRate: 90,
            availability: 'busy',
            rating: 4.9,
            completedProjects: 32
          },
          isActive: true
        },
        {
          _id: 'dev3',
          name: 'Carol Davis',
          email: 'carol@ayonton.com',
          role: 'developer',
          profile: {
            skills: ['Full Stack', 'React', 'Node.js', 'AWS', 'Database Design'],
            experience: '3-5 years',
            hourlyRate: 85,
            availability: 'available',
            rating: 4.7,
            completedProjects: 18
          },
          isActive: true
        },
        {
          _id: 'dev4',
          name: 'David Wilson',
          email: 'david@ayonton.com',
          role: 'developer',
          profile: {
            skills: ['Mobile Development', 'React Native', 'iOS', 'Android'],
            experience: '1-3 years',
            hourlyRate: 65,
            availability: 'available',
            rating: 4.5,
            completedProjects: 12
          },
          isActive: true
        },
        {
          _id: 'dev5',
          name: 'Eva Martinez',
          email: 'eva@ayonton.com',
          role: 'developer',
          profile: {
            skills: ['UI/UX Design', 'Figma', 'Adobe XD', 'Frontend Development'],
            experience: '5-10 years',
            hourlyRate: 80,
            availability: 'away',
            rating: 4.8,
            completedProjects: 28
          },
          isActive: true
        }
      ];

      setProject(simulatedProject);
      setDevelopers(simulatedDevelopers);
      
      // Auto-select required skills
      setSelectedSkills(simulatedProject.requiredSkills);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'busy': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'away': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getAvailabilityIcon = (availability: string) => {
    switch (availability) {
      case 'available': return CheckCircle;
      case 'busy': return Clock;
      case 'away': return XCircle;
      default: return Clock;
    }
  };

  const filteredDevelopers = developers.filter(dev => {
    // Search filter
    if (searchQuery && 
        !dev.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !dev.email.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !dev.profile.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))) {
      return false;
    }
    
    // Skills filter
    if (selectedSkills.length > 0 && 
        !selectedSkills.some(skill => dev.profile.skills.includes(skill))) {
      return false;
    }
    
    // Availability filter
    if (availabilityFilter !== 'all' && dev.profile.availability !== availabilityFilter) {
      return false;
    }
    
    return true;
  });

  const toggleDeveloperSelection = (developerId: string) => {
    setSelectedDevelopers(prev =>
      prev.includes(developerId)
        ? prev.filter(id => id !== developerId)
        : [...prev, developerId]
    );
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const getSkillMatchPercentage = (developer: Developer) => {
    if (!project || project.requiredSkills.length === 0) return 0;
    const matchedSkills = project.requiredSkills.filter(skill => 
      developer.profile.skills.includes(skill)
    );
    return Math.round((matchedSkills.length / project.requiredSkills.length) * 100);
  };

  const handleAssignTeam = async () => {
    try {
      // TODO: Implement API call to assign team to project
      console.log('Assigning developers:', selectedDevelopers, 'to project:', projectId);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Redirect back to project
      router.push(`/dashboard/admin/projects/${projectId}`);
    } catch (error) {
      console.error('Error assigning team:', error);
    }
  };

  const allSkills = Array.from(new Set(developers.flatMap(dev => dev.profile.skills)));

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        <Sidebar role="admin" />
        <Topbar title="Assign Team" subtitle="Loading..." />
        <main className="lg:ml-64 pt-20 p-6">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-6">
              <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded animate-pulse"></div>
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                  <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                </div>
                <div className="space-y-6">
                  <div className="h-48 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                  <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-xl animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar role="admin" />
      <Topbar 
        title="Assign Team"
        subtitle={project ? `Project: ${project.title}` : 'Select a project'}
        actions={
          <div className="flex items-center space-x-3">
            <button
              onClick={() => router.push(`/dashboard/admin/projects/${projectId}`)}
              className="flex items-center px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </button>
            <button
              onClick={handleAssignTeam}
              disabled={selectedDevelopers.length === 0}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <UserCheck className="w-4 h-4 mr-2" />
              Assign Selected ({selectedDevelopers.length})
            </button>
          </div>
        }
      />

      <main className="lg:ml-64 pt-20 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Project Info */}
          {project && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {project.title}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Required Skills:
                    </span>
                    {project.requiredSkills.map(skill => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <button
                    onClick={() => router.push(`/dashboard/admin/projects/${projectId}`)}
                    className="flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                  >
                    View Project Details
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Developers List */}
            <div className="lg:col-span-2 space-y-6">
              {/* Filters */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search developers by name, email, or skills..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <select
                      value={availabilityFilter}
                      onChange={(e) => setAvailabilityFilter(e.target.value)}
                      className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                    >
                      <option value="all">All Availability</option>
                      <option value="available">Available</option>
                      <option value="busy">Busy</option>
                      <option value="away">Away</option>
                    </select>
                  </div>
                </div>

                {/* Selected Skills */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Filter by Skills
                    </span>
                    {selectedSkills.length > 0 && (
                      <button
                        onClick={() => setSelectedSkills([])}
                        className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                      >
                        Clear all
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allSkills.map(skill => (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={`px-3 py-1.5 rounded-lg border text-sm transition-all ${
                          selectedSkills.includes(skill)
                            ? 'bg-primary-500 text-white border-primary-500'
                            : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-primary-500'
                        }`}
                      >
                        {skill}
                        {selectedSkills.includes(skill) && (
                          <X className="w-3 h-3 ml-1 inline" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Developers Grid */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    Available Developers ({filteredDevelopers.length})
                  </h3>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    {selectedDevelopers.length} selected
                  </div>
                </div>

                {filteredDevelopers.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                      No developers found
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      Try adjusting your search or filters
                    </p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {filteredDevelopers.map(developer => {
                      const AvailabilityIcon = getAvailabilityIcon(developer.profile.availability);
                      const matchPercentage = getSkillMatchPercentage(developer);
                      
                      return (
                        <motion.div
                          key={developer._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`border rounded-xl p-4 cursor-pointer transition-all ${
                            selectedDevelopers.includes(developer._id)
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                          }`}
                          onClick={() => toggleDeveloperSelection(developer._id)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-start space-x-3">
                              <div className="relative">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center">
                                  <span className="font-bold text-white">
                                    {developer.name.charAt(0)}
                                  </span>
                                </div>
                                {selectedDevelopers.includes(developer._id) && (
                                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                                    <CheckCircle className="w-3 h-3 text-white" />
                                  </div>
                                )}
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-900 dark:text-white">
                                  {developer.name}
                                </h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                  {developer.email}
                                </p>
                                <div className="flex items-center mt-1">
                                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs mr-2 ${getAvailabilityColor(developer.profile.availability)}`}>
                                    <AvailabilityIcon className="w-3 h-3 mr-1" />
                                    {developer.profile.availability}
                                  </span>
                                  {developer.profile.rating && (
                                    <div className="flex items-center text-xs text-slate-600 dark:text-slate-400">
                                      <Star className="w-3 h-3 mr-1 text-yellow-500 fill-current" />
                                      {developer.profile.rating}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Skills Match */}
                          {project && (
                            <div className="mt-4">
                              <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-600 dark:text-slate-400">
                                  Skills Match
                                </span>
                                <span className="font-semibold text-slate-900 dark:text-white">
                                  {matchPercentage}%
                                </span>
                              </div>
                              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${
                                    matchPercentage >= 80 ? 'bg-green-500' :
                                    matchPercentage >= 50 ? 'bg-blue-500' :
                                    matchPercentage >= 30 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${matchPercentage}%` }}
                                ></div>
                              </div>
                            </div>
                          )}

                          {/* Skills */}
                          <div className="mt-3">
                            <div className="flex flex-wrap gap-1">
                              {developer.profile.skills.slice(0, 3).map(skill => (
                                <span
                                  key={skill}
                                  className={`px-2 py-1 rounded text-xs ${
                                    project?.requiredSkills.includes(skill)
                                      ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400'
                                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                                  }`}
                                >
                                  {skill}
                                </span>
                              ))}
                              {developer.profile.skills.length > 3 && (
                                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs">
                                  +{developer.profile.skills.length - 3}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Stats */}
                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                            <div className="text-xs text-slate-600 dark:text-slate-400">
                              {developer.profile.experience}
                            </div>
                            {developer.profile.hourlyRate && (
                              <div className="font-semibold text-slate-900 dark:text-white">
                                ${developer.profile.hourlyRate}/hr
                              </div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Selection Summary */}
            <div className="space-y-6">
              {/* Selected Developers */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Selected Team ({selectedDevelopers.length})
                </h3>
                
                {selectedDevelopers.length === 0 ? (
                  <div className="text-center py-8">
                    <UserPlus className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <p className="text-slate-600 dark:text-slate-400">
                      Select developers to build your team
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {developers
                      .filter(dev => selectedDevelopers.includes(dev._id))
                      .map(developer => (
                        <div key={developer._id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                          <div className="flex items-center">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3">
                              <span className="font-bold text-white text-xs">
                                {developer.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <div className="font-medium text-slate-900 dark:text-white text-sm">
                                {developer.name}
                              </div>
                              <div className="text-xs text-slate-600 dark:text-slate-400">
                                {developer.profile.skills.slice(0, 2).join(', ')}
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleDeveloperSelection(developer._id);
                            }}
                            className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded"
                          >
                            <X className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      ))}
                  </div>
                )}

                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={handleAssignTeam}
                    disabled={selectedDevelopers.length === 0}
                    className="w-full flex items-center justify-center px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <UserCheck className="w-4 h-4 mr-2" />
                    Assign Selected Team
                  </button>
                </div>
              </div>

              {/* Team Recommendations */}
              {project && (
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    Recommended Roles
                  </h3>
                  <div className="space-y-4">
                    {project.requiredSkills.map((skill, index) => {
                      const matchedDevelopers = developers.filter(dev =>
                        dev.profile.skills.includes(skill) && 
                        dev.profile.availability === 'available'
                      );
                      
                      return (
                        <div key={skill} className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-slate-900 dark:text-white">
                              {skill}
                            </span>
                            <span className="text-xs px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded">
                              Required
                            </span>
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400">
                            {matchedDevelopers.length} available developer{matchedDevelopers.length !== 1 ? 's' : ''}
                          </div>
                          {matchedDevelopers.length > 0 && (
                            <div className="flex -space-x-2 mt-2">
                              {matchedDevelopers.slice(0, 3).map(dev => (
                                <div
                                  key={dev._id}
                                  className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center border-2 border-white dark:border-slate-800"
                                  title={dev.name}
                                >
                                  <span className="text-xs font-bold text-white">
                                    {dev.name.charAt(0)}
                                  </span>
                                </div>
                              ))}
                              {matchedDevelopers.length > 3 && (
                                <div className="w-6 h-6 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center border-2 border-white dark:border-slate-800 text-xs">
                                  +{matchedDevelopers.length - 3}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tips */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-200 dark:border-blue-800 p-6">
                <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-3">
                  Tips for Building a Great Team
                </h3>
                <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-400">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                    Match skills to project requirements
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                    Consider developer availability
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                    Balance experience levels
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                    Check past project ratings
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export const getServerSideProps = async () => {
  return { props: {} };
};