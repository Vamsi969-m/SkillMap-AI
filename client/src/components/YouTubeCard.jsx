import React from 'react';
import { Video, Youtube, Clock, Eye, ThumbsUp, Calendar, Play } from 'lucide-react';

function YouTubeCard({ item, variant = 'default' }) {
  // Handle both string and object video formats
  const getVideoContent = () => {
    if (typeof item === 'string') return { title: item, url: null, videoId: null, duration: null };
    if (item.title) return { 
      title: item.title, 
      url: item.url || item.link || null,
      videoId: item.videoId || item.id || null,
      duration: item.duration || item.length || null,
      channelName: item.channelName || item.channel || null,
      views: item.views || null,
      likes: item.likes || null
    };
    if (item.videoId) return { 
      title: `Video: ${item.videoId}`, 
      videoId: item.videoId,
      url: `https://youtube.com/watch?v=${item.videoId}`
    };
    return { title: JSON.stringify(item), url: null, videoId: null };
  };

  const content = getVideoContent();
  
  const extractVideoId = () => {
    if (content.videoId) return content.videoId;
    if (content.url) {
      const match = content.url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/);
      return match ? match[1] : null;
    }
    return null;
  };

  const videoId = extractVideoId();
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : null;
  
  const formatNumber = (num) => {
    if (!num) return null;
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const variants = {
    default: 'bg-white border-red-200 hover:border-red-300 hover:shadow-lg',
    compact: 'bg-gradient-to-r from-red-50/50 to-white border-red-100',
    withThumbnail: 'bg-gradient-to-br from-red-50 via-white to-orange-50 border-red-200 overflow-hidden'
  };

  const Wrapper = content.url ? 'a' : 'div';
  const wrapperProps = content.url ? { href: content.url, target: '_blank', rel: 'noopener noreferrer' } : {};

  if (variant === 'withThumbnail' && thumbnailUrl) {
    return (
      <Wrapper {...wrapperProps} className="group bg-white rounded-xl border border-red-200 hover:shadow-lg transition-all duration-200 overflow-hidden">
        <div className="relative h-36 overflow-hidden bg-gradient-to-r from-red-900 to-red-700">
          <img 
            src={thumbnailUrl} 
            alt={content.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 text-white ml-0.5" />
            </div>
          </div>
          {content.duration && (
            <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
              {content.duration}
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 mb-2">{content.title}</h3>
          {content.channelName && (
            <p className="text-xs text-gray-500 mb-2">{content.channelName}</p>
          )}
          <div className="flex items-center gap-3 text-xs text-gray-500">
            {content.views && (
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                <span>{formatNumber(content.views)} views</span>
              </div>
            )}
            {content.likes && (
              <div className="flex items-center gap-1">
                <ThumbsUp className="w-3 h-3" />
                <span>{formatNumber(content.likes)}</span>
              </div>
            )}
          </div>
        </div>
      </Wrapper>
    );
  }

  return (
    <Wrapper {...wrapperProps} className={`${variants[variant]} border rounded-xl p-4 transition-all duration-200 ${content.url ? 'cursor-pointer' : ''} group`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
          <Youtube className="w-5 h-5 text-white" />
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
          {content.channelName && (
            <p className="text-xs text-gray-500 mt-1">{content.channelName}</p>
          )}
          {content.url && (
            <div className="mt-2 flex items-center gap-1 text-xs text-red-600 group-hover:text-red-700 transition">
              <Video className="w-3 h-3" />
              <span className="truncate">Watch on YouTube</span>
            </div>
          )}
        </div>
      </div>
    </Wrapper>
  );
}

export default YouTubeCard;