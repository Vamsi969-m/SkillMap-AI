// pages/LearningDashboard.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import YouTubeCard from '../components/YouTubeCard';
import ProjectCard from '../components/ProjectCard';
import ResourceCard from '../components/ResourceCard';

// Sample data - replace with your actual data from API
const sampleData = {
  youtubeVideos: [
    {
      title: "Complete React Tutorial for Beginners",
      channelName: "FreeCodeCamp",
      url: "https://youtube.com/watch?v=demo1",
      videoId: "demo1",
      description: "Learn React from scratch with this comprehensive 10-hour course."
    },
    {
      title: "Advanced JavaScript Concepts",
      channelName: "Web Dev Simplified",
      url: "https://youtube.com/watch?v=demo2",
      videoId: "demo2",
      description: "Master closures, prototypes, async patterns and more."
    },
    {
      title: "UI/UX Design Masterclass",
      channelName: "The Futur",
      url: "https://youtube.com/watch?v=demo3",
      videoId: "demo3",
      description: "Learn design principles from industry experts."
    }
  ],
  projects: [
    {
      name: "E-Commerce Dashboard",
      description: "Build a full-stack e-commerce admin dashboard with analytics",
      difficulty: "Intermediate",
      techStack: ["React", "Node.js", "MongoDB", "Tailwind"],
      url: "https://github.com/demo/ecommerce-dashboard"
    },
    {
      name: "AI Image Generator",
      description: "Create an AI-powered image generation app using OpenAI API",
      difficulty: "Advanced",
      techStack: ["Next.js", "OpenAI", "Tailwind", "Vercel"],
      url: "https://github.com/demo/ai-image-gen"
    },
    {
      name: "Personal Portfolio",
      description: "Build a modern developer portfolio with animations",
      difficulty: "Beginner",
      techStack: ["HTML", "CSS", "JavaScript", "GSAP"],
      url: "https://github.com/demo/portfolio"
    }
  ],
  resources: [
    {
      title: "The Complete JavaScript Guide",
      description: "A comprehensive guide covering all JavaScript concepts",
      type: "Course",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
    },
    {
      title: "System Design Interview",
      description: "Learn how to design large-scale systems",
      type: "Book",
      source: "Alex Xu",
      url: "https://example.com/system-design"
    },
    {
      title: "Figma UI Kit",
      description: "Free UI components and templates for your next project",
      type: "Tool",
      source: "Figma Community",
      url: "https://figma.com/community"
    }
  ]
};

function LearningDashboard() {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All', icon: '📊' },
    { id: 'videos', label: 'YouTube', icon: '🎬' },
    { id: 'projects', label: 'Projects', icon: '💻' },
    { id: 'resources', label: 'Resources', icon: '📚' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const renderContent = () => {
    if (activeTab === 'all' || activeTab === 'videos') {
      return (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">🎬</span>
            <h2 className="text-lg font-semibold text-gray-800">YouTube Resources</h2>
            <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">
              {sampleData.youtubeVideos.length} videos
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {sampleData.youtubeVideos.map((video, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <YouTubeCard item={video} />
              </motion.div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50/30">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Your Learning Dashboard
            </h1>
            <p className="text-emerald-100 text-sm md:text-base">
              Curated content to accelerate your learning journey
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-t-lg transition-all duration-200 ${
                activeTab === tab.id
                  ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50/50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content Sections */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {(activeTab === 'all' || activeTab === 'videos') && renderContent()}
          
          {(activeTab === 'all' || activeTab === 'projects') && (
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">💻</span>
                <h2 className="text-lg font-semibold text-gray-800">Hands-on Projects</h2>
                <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                  {sampleData.projects.length} projects
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                {sampleData.projects.map((project, idx) => (
                  <motion.div key={idx} variants={itemVariants}>
                    <ProjectCard item={project} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'resources') && (
            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">📚</span>
                <h2 className="text-lg font-semibold text-gray-800">Learning Resources</h2>
                <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full">
                  {sampleData.resources.length} resources
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {sampleData.resources.map((resource, idx) => (
                  <motion.div key={idx} variants={itemVariants}>
                    <ResourceCard item={resource} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Empty State */}
        {activeTab !== 'all' && 
         ((activeTab === 'videos' && sampleData.youtubeVideos.length === 0) ||
          (activeTab === 'projects' && sampleData.projects.length === 0) ||
          (activeTab === 'resources' && sampleData.resources.length === 0)) && (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">🔍</div>
            <p className="text-gray-500">No content available in this section yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LearningDashboard;