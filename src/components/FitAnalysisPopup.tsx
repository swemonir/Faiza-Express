import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ruler, Weight, Target, ScanLine, X, ChevronRight, Check } from 'lucide-react';
interface FitAnalysisPopupProps {
  isOpen: boolean;
  onComplete: () => void;
  onClose: () => void;
}
export function FitAnalysisPopup({
  isOpen,
  onComplete,
  onClose
}: FitAnalysisPopupProps) {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    footLength: 26.5,
    weight: 75,
    goal: 'Marathon Training'
  });
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate analysis with progress
    setTimeout(() => {
      setIsAnalyzing(false);
      onComplete();
    }, 3000);
  };
  const progressSteps = [{
    label: 'Analyzing foot geometry',
    progress: 33
  }, {
    label: 'Calculating pressure points',
    progress: 66
  }, {
    label: 'Matching optimal size',
    progress: 100
  }];
  const [currentProgress, setCurrentProgress] = useState(0);
  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setCurrentProgress(prev => {
          if (prev >= 100) return 100;
          return prev + 2;
        });
      }, 60);
      return () => clearInterval(interval);
    }
  }, [isAnalyzing]);
  return <AnimatePresence>
      {isOpen && <>
          {/* Enhanced Backdrop with animated particles */}
          <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} className="fixed inset-0 z-50 bg-brand-blue-dark/40 backdrop-blur-md" onClick={onClose}>
            {/* Floating particles */}
            {[...Array(20)].map((_, i) => <motion.div key={i} className="absolute w-1 h-1 bg-white/20 rounded-full" initial={{
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          scale: Math.random() * 0.5 + 0.5
        }} animate={{
          y: [null, Math.random() * window.innerHeight],
          opacity: [0.2, 0.5, 0.2]
        }} transition={{
          duration: Math.random() * 3 + 2,
          repeat: Infinity,
          ease: 'easeInOut'
        }} />)}
          </motion.div>

          {/* Enhanced Popup Container */}
          <motion.div initial={{
        opacity: 0,
        scale: 0.9,
        y: 30
      }} animate={{
        opacity: 1,
        scale: 1,
        y: 0
      }} exit={{
        opacity: 0,
        scale: 0.9,
        y: 30
      }} transition={{
        type: 'spring',
        duration: 0.6,
        bounce: 0.3
      }} className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div className="bg-white/95 backdrop-blur-2xl border border-white/60 shadow-2xl rounded-3xl w-full max-w-lg overflow-hidden pointer-events-auto relative">
              {/* Close Button */}
              <motion.button onClick={onClose} whileHover={{
            scale: 1.1,
            rotate: 90
          }} whileTap={{
            scale: 0.9
          }} className="absolute top-5 right-5 p-2 rounded-full hover:bg-black/5 text-brand-blue-deep transition-colors z-10">
                <X className="w-5 h-5" />
              </motion.button>

              {/* Content */}
              <div className="p-8 md:p-12">
                {isAnalyzing ? <motion.div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} className="flex flex-col items-center justify-center py-12 text-center">
                    {/* Animated scanning visualization */}
                    <div className="relative w-32 h-32 mb-8">
                      <motion.div animate={{
                  rotate: 360
                }} transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear'
                }} className="absolute inset-0 rounded-full border-4 border-brand-blue-light/30" />
                      <motion.div animate={{
                  rotate: -360
                }} transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear'
                }} className="absolute inset-2 rounded-full border-4 border-brand-red-bright/30 border-t-brand-red-bright" />
                      <motion.div animate={{
                  scale: [1, 1.2, 1]
                }} transition={{
                  duration: 2,
                  repeat: Infinity
                }} className="absolute inset-0 flex items-center justify-center">
                        <ScanLine className="w-12 h-12 text-brand-red-bright" />
                      </motion.div>
                    </div>

                    <h3 className="text-2xl font-bold text-brand-blue-dark mb-4">
                      Analyzing your profile...
                    </h3>

                    {/* Progress bar */}
                    <div className="w-full max-w-xs mb-6">
                      <div className="h-2 bg-brand-blue-light/30 rounded-full overflow-hidden">
                        <motion.div className="h-full bg-gradient-brand" initial={{
                    width: 0
                  }} animate={{
                    width: `${currentProgress}%`
                  }} transition={{
                    duration: 0.3
                  }} />
                      </div>
                      <p className="text-sm text-brand-blue-deep/70 mt-2">
                        {currentProgress}% complete
                      </p>
                    </div>

                    {/* Progress steps */}
                    <div className="space-y-3 w-full max-w-xs">
                      {progressSteps.map((step, idx) => <motion.div key={idx} initial={{
                  opacity: 0,
                  x: -20
                }} animate={{
                  opacity: currentProgress >= step.progress ? 1 : 0.3,
                  x: 0
                }} transition={{
                  delay: idx * 0.2
                }} className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center ${currentProgress >= step.progress ? 'bg-brand-green' : 'bg-brand-blue-light/30'}`}>
                            {currentProgress >= step.progress && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className="text-sm text-brand-blue-deep">
                            {step.label}
                          </span>
                        </motion.div>)}
                    </div>
                  </motion.div> : <motion.div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }}>
                    <div className="flex items-center gap-3 mb-6">
                      <motion.div animate={{
                  rotate: [0, 10, -10, 0]
                }} transition={{
                  duration: 2,
                  repeat: Infinity
                }} className="w-12 h-12 rounded-2xl bg-gradient-brand flex items-center justify-center text-white shadow-lg">
                        <ScanLine className="w-6 h-6" />
                      </motion.div>
                      <div>
                        <h2 className="text-3xl font-bold text-brand-blue-dark">
                          Let's nail your perfect fit.
                        </h2>
                        <p className="text-sm text-brand-blue-deep/60 mt-1">
                          Powered by AI biomechanics
                        </p>
                      </div>
                    </div>

                    <p className="text-brand-blue-deep/70 mb-8 leading-relaxed">
                      Tell us about your running style so we can recommend the
                      exact size and model optimized for your biomechanics.
                    </p>

                    <form className="space-y-6" onSubmit={e => {
                e.preventDefault();
                handleAnalyze();
              }}>
                      {/* Foot Length with visual slider */}
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-blue-deep/60 flex items-center justify-between">
                          <span>Foot Length</span>
                          <span className="text-brand-red-bright text-lg font-bold">
                            {formData.footLength} cm
                          </span>
                        </label>
                        <div className="relative">
                          <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-blue-deep/40" />
                          <input type="range" min="22" max="32" step="0.5" value={formData.footLength} onChange={e => setFormData({
                      ...formData,
                      footLength: parseFloat(e.target.value)
                    })} className="w-full h-12 pl-12 pr-4 appearance-none bg-white/50 border border-brand-blue-light rounded-xl focus:ring-2 focus:ring-brand-blue-deep/20 focus:border-brand-blue-deep outline-none transition-all cursor-pointer" style={{
                      background: `linear-gradient(to right, #8B0000 0%, #FF2424 ${(formData.footLength - 22) / 10 * 100}%, #DDE4E8 ${(formData.footLength - 22) / 10 * 100}%, #DDE4E8 100%)`
                    }} />
                        </div>
                        <div className="flex justify-between text-xs text-brand-blue-deep/40">
                          <span>22 cm</span>
                          <span>32 cm</span>
                        </div>
                      </div>

                      {/* Weight with visual slider */}
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-blue-deep/60 flex items-center justify-between">
                          <span>Current Weight</span>
                          <span className="text-brand-red-bright text-lg font-bold">
                            {formData.weight} kg
                          </span>
                        </label>
                        <div className="relative">
                          <Weight className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-blue-deep/40" />
                          <input type="range" min="40" max="120" step="1" value={formData.weight} onChange={e => setFormData({
                      ...formData,
                      weight: parseInt(e.target.value)
                    })} className="w-full h-12 pl-12 pr-4 appearance-none bg-white/50 border border-brand-blue-light rounded-xl focus:ring-2 focus:ring-brand-blue-deep/20 focus:border-brand-blue-deep outline-none transition-all cursor-pointer" style={{
                      background: `linear-gradient(to right, #8B0000 0%, #FF2424 ${(formData.weight - 40) / 80 * 100}%, #DDE4E8 ${(formData.weight - 40) / 80 * 100}%, #DDE4E8 100%)`
                    }} />
                        </div>
                        <div className="flex justify-between text-xs text-brand-blue-deep/40">
                          <span>40 kg</span>
                          <span>120 kg</span>
                        </div>
                      </div>

                      {/* Goal with custom cards */}
                      <div className="space-y-3">
                        <label className="text-xs font-bold uppercase tracking-wider text-brand-blue-deep/60">
                          Running Goal
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {['Marathon Training', 'Casual Jogging', 'Sprinting / HIIT', 'Trail Running'].map(goal => <motion.button key={goal} type="button" onClick={() => setFormData({
                      ...formData,
                      goal
                    })} whileHover={{
                      scale: 1.02
                    }} whileTap={{
                      scale: 0.98
                    }} className={`p-4 rounded-xl border-2 transition-all text-left ${formData.goal === goal ? 'border-brand-red-bright bg-brand-red-bright/5 shadow-lg' : 'border-brand-blue-light bg-white/50 hover:border-brand-blue-deep/30'}`}>
                              <div className="flex items-center gap-2 mb-1">
                                <Target className={`w-4 h-4 ${formData.goal === goal ? 'text-brand-red-bright' : 'text-brand-blue-deep/40'}`} />
                                {formData.goal === goal && <motion.div initial={{
                          scale: 0
                        }} animate={{
                          scale: 1
                        }} className="ml-auto">
                                    <Check className="w-4 h-4 text-brand-green" />
                                  </motion.div>}
                              </div>
                              <span className={`text-sm font-medium ${formData.goal === goal ? 'text-brand-blue-dark' : 'text-brand-blue-deep/70'}`}>
                                {goal}
                              </span>
                            </motion.button>)}
                        </div>
                      </div>

                      <motion.button type="submit" whileHover={{
                  scale: 1.02,
                  boxShadow: '0 20px 40px rgba(255, 36, 36, 0.4)'
                }} whileTap={{
                  scale: 0.98
                }} className="w-full mt-6 py-5 rounded-full bg-gradient-brand text-white font-bold text-lg shadow-xl shadow-brand-red-bright/30 transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden">
                        <motion.div className="absolute inset-0 bg-white/20" initial={{
                    x: '-100%'
                  }} whileHover={{
                    x: '100%'
                  }} transition={{
                    duration: 0.6
                  }} />
                        <ScanLine className="w-5 h-5 relative z-10" />
                        <span className="relative z-10">
                          Analyze & Show My Size
                        </span>
                        <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                      </motion.button>
                    </form>
                  </motion.div>}
              </div>

              {/* Enhanced decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-brand-red-bright/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-blue-deep/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-brand-green/5 rounded-full blur-3xl pointer-events-none" />
            </div>
          </motion.div>
        </>}
    </AnimatePresence>;
}