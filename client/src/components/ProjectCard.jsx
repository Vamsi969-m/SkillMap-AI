import React from 'react';
import { Code, Briefcase, Rocket, Star, GitBranch } from 'lucide-react';

function ProjectCard({ item, variant = 'default' }) {
  // Handle both string and object project formats
  const getProjectContent = () => {
    if (typeof item === 'string') return { title: item, description: null, difficulty: null };
    if (item.title) return { 
      title: item.title, 
      description: item.description || null,
      difficulty: item.difficulty || item.level || null,
      techStack: item.techStack || item.technologies || null
    };
    if (item.name) return { 
      title: item.name, 
      description: item.description || null,
      difficulty: item.difficulty || null
    };
    return { title: JSON.stringify(item), description: null, difficulty: null };
  };

  const content = getProjectContent();
  
  const getDifficultyColor = (difficulty) => {
    if (!difficulty) return 'bg-gray-100 text-gray-600';
    const diff = difficulty.toLowerCase();
    if (diff === 'beginner' || diff === 'easy') return 'bg-green-100 text-green-700';
    if (diff === 'intermediate' || diff === 'medium') return 'bg-yellow-100 text-yellow-700';
    if (diff === 'advanced' || diff === 'hard') return 'bg-red-100 text-red-700';
    return 'bg-gray-100 text-gray-600';
  };

  const variants = {
    default: 'bg-gradient-to-r from-purple-50 to-white border-purple-200 hover:border-purple-300',
    compact: 'bg-white border-purple-100 hover:border-purple-200',
    detailed: 'bg-gradient-to-br from-purple-50 via-white to-pink-50 border-purple-200'
  };

  return (
    <div className={`${variants[variant]} border rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-200 group`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
          {variant === 'detailed' ? (
            <Rocket className="w-5 h-5 text-white" />
          ) : (
            <Code className="w-5 h-5 text-white" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-800 text-base">{content.title}</h3>
            {content.difficulty && (
              <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(content.difficulty)}`}>
                {content.difficulty}
              </span>
            )}
          </div>
          {content.description && (
            <p className="text-gray-600 text-sm mt-1 leading-relaxed">{content.description}</p>
          )}
          {content.techStack && Array.isArray(content.techStack) && content.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {content.techStack.slice(0, 3).map((tech, idx) => (
                <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                  {tech}
                </span>
              ))}
              {content.techStack.length > 3 && (
                <span className="text-xs text-gray-400">+{content.techStack.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;