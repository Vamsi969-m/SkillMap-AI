import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight, Clock, Target, Zap, Layers } from 'lucide-react';

function TopicCard({ item, index, variant = 'default' }) {
  const [expanded, setExpanded] = useState(false);
  
  const getTopicContent = () => {
    if (typeof item === 'string') return { title: item, subtopics: null, duration: null, description: null };
    if (item.title) return { 
      title: item.title, 
      subtopics: item.subtopics || item.topics || item.items || null,
      duration: item.duration || item.estimatedTime || null,
      description: item.description || null,
      difficulty: item.difficulty || null
    };
    if (item.name) return { 
      title: item.name, 
      subtopics: item.subtopics || null,
      duration: item.duration || null
    };
    return { title: String(item), subtopics: null };
  };

  const content = getTopicContent();
  const hasSubtopics = content.subtopics && Array.isArray(content.subtopics) && content.subtopics.length > 0;

  const variants = {
    default: 'bg-white border-emerald-200',
    gradient: 'bg-gradient-to-r from-emerald-50 to-white border-emerald-200',
    detailed: 'bg-gradient-to-br from-emerald-50 via-white to-teal-50 border-emerald-200'
  };

  if (variant === 'detailed') {
    return (
      <div className="group">
        <div className="relative pl-8 pb-4">
          {index !== undefined && (
            <div className="absolute left-0 top-1 w-6 h-6 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white text-xs font-bold">{index + 1}</span>
            </div>
          )}
          <div 
            className={`${variants[variant]} border rounded-xl p-5 transition-all cursor-pointer hover:shadow-lg`}
            onClick={() => hasSubtopics && setExpanded(!expanded)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-gray-800 text-lg">{content.title}</h3>
                  {content.difficulty && (
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      content.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                      content.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {content.difficulty}
                    </span>
                  )}
                </div>
                {content.description && (
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">{content.description}</p>
                )}
                {content.duration && (
                  <div className="flex items-center gap-1 mt-3 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>Estimated: {content.duration}</span>
                  </div>
                )}
              </div>
              {hasSubtopics && (
                <div className="flex-shrink-0 ml-3">
                  {expanded ? (
                    <ChevronDown className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-emerald-600" />
                  )}
                </div>
              )}
            </div>
            
            {expanded && hasSubtopics && (
              <div className="mt-4 pt-4 border-t border-emerald-200">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-semibold text-gray-800">Topics covered:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {content.subtopics.map((sub, idx) => (
                    <span key={idx} className="text-sm bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-lg border border-emerald-300 font-medium">
                      {typeof sub === 'string' ? sub : sub.title || sub.name || String(sub)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${variants[variant]} border rounded-xl p-4 transition-all hover:shadow-md`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center shadow-md">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800 text-base">{content.title}</h3>
          {content.description && (
            <p className="text-gray-600 text-sm mt-1">{content.description}</p>
          )}
          {hasSubtopics && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {content.subtopics.slice(0, 3).map((sub, idx) => (
                <span key={idx} className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
                  {typeof sub === 'string' ? sub : sub.title || String(sub)}
                </span>
              ))}
              {content.subtopics.length > 3 && (
                <span className="text-xs text-gray-500">+{content.subtopics.length - 3} more</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export { TopicCard as default };