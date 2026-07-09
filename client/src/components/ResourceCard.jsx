import React from 'react';
import { BookOpen, FileText, Link2, Download, ExternalLink, Clock } from 'lucide-react';

function ResourceCard({ item, variant = 'default' }) {
  // Handle both string and object resource formats
  const getResourceContent = () => {
    if (typeof item === 'string') return { title: item, url: null, type: null, duration: null };
    if (item.title) return { 
      title: item.title, 
      url: item.url || item.link || null,
      type: item.type || item.resourceType || 'article',
      duration: item.duration || item.readTime || null,
      author: item.author || null
    };
    if (item.name) return { 
      title: item.name, 
      url: item.url || null,
      type: item.type || 'resource'
    };
    return { title: JSON.stringify(item), url: null, type: null };
  };

  const content = getResourceContent();
  
  const getTypeIcon = () => {
    const type = content.type?.toLowerCase() || '';
    if (type.includes('pdf') || type.includes('document')) return <FileText className="w-4 h-4" />;
    if (type.includes('link') || type.includes('url')) return <ExternalLink className="w-4 h-4" />;
    if (type.includes('download')) return <Download className="w-4 h-4" />;
    return <BookOpen className="w-4 h-4" />;
  };

  const getTypeColor = () => {
    const type = content.type?.toLowerCase() || '';
    if (type.includes('pdf')) return 'from-red-500 to-orange-500';
    if (type.includes('article')) return 'from-blue-500 to-cyan-500';
    if (type.includes('document')) return 'from-green-500 to-emerald-500';
    return 'from-emerald-500 to-teal-500';
  };

  const variants = {
    default: 'bg-white border-emerald-200 hover:border-emerald-300 hover:shadow-lg',
    compact: 'bg-gradient-to-r from-emerald-50/50 to-white border-emerald-100',
    detailed: 'bg-gradient-to-br from-emerald-50 via-white to-blue-50 border-emerald-200'
  };

  const Wrapper = content.url ? 'a' : 'div';
  const wrapperProps = content.url
    ? {
        href: content.url,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: `${variants[variant]} border rounded-xl p-4 transition-all duration-200 cursor-pointer group hover:shadow-lg hover:border-emerald-300`
      }
    : {
        className: `${variants[variant]} border rounded-xl p-4 transition-all duration-200 group`
      };

  return (
    <Wrapper {...wrapperProps}>
      <div className="flex items-start gap-3">
        <div className={`flex-shrink-0 w-10 h-10 bg-gradient-to-br ${getTypeColor()} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
          {getTypeIcon()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-800 text-base line-clamp-2">{content.title}</h3>
            {content.duration && (
              <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                <Clock className="w-3 h-3" />
                <span>{content.duration}</span>
              </div>
            )}
          </div>
          {content.author && (
            <p className="text-xs text-gray-500 mt-1">By {content.author}</p>
          )}
          {content.url && (
            <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600 group-hover:text-emerald-700 transition">
              <Link2 className="w-3 h-3" />
              <span className="truncate">{content.url}</span>
            </div>
          )}
        </div>
      </div>
    </Wrapper>
  );
}

export default ResourceCard;