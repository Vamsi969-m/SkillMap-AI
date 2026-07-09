import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const LOADING_STEPS = [
  "Analyzing your goals...",
  "Building your personalized roadmap...",
  "Finding the best resources...",
  "Preparing project recommendations...",
];

function RoadmapForm() {
  const navigate = useNavigate();

  const skillBadges = useMemo(
    () => [
      { label: "Roadmapping", emoji: "🧭", gradient: "from-emerald-500 to-teal-500" },
      { label: "Career Paths", emoji: "🏆", gradient: "from-emerald-400 to-green-500" },
      { label: "Projects", emoji: "💻", gradient: "from-green-500 to-emerald-500" },
      { label: "Resources", emoji: "📚", gradient: "from-cyan-500 to-emerald-500" },
      { label: "Interviews", emoji: "🎯", gradient: "from-teal-500 to-cyan-500" },
      { label: "Learning", emoji: "🌱", gradient: "from-emerald-500 to-lime-500" },
    ],
    []
  );

  const floatingPositions = useMemo(
    () => [
      { x: "8%", y: "-12%", size: 0.95, delay: 0.0 },
      { x: "90%", y: "-6%", size: 1.05, delay: 0.3 },
      { x: "-6%", y: "28%", size: 1.0, delay: 0.15 },
      { x: "102%", y: "40%", size: 1.1, delay: 0.45 },
      { x: "12%", y: "92%", size: 0.95, delay: 0.22 },
      { x: "88%", y: "100%", size: 1.0, delay: 0.35 },
    ],
    []
  );

  const [formData, setFormData] = useState({
    topic: "",
    level: "Beginner",
    goal: "",
    customPrompt: "",
    hours: "",
  });

  const [loading, setLoading] = useState(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const submitLockRef = useRef(false);

  useEffect(() => {
    if (!loading) return;

    setLoadingStepIndex(0);

    const interval = setInterval(() => {
      setLoadingStepIndex((prev) =>
        Math.min(prev + 1, LOADING_STEPS.length - 1)
      );
    }, 1800);

    return () => clearInterval(interval);
  }, [loading]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitLockRef.current) return;
    submitLockRef.current = true;

    try {
      setLoading(true);

      const response = await api.post("/api/roadmap/generate", formData);
      const roadmap = response?.data?.roadmap;
      const rawRoadmap = response?.data?.rawRoadmap || null;

      navigate("/roadmap/result", { state: { roadmap, rawRoadmap } });
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate roadmap");
    } finally {
      setLoading(false);
      submitLockRef.current = false;
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6">
      <motion.div
        className="relative"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {/* Floating Skill Badges */}
        <div className="pointer-events-none absolute inset-0">
          {skillBadges.map((badge, i) => {
            const pos = floatingPositions[i];
            return (
              <motion.div
                key={badge.label}
                className="absolute"
                style={{ left: pos?.x, top: pos?.y }}
                initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
                animate={{
                  opacity: 1,
                  scale: pos?.size ?? 1,
                  y: [0, -10, 0],
                  rotate: [0, 6, 0],
                }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: pos?.delay ?? 0,
                }}
              >
                <div className="group relative flex items-center gap-2 rounded-2xl px-3 py-2 bg-white/10 backdrop-blur-md border border-white/20 shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <div
                    className={`w-7 h-7 rounded-xl bg-gradient-to-r ${badge.gradient} grid place-items-center text-white`}
                  >
                    <span className="text-sm">{badge.emoji}</span>
                  </div>
                  <span className="text-xs font-semibold text-gray-800/90">
                    {badge.label}
                  </span>
                  <div className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity blur-md bg-gradient-to-r from-emerald-500 to-teal-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Glassmorphism Form Card */}
        <motion.div
          initial={{ scale: 0.99 }}
          whileHover={{ scale: 1.002 }}
          transition={{ duration: 0.25 }}
          className="relative"
        >
          <form
            onSubmit={handleSubmit}
            className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl overflow-hidden"
          >
            {/* Animated border / gradient */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0.5 }}
              animate={{ opacity: [0.45, 0.9, 0.55] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-gradient-to-r from-emerald-500/40 to-teal-400/20 blur-3xl" />
              <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-r from-green-500/30 to-cyan-500/20 blur-3xl" />
              <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(16,185,129,0.25),rgba(0,0,0,0),rgba(20,184,166,0.25))]" />
            </motion.div>

            <div className="relative">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    Create Your Learning Plan
                  </h2>
                  <p className="text-gray-600 mb-0">
                    Fill in the details below to get an AI-generated roadmap
                  </p>
                </div>

                {loading && (
                  <div className="text-xs font-semibold text-gray-700/80">
                    {LOADING_STEPS[loadingStepIndex]}
                  </div>
                )}
              </div>

              <div className="h-4" />

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Topic / Subject
                  </label>
                  <input
                    type="text"
                    name="topic"
                    placeholder="e.g., React, Data Science, Python, UI/UX Design"
                    value={formData.topic}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white/90"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Level
                  </label>
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white/90"
                  >
                    <option value="Beginner">🌱 Beginner - New to the topic</option>
                    <option value="Intermediate">🚀 Intermediate - Some experience</option>
                    <option value="Advanced">🎯 Advanced - Building expertise</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Learning Goal
                  </label>
                  <input
                    type="text"
                    name="goal"
                    placeholder="e.g., Build a portfolio project, Get a job, Learn for hobby"
                    value={formData.goal}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white/90"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Custom Prompt
                  </label>
                  <input
                    type="text"
                    name="customPrompt"
                    placeholder="e.g., I want to focus on hands-on projects"
                    value={formData.customPrompt}
                    onChange={handleChange}
                    className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white/90"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hours Available Per Week
                  </label>
                  <input
                    type="number"
                    name="hours"
                    placeholder="Hours per week"
                    value={formData.hours}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white/90"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading || submitLockRef.current}
                  whileHover={{ scale: loading ? 1 : 1.01 }}
                  whileTap={{ scale: loading ? 1 : 0.99 }}
                  className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold px-6 py-3 rounded-xl hover:from-emerald-700 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      {LOADING_STEPS[loadingStepIndex]}
                    </span>
                  ) : (
                    "✨ Generate Roadmap"
                  )}
                </motion.button>

                {loading && (
                  <div className="text-sm text-gray-700/90">
                    Please wait...{/* staged messages already shown */}
                  </div>
                )}
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default RoadmapForm;

