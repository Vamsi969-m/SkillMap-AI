import { useNavigate } from "react-router-dom";
import { motion, useSpring, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  Rocket,
  Target,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Star,
  Compass,
  Trophy,
  Clock,
  Code2,
  Layers,
} from "lucide-react";

function Hero() {
  const navigate = useNavigate();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const heroRef = useRef(null);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    // Set window size for particles
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    { 
      k: "Personalized", 
      v: "Plans", 
      icon: Compass,
      gradient: "from-blue-500 to-cyan-500",
      description: "Tailored to your goals"
    },
    { 
      k: "Curated", 
      v: "Resources", 
      icon: Layers,
      gradient: "from-purple-500 to-pink-500",
      description: "Quality materials"
    },
    { 
      k: "Real", 
      v: "Projects", 
      icon: Code2,
      gradient: "from-orange-500 to-red-500",
      description: "Portfolio ready"
    },
    { 
      k: "Ready", 
      v: "Interviews", 
      icon: Trophy,
      gradient: "from-emerald-500 to-teal-500",
      description: "Job preparation"
    },
  ];

  const steps = [
    { text: "Enter your learning goal", icon: Target, color: "from-blue-500 to-cyan-500" },
    { text: "Customize preferences", icon: Target, color: "from-purple-500 to-pink-500" },
    { text: "Generate the roadmap", icon: Sparkles, color: "from-orange-500 to-red-500" },
    { text: "Start learning", icon: Rocket, color: "from-emerald-500 to-teal-500" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  // Fix for useSpring - provide proper config
  const springX = useSpring(0, { damping: 30, stiffness: 200 });
  const springY = useSpring(0, { damping: 30, stiffness: 200 });
  
  const translateX = useTransform(springX, [0, 1], [-50, 50]);
  const translateY = useTransform(springY, [0, 1], [-50, 50]);

  // Update spring values when mouse moves
  useEffect(() => {
    springX.set(mousePosition.x);
    springY.set(mousePosition.y);
  }, [mousePosition.x, mousePosition.y, springX, springY]);

  // Generate particles only on client side
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    const newParticles = [...Array(20)].map((_, i) => ({
      id: i,
      x: Math.random() * (windowSize.width || 1000),
      y: Math.random() * (windowSize.height || 800),
      duration: Math.random() * 5 + 3,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, [windowSize]);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-[90vh] overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            initial={{
              x: particle.x,
              y: particle.y,
            }}
            animate={{
              y: [particle.y, particle.y - 100, particle.y - 200],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Floating shapes */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl"
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Mouse parallax effect layer */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          x: translateX,
          y: translateY,
        }}
      >
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-white/10 to-transparent rounded-full blur-2xl" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-16"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants} className="flex-1">
            {/* Badge */}
            {/* <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 hover:bg-white/20 transition-all duration-300 group cursor-pointer"
              whileHover={{ scale: 1.05, x: 5 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-yellow-300" />
              </motion.div>
              <span className="text-white/90 text-sm font-medium">
                AI-powered roadmaps that feel human
              </span>
            </motion.div> */}

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight"
            >
              <span className="bg-gradient-to-r from-white via-emerald-200 to-white bg-clip-text text-transparent">
                Build Your Learning
              </span>
              <br />
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-300 bg-clip-text text-transparent">
                Journey with AI
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-white/80 text-lg leading-relaxed max-w-2xl"
            >
              Generate personalized learning roadmaps, discover resources, build projects, 
              and achieve your career goals faster with AI-powered guidance.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={() => navigate("/roadmap")}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-emerald-900 font-semibold shadow-lg hover:shadow-2xl transition-all overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Generate My Roadmap
                  <Rocket className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-100 to-teal-100"
                  initial={{ x: "100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.button
                onClick={() => {
                  const el = document.getElementById("how-it-works");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-semibold border border-white/30 hover:bg-white/20 transition-all"
              >
                Learn More
                <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </motion.button>
            </motion.div>

            {/* Features Grid */}
            <motion.div
              variants={itemVariants}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.k}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  onHoverStart={() => setHoveredCard(feature.k)}
                  onHoverEnd={() => setHoveredCard(null)}
                  className="relative group cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
                    style={{
                      background: `linear-gradient(135deg, var(--tw-gradient-from), var(--tw-gradient-to))`
                    }}
                  />
                  
                  <div className="relative rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-4 overflow-hidden">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                    />
                    
                    <div className="flex items-start justify-between mb-3">
                      <feature.icon className={`w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300 ${
                        hoveredCard === feature.k ? 'rotate-12' : ''
                      }`} />
                      <motion.div
                        animate={{ rotate: hoveredCard === feature.k ? 360 : 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Star className="w-3 h-3 text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </motion.div>
                    </div>
                    
                    <div className="text-white font-semibold text-lg">{feature.k}</div>
                    <div className="text-white/70 text-sm">{feature.v}</div>
                    
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: hoveredCard === feature.k ? "100%" : 0 }}
                      className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-white/50 to-transparent"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Steps Card */}
          <motion.div
            variants={itemVariants}
            className="w-full lg:w-[460px]"
            whileHover={{ y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative group">
              {/* Glow effect on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500" />
              
              <div className="relative rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 shadow-2xl overflow-hidden">
                {/* Animated border gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl">
                      <Compass className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-white font-semibold text-lg">Your next steps</div>
                  </div>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="text-white/70 text-sm flex items-center gap-1"
                  >
                    <Clock className="w-3 h-3" />
                    ~2 min setup
                  </motion.div>
                </div>

                <ol className="space-y-4">
                  {steps.map((step, i) => (
                    <motion.li
                      key={step.text}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      whileHover={{ x: 10 }}
                      className="relative group/item"
                    >
                      <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 transition-all duration-300 cursor-pointer">
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.3 }}
                          className={`mt-0.5 w-8 h-8 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                        >
                          <step.icon className="w-4 h-4 text-white" />
                        </motion.div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-medium">{step.text}</span>
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-white/60 text-xs mt-1">
                            Step {i + 1} of {steps.length}
                          </div>
                        </div>
                        
                        <ArrowRight className="w-4 h-4 text-white/40 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all" />
                      </div>
                    </motion.li>
                  ))}
                </ol>

                {/* Progress indicator */}
                <div className="mt-6 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between text-white/60 text-xs mb-2">
                    <span>Setup progress</span>
                    <span>0%</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: "25%" }}
                      transition={{ duration: 1, delay: 1 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gradient line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      />
    </section>
  );
}

export default Hero;