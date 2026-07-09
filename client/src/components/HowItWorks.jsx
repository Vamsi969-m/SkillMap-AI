import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Target,
  Sliders,
  Sparkles,
  Rocket,
  ArrowRight,
  CheckCircle2,
  Clock,
  User,
  Calendar,
  BarChart3,
  Trophy,
} from "lucide-react";

function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const steps = [
    {
      title: "Enter Your Learning Goal",
      description: "Tell the AI what you want to achieve and your current level.",
      icon: Target,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-100",
      details: "Web Dev • Data Science • Cloud • AI/ML • Mobile",
      timeEstimate: "2 min",
    },
    {
      title: "Customize Your Preferences",
      description: "Add study hours and any special focus areas like projects or job readiness.",
      icon: Sliders,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-100",
      details: "Study pace • Project focus • Interview prep",
      timeEstimate: "3 min",
    },
    {
      title: "Generate Your AI Roadmap",
      description: "Get phases with exercises, resources, and portfolio-worthy outcomes.",
      icon: Sparkles,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-100",
      details: "Personalized • Adaptive • Comprehensive",
      timeEstimate: "Instant",
    },
    {
      title: "Start Learning",
      description: "Follow the plan consistently—ship projects and refine for interviews.",
      icon: Rocket,
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-100",
      details: "Track progress • Build portfolio • Ace interviews",
      timeEstimate: "Ongoing",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="relative overflow-hidden py-20 bg-gradient-to-b from-white to-gray-50"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-gray-900/[0.02] bg-[size:40px_40px]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl" />

      {/* Decorative connector lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <motion.line
          x1="10%"
          y1="30%"
          x2="90%"
          y2="30%"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          strokeDasharray="8 8"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 mb-6 border border-emerald-100"
          >
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-600 text-sm font-medium">Simple Process</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent"
          >
            How It Works
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg"
          >
            A simple workflow that turns inputs into a roadmap you can act on
          </motion.p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              variants={cardVariants}
              whileHover="hover"
              className="group relative"
            >
              {/* Glow effect on hover */}
              <motion.div
                className={`absolute -inset-0.5 bg-gradient-to-r ${step.color} rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500`}
                initial={false}
              />
              
              {/* Card */}
              <div className={`relative rounded-3xl border ${step.borderColor} bg-white p-8 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden`}>
                {/* Animated progress indicator */}
                <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-5">
                  <motion.div
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-full h-full rounded-full bg-gradient-to-br from-emerald-500 to-teal-500"
                  />
                </div>

                <div className="flex items-start gap-5">
                  {/* Step Number & Icon */}
                  <div className="relative">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                    >
                      <step.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.3 + idx * 0.1, type: "spring" }}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center text-xs font-bold text-emerald-600"
                    >
                      {idx + 1}
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <motion.h3
                      variants={itemVariants}
                      className={`text-xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}
                    >
                      {step.title}
                    </motion.h3>
                    
                    <motion.p
                      variants={itemVariants}
                      className="mt-2 text-gray-600 leading-relaxed"
                    >
                      {step.description}
                    </motion.p>

                    {/* Additional details */}
                    <motion.div
                      variants={itemVariants}
                      className="mt-4 flex flex-wrap items-center gap-3 pt-3 border-t border-gray-100"
                    >
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{step.timeEstimate}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <BarChart3 className="w-3.5 h-3.5" />
                        <span>{step.details}</span>
                      </div>
                    </motion.div>

                    {/* Hover effect arrow */}
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="absolute bottom-4 right-4"
                    >
                      <ArrowRight className={`w-5 h-5 text-transparent group-hover:text-${step.color.split(' ')[1]} transition-all duration-300`} />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-3 bg-white rounded-full p-1 shadow-lg border border-gray-100">
            <div className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full">
              <CheckCircle2 className="w-5 h-5 text-white" />
              <span className="text-white font-medium">100% Free to Start</span>
            </div>
            <span className="px-4 text-gray-600">No credit card required</span>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const roadmapSection = document.getElementById("roadmap");
              if (roadmapSection) {
                roadmapSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="mt-8 inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Start Your Journey
            <Rocket className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>

      <style jsx>{`
        .bg-grid-gray-900\\/[0.02] {
          background-image: linear-gradient(to right, rgba(17, 24, 39, 0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(17, 24, 39, 0.02) 1px, transparent 1px);
        }
      `}</style>
    </section>
  );
}

export default HowItWorks;