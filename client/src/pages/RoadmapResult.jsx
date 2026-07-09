import { useLocation } from "react-router-dom";
import { 
  Sparkles, 
  GraduationCap,
  Clock,
  Target,
  Calendar as CalendarIcon
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import ResourceCard from "../components/ResourceCard";
import YouTubeCard from "../components/YouTubeCard";
import MilestoneCard from "../components/Milestonecard";
import TopicCard from "../components/TopicCard";
import Footer from "../components/Footer";

function RoadmapResult() {
  const location = useLocation();
  const roadmap = location?.state?.roadmap;
  const rawRoadmap = location?.state?.rawRoadmap || null;

  const tryParseRoadmap = (data) => {
    if (!data) return null;
    if (typeof data !== "string") return data;

    const trimmed = data.trim();
    try {
      return JSON.parse(trimmed);
    } catch {
      const match = trimmed.match(/({[\s\S]*})/);
      if (match) {
        try {
          return JSON.parse(match[1]);
        } catch {
          return null;
        }
      }
      return null;
    }
  };

  const roadmapData = tryParseRoadmap(roadmap) || tryParseRoadmap(rawRoadmap);

  // If no valid roadmap data
  if (!roadmapData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/20">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-100 rounded-2xl mb-6">
              <Sparkles className="w-10 h-10 text-amber-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-3">Roadmap could not be parsed</h1>
            <p className="text-gray-600 mb-6">
              We received a roadmap response from the server, but it could not be parsed into the expected format.
            </p>
            {rawRoadmap && (
              <div className="mb-6 text-left bg-slate-100 p-4 rounded-2xl shadow-sm overflow-x-auto">
                <h2 className="text-base font-semibold text-slate-900 mb-3">Raw Response</h2>
                <pre className="whitespace-pre-wrap text-sm text-slate-700">{rawRoadmap}</pre>
              </div>
            )}
            <button 
              onClick={() => window.location.href = '/'}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Extract sections from roadmap data (align with prompts/roadmapPrompt.js)
  const sections = {
    overview: roadmapData.overview || roadmapData.summary || null,

    // Prompt schema does not include timeline/duration; keep null unless present
    timeline: roadmapData.timeline || roadmapData.duration || null,

    // Topic cards map from stage arrays: beginner/intermediate/advanced
    topics: [
      ...(Array.isArray(roadmapData.beginner) ? [
        { title: "Beginner Track", description: "Start with the foundations—learn the core concepts and build small wins.", items: roadmapData.beginner }
      ] : []),
      ...(Array.isArray(roadmapData.intermediate) ? [
        { title: "Intermediate Track", description: "Strengthen your skills by building practical features and understanding deeper patterns.", items: roadmapData.intermediate }
      ] : []),
      ...(Array.isArray(roadmapData.advanced) ? [
        { title: "Advanced Track", description: "Level up with system design, performance, and production-grade projects.", items: roadmapData.advanced }
      ] : [])
    ],

    projects: roadmapData.projects || roadmapData.projectIdeas || [],
    resources: roadmapData.resources || roadmapData.learningResources || [],

    // YouTube card maps from youtube key
    videos: roadmapData.youtube || roadmapData.videos || roadmapData.youtubeResources || [],

    // Prompt schema does not include milestones/checkpoints. Keep empty so section can hide.
    milestones: roadmapData.milestones || roadmapData.checkpoints || []
  };

  // Ensure topics is an array
  const topicsList = Array.isArray(sections.topics) ? sections.topics : 
                     (sections.topics ? [sections.topics] : []);

  const currentDate = new Date();
  const targetDate = new Date();

  // Change target date after one week (7 days)
  targetDate.setDate(targetDate.getDate() + 7);

  // (Optional) If timeline contains weeks, you can switch to dynamic behavior later.
  // Keeping it fixed to exactly one week as requested.

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/20">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-white/80 text-sm font-medium uppercase tracking-wide">Your Personalized Plan</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Learning Roadmap</h1>
          <p className="text-white/90 text-lg max-w-2xl mb-6">
            Generated by AI based on your goals and preferences
          </p>
          
          {sections.overview && (
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 max-w-2xl border border-white/20">
              <p className="text-white/95 text-sm leading-relaxed">
                {typeof sections.overview === 'string' ? sections.overview : 
                 (sections.overview.description || sections.overview.summary || JSON.stringify(sections.overview))}
              </p>
            </div>
          )}
          
          <div className="flex flex-wrap gap-4 mt-5">
            {sections.timeline && (
              <div className="flex items-center gap-2 text-white/80 text-sm bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <Clock className="w-4 h-4" />
                <span>Timeline: </span>
                <span className="text-white font-medium">
                  {typeof sections.timeline === 'string' ? sections.timeline : 
                   (sections.timeline.estimate || sections.timeline.duration || JSON.stringify(sections.timeline))}
                </span>
              </div>
            )}
            <div className="flex items-center gap-2 text-white/80 text-sm bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <CalendarIcon className="w-4 h-4" />
              <span>Started: {currentDate.toLocaleDateString()}</span>
            </div>
            {targetDate && (
              <div className="flex items-center gap-2 text-white/80 text-sm bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                <Target className="w-4 h-4" />
                <span>Target: {targetDate.toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50/10 to-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Topics / Modules Section */}
        {topicsList.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-100 rounded-xl">
                <GraduationCap className="w-5 h-5 text-emerald-700" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Learning Path</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-200 to-transparent"></div>
              <span className="text-xs text-gray-400">{topicsList.length} modules</span>
            </div>
            
            <div className="space-y-4">
              {topicsList.map((topic, idx) => (
                <TopicCard key={idx} item={topic} index={idx} variant="detailed" />
              ))}
            </div>
          </section>
        )}

        {/* Projects & Resources Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Projects Section */}
          {sections.projects && Array.isArray(sections.projects) && sections.projects.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 bg-purple-100 rounded-xl">
                  <Target className="w-5 h-5 text-purple-700" />
                </div>
                <h2 className="text-lg font-bold text-gray-800">Projects to Build</h2>
                <span className="text-xs text-gray-400">{sections.projects.length} projects</span>
              </div>
              <div className="space-y-3">
                {sections.projects.map((project, idx) => (
                  <ProjectCard key={idx} item={project} variant="default" />
                ))}
              </div>
            </section>
          )}

          {/* Resources Section */}
          {sections.resources && Array.isArray(sections.resources) && sections.resources.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 bg-emerald-100 rounded-xl">
                  <Sparkles className="w-5 h-5 text-emerald-700" />
                </div>
                <h2 className="text-lg font-bold text-gray-800">Study Resources</h2>
                <span className="text-xs text-gray-400">{sections.resources.length} resources</span>
              </div>
              <div className="space-y-3">
                {sections.resources.slice(0, 6).map((resource, idx) => (
                  <ResourceCard key={idx} item={resource} variant="default" />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Videos Section */}
        {sections.videos && Array.isArray(sections.videos) && sections.videos.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-red-100 rounded-xl">
                <GraduationCap className="w-5 h-5 text-red-700" />
              </div>
              <h2 className="text-lg font-bold text-gray-800">Video Tutorials</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-red-200 to-transparent"></div>
              <span className="text-xs text-gray-400">{sections.videos.length} videos</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sections.videos.slice(0, 7).map((video, idx) => (
                <YouTubeCard key={idx} item={video} variant="withThumbnail" />
              ))}
            </div>
          </section>
        )}

        {/* Milestones Section */}
        {sections.milestones && Array.isArray(sections.milestones) && sections.milestones.length > 0 && (
          <section className="mb-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-amber-100 rounded-xl">
                <Target className="w-5 h-5 text-amber-700" />
              </div>
              <h2 className="text-lg font-bold text-gray-800">Key Milestones</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {sections.milestones.map((milestone, idx) => (
                <MilestoneCard key={idx} item={milestone} variant="celebration" />
              ))}
            </div>
          </section>
        )}

        {/* No sections found fallback */}
        {topicsList.length === 0 && 
         (!sections.projects || sections.projects.length === 0) && 
         (!sections.resources || sections.resources.length === 0) && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-2xl mb-4">
              <Sparkles className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">Unable to parse roadmap structure. Please try generating again.</p>
          </div>
        )}
      </div>

      {/* Footer Action Button */}
      <div className="border-t border-gray-100 bg-white/50 backdrop-blur-sm sticky bottom-0 py-4 mt-8">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <p className="text-xs text-gray-400">✨ AI-generated roadmap based on your inputs</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg text-sm font-medium hover:shadow-md transition-all"
          >
            Generate New Roadmap
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default RoadmapResult;