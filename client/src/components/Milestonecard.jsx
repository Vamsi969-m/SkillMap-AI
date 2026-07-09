import React from 'react';
import { Award, Target, Trophy, Calendar, CheckCircle2, Star } from 'lucide-react';

function MilestoneCard({ item, variant = 'default' }) {
  const getMilestoneContent = () => {
    if (typeof item === 'string') return { title: item, completed: false, date: null };
    if (item.title) return { 
      title: item.title, 
      completed: item.completed || false,
      date: item.date || item.targetDate || null,
      description: item.description || null,
      points: item.points || null
    };
    if (item.name) return { 
      title: item.name, 
      completed: item.completed || false,
      date: item.date || null
    };
    return { title: JSON.stringify(item), completed: false };
  };

  const content = getMilestoneContent();
  
  const variants = {
    default: 'bg-white border-amber-200 hover:border-amber-300',
    timeline: 'bg-gradient-to-r from-amber-50 to-white border-amber-200',
    celebration: 'bg-gradient-to-br from-amber-50 via-white to-yellow-50 border-amber-200'
  };

  if (variant === 'celebration') {
    return (
      <div className="group relative overflow-hidden rounded-2xl border border-amber-200/60 bg-white/80 backdrop-blur-md p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-amber-300/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-yellow-300/10 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-300/20 to-transparent rounded-bl-3xl"></div>
        <div className="relative flex items-start gap-4">
          <div className="relative flex-shrink-0">
            <div className="absolute inset-0 bg-amber-400 blur-xl opacity-30 rounded-full"></div>
            <div className="relative w-12 h-12 bg-gradient-to-br from-amber-500 via-orange-500 to-yellow-500 rounded-full flex items-center justify-center shadow-lg group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
              {content.completed ? (
                <CheckCircle2 className="w-6 h-6 text-white" />
              ) : (
                <Trophy className="w-6 h-6 text-white" />
              )}
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="font-bold text-lg bg-gradient-to-r from-amber-700 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
                {content.title}
              </h3>
              {content.completed && (
                <span className="text-xs bg-gradient-to-r from-emerald-500 to-green-500 text-white px-3 py-1 rounded-full shadow-md flex items-center gap-1 font-medium">
                  Completed
                </span>
              )}
            </div>
            {content.description && (
              <p className="text-gray-300 text-sm mt-1">{content.description}</p>
            )}
            {content.points && (
              <div className="mt-2 flex items-center gap-1">
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span className="text-sm font-semibold text-amber-700">{content.points} points</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${variants[variant]} border rounded-xl p-4 transition-all duration-200`}>
      <div className="flex items-start gap-3">
        <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
          content.completed ? 'bg-green-100' : 'bg-amber-100'
        } group-hover:scale-110 transition-transform`}>
          {content.completed ? (
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          ) : (
            <Target className="w-5 h-5 text-amber-600" />
          )}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800">{content.title}</h3>
          {content.date && (
            <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              <span>{content.date}</span>
            </div>
          )}
          {content.description && (
            <p className="text-slate-500 text-sm leading-relaxed mt-2">
              {content.description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MilestoneCard;