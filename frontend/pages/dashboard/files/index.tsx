'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import Head from 'next/head';
import DashboardLayout from '../Layout';
import {
  Folder,
  File,
  FileText,
  Image,
  Video,
  Music,
  Archive,
  Code,
  Download,
  Upload,
  Trash2,
  Share2,
  Eye,
  MoreHorizontal,
  Search,
  Filter,
  Grid,
  List,
  FolderPlus,
  Plus,
  Cloud,
  Lock,
  Users,
  Calendar,
  Tag
} from 'lucide-react';
import { formatFileSize, formatDate } from '../../../utils/helpers/format';

interface FileItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  fileType?: 'document' | 'image' | 'video' | 'audio' | 'archive' | 'code' | 'other';
  size: number;
  uploadedBy: string;
  uploadedAt: Date;
  lastModified: Date;
  project?: string;
  tags: string[];
  shared: boolean;
  downloadUrl: string;
}

export default function FilesPage() {
  const router = useRouter();
  const [files, setFiles] = useState<FileItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [projectFilter, setProjectFilter] = useState('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [currentFolder, setCurrentFolder] = useState<string>('root');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // Mock data - Replace with API call
  useEffect(() => {
    setFiles([
      {
        id: '1',
        name: 'Project Requirements',
        type: 'file',
        fileType: 'document',
        size: 1024 * 1024 * 2, // 2MB
        uploadedBy: 'Alex Johnson',
        uploadedAt: new Date(2024, 5, 15),
        lastModified: new Date(2024, 5, 18),
        project: 'E-commerce Platform',
        tags: ['requirements', 'documentation'],
        shared: true,
        downloadUrl: '#'
      },
      {
        id: '2',
        name: 'UI Design Mockups',
        type: 'folder',
        size: 1024 * 1024 * 50, // 50MB
        uploadedBy: 'Sarah Williams',
        uploadedAt: new Date(2024, 5, 10),
        lastModified: new Date(2024, 5, 15),
        project: 'Mobile Banking App',
        tags: ['design', 'ui/ux'],
        shared: true,
        downloadUrl: '#'
      },
      {
        id: '3',
        name: 'Database Schema',
        type: 'file',
        fileType: 'document',
        size: 1024 * 512, // 512KB
        uploadedBy: 'Michael Chen',
        uploadedAt: new Date(2024, 5, 12),
        lastModified: new Date(2024, 5, 12),
        project: 'AI Chatbot System',
        tags: ['database', 'schema'],
        shared: false,
        downloadUrl: '#'
      },
      {
        id: '4',
        name: 'Logo Designs',
        type: 'folder',
        size: 1024 * 1024 * 10, // 10MB
        uploadedBy: 'Design Team',
        uploadedAt: new Date(2024, 5, 5),
        lastModified: new Date(2024, 5, 8),
        project: 'E-commerce Platform',
        tags: ['logo', 'branding'],
        shared: true,
        downloadUrl: '#'
      },
      {
        id: '5',
        name: 'API Documentation.pdf',
        type: 'file',
        fileType: 'document',
        size: 1024 * 1024 * 5, // 5MB
        uploadedBy: 'Alex Johnson',
        uploadedAt: new Date(2024, 5, 20),
        lastModified: new Date(2024, 5, 20),
        project: 'Mobile Banking App',
        tags: ['api', 'documentation'],
        shared: true,
        downloadUrl: '#'
      },
      {
        id: '6',
        name: 'Source Code',
        type: 'folder',
        size: 1024 * 1024 * 100, // 100MB
        uploadedBy: 'Development Team',
        uploadedAt: new Date(2024, 5, 1),
        lastModified: new Date(2024, 5, 19),
        project: 'E-commerce Platform',
        tags: ['code', 'source'],
        shared: false,
        downloadUrl: '#'
      },
      {
        id: '7',
        name: 'Meeting Recording.mp4',
        type: 'file',
        fileType: 'video',
        size: 1024 * 1024 * 150, // 150MB
        uploadedBy: 'Sarah Williams',
        uploadedAt: new Date(2024, 5, 18),
        lastModified: new Date(2024, 5, 18),
        project: 'Mobile Banking App',
        tags: ['meeting', 'recording'],
        shared: true,
        downloadUrl: '#'
      },
      {
        id: '8',
        name: 'Wireframes',
        type: 'folder',
        size: 1024 * 1024 * 15, // 15MB
        uploadedBy: 'Design Team',
        uploadedAt: new Date(2024, 4, 28),
        lastModified: new Date(2024, 5, 3),
        project: 'AI Chatbot System',
        tags: ['wireframes', 'design'],
        shared: true,
        downloadUrl: '#'
      }
    ]);
  }, []);

  const getFileIcon = (fileType?: string, isFolder: boolean = false) => {
    if (isFolder) return Folder;
    
    switch (fileType) {
      case 'document': return FileText;
      case 'image': return Image;
      case 'video': return Video;
      case 'audio': return Music;
      case 'archive': return Archive;
      case 'code': return Code;
      default: return File;
    }
  };

  const getFileColor = (fileType?: string, isFolder: boolean = false) => {
    if (isFolder) return 'text-yellow-500';
    
    switch (fileType) {
      case 'document': return 'text-blue-500';
      case 'image': return 'text-green-500';
      case 'video': return 'text-purple-500';
      case 'audio': return 'text-pink-500';
      case 'archive': return 'text-orange-500';
      case 'code': return 'text-red-500';
      default: return 'text-slate-500';
    }
  };

  const filteredFiles = files.filter(file => {
    // Search logic
    const matchesSearch = 
      file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
      file.project?.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Project filter logic
    if (projectFilter !== 'all' && file.project !== projectFilter) {
      return false;
    }
    
    return matchesSearch;
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          
          // Add uploaded file to list
          const newFile: FileItem = {
            id: Date.now().toString(),
            name: files[0].name,
            type: 'file',
            fileType: 'document',
            size: files[0].size,
            uploadedBy: 'You',
            uploadedAt: new Date(),
            lastModified: new Date(),
            tags: ['uploaded'],
            shared: false,
            downloadUrl: '#'
          };
          
          setFiles(prev => [newFile, ...prev]);
          return 0;
        }
        return prev + 10;
      });
    }, 100);
  };

  const totalSize = files.reduce((sum, file) => sum + file.size, 0);
  const sharedFiles = files.filter(file => file.shared).length;

  // Get unique projects for filter
  const uniqueProjects = Array.from(new Set(files.map(file => file.project).filter(Boolean)));

  return (
    <>
      <Head>
        <title>Files | Dashboard</title>
        <meta name="description" content="Manage and share project files" />
      </Head>

      <DashboardLayout
        title="Files"
        subtitle="Store, organize, and share project files"
        actions={
          <div className="flex items-center space-x-3">
            <label className="cursor-pointer">
              <input
                type="file"
                className="hidden"
                onChange={handleFileUpload}
                multiple
              />
              <div className="px-4 py-2 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center">
                <Upload className="w-4 h-4 mr-2" />
                Upload Files
              </div>
            </label>
            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center">
              <FolderPlus className="w-4 h-4 mr-2" />
              New Folder
            </button>
          </div>
        }
      >
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Cloud className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {formatFileSize(totalSize)}
              </div>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Total Storage Used</div>
            <div className="text-xs text-blue-600 dark:text-blue-400 mt-2">65% of 10GB used</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-green-500/10">
                <File className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {files.length}
              </div>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Total Files & Folders</div>
            <div className="text-xs text-green-600 dark:text-green-400 mt-2">+12 this week</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-purple-500/10">
                <Share2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {sharedFiles}
              </div>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-400">Shared Files</div>
            <div className="text-xs text-purple-600 dark:text-purple-400 mt-2">With 3 projects</div>
          </motion.div>
        </div>

        {/* Upload Progress */}
        {isUploading && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Upload className="w-5 h-5 text-primary-600 dark:text-primary-400 mr-3" />
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">Uploading files...</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Please wait while we upload your files</div>
                </div>
              </div>
              <div className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                {uploadProgress}%
              </div>
            </div>
            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${uploadProgress}%` }}
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
              />
            </div>
          </motion.div>
        )}

        {/* Search and Filters */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search files, folders, or tags..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
                <button
                  onClick={() => setView('grid')}
                  className={`p-2 rounded-md transition-colors ${
                    view === 'grid'
                      ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setView('list')}
                  className={`p-2 rounded-md transition-colors ${
                    view === 'list'
                      ? 'bg-white dark:bg-slate-600 text-slate-900 dark:text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title="List View"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="px-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Projects</option>
                {uniqueProjects.map(project => (
                  <option key={project} value={project}>{project}</option>
                ))}
              </select>

              <button className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button 
              onClick={() => setProjectFilter('all')}
              className={`px-3 py-1.5 rounded-full text-sm ${
                projectFilter === 'all'
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors'
              }`}
            >
              All ({files.length})
            </button>
            <button className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800/30 transition-colors">
              Documents ({files.filter(f => f.fileType === 'document').length})
            </button>
            <button className="px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm hover:bg-green-200 dark:hover:bg-green-800/30 transition-colors">
              Images ({files.filter(f => f.fileType === 'image').length})
            </button>
            <button className="px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-sm hover:bg-purple-200 dark:hover:bg-purple-800/30 transition-colors">
              Shared ({sharedFiles})
            </button>
            <button className="px-3 py-1.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full text-sm hover:bg-yellow-200 dark:hover:bg-yellow-800/30 transition-colors">
              Folders ({files.filter(f => f.type === 'folder').length})
            </button>
            
            {/* Project-specific quick filters */}
            {uniqueProjects.map(project => (
              <button
                key={project}
                onClick={() => setProjectFilter(project)}
                className={`px-3 py-1.5 rounded-full text-sm ${
                  projectFilter === project
                    ? 'bg-primary-500 text-white'
                    : 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 hover:bg-primary-200 dark:hover:bg-primary-800/30 transition-colors'
                }`}
              >
                {project} ({files.filter(f => f.project === project).length})
              </button>
            ))}
          </div>
        </div>

        {/* Files Grid/List */}
        {view === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFiles.map((file, index) => {
              const FileIcon = getFileIcon(file.fileType, file.type === 'folder');
              const fileColor = getFileColor(file.fileType, file.type === 'folder');
              
              return (
                <motion.div
                  key={file.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => file.type === 'folder' && setCurrentFolder(file.id)}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl ${fileColor.replace('text-', 'bg-')}/10`}>
                      <FileIcon className={`w-6 h-6 ${fileColor}`} />
                    </div>
                    <div className="flex items-center space-x-1">
                      {file.shared && (
                        <div className="p-1.5 rounded-lg bg-blue-500/10" title="Shared">
                          <Share2 className="w-4 h-4 text-blue-500" />
                        </div>
                      )}
                      <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </div>

                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2 truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {file.name}
                  </h3>

                  <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {formatDate(file.uploadedAt, { month: 'short', day: 'numeric' })}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      {file.uploadedBy}
                    </div>
                    {file.project && (
                      <div className="flex items-center">
                        <Tag className="w-4 h-4 mr-2" />
                        {file.project}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="text-sm font-medium">
                      {file.type === 'folder' ? `${file.name} folder` : formatFileSize(file.size)}
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle download
                        }}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle preview
                        }}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                        title="Preview"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Tags */}
                  {file.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {file.tags.slice(0, 2).map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {file.tags.length > 2 && (
                        <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 rounded text-xs">
                          +{file.tags.length - 2}
                        </span>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Name</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Size</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Type</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Modified</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Project</th>
                    <th className="text-left p-6 font-semibold text-slate-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFiles.map((file, index) => {
                    const FileIcon = getFileIcon(file.fileType, file.type === 'folder');
                    const fileColor = getFileColor(file.fileType, file.type === 'folder');
                    
                    return (
                      <tr
                        key={file.id}
                        className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors"
                      >
                        <td className="p-6">
                          <div className="flex items-center">
                            <FileIcon className={`w-5 h-5 ${fileColor} mr-3`} />
                            <div>
                              <div className="font-medium text-slate-900 dark:text-white">{file.name}</div>
                              <div className="text-sm text-slate-600 dark:text-slate-400">
                                Uploaded by {file.uploadedBy}
                              </div>
                            </div>
                            {file.shared && (
                              <Share2 className="w-4 h-4 text-blue-500 ml-3" />
                            )}
                          </div>
                        </td>
                        <td className="p-6">
                          <div className="font-medium">{formatFileSize(file.size)}</div>
                        </td>
                        <td className="p-6">
                          <span className="px-3 py-1 rounded-full text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400">
                            {file.type === 'folder' ? 'Folder' : file.fileType || 'File'}
                          </span>
                        </td>
                        <td className="p-6">
                          <div className="text-slate-600 dark:text-slate-400">
                            {formatDate(file.lastModified, { month: 'short', day: 'numeric' })}
                          </div>
                        </td>
                        <td className="p-6">
                          {file.project ? (
                            <span className="px-3 py-1 rounded-full text-xs bg-primary-500/10 text-primary-600 dark:text-primary-400">
                              {file.project}
                            </span>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="p-6">
                          <div className="flex items-center space-x-2">
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Download">
                              <Download className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="Preview">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors" title="More">
                              <MoreHorizontal className="w-4 h-4" />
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

        {filteredFiles.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <File className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No files found</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {searchTerm || projectFilter !== 'all' 
                ? 'Try adjusting your search terms or project filter' 
                : 'Upload your first file to get started'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <label className="cursor-pointer inline-flex">
                <input
                  type="file"
                  className="hidden"
                  onChange={handleFileUpload}
                />
                <div className="px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                  <Upload className="w-4 h-4 inline mr-2" />
                  Upload Files
                </div>
              </label>
              {(searchTerm || projectFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setProjectFilter('all');
                  }}
                  className="px-6 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        )}
      </DashboardLayout>
    </>
  );
}