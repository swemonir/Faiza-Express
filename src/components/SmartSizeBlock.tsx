import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
export function SmartSizeBlock() {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} className="bg-brand-blue-light/30 border border-brand-blue-light rounded-xl p-5 mb-8 relative overflow-hidden">
      <div className="flex items-start justify-between relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-green/10 text-brand-green text-xs font-bold uppercase tracking-wide border border-brand-green/20">
              <Check className="w-3 h-3" />
              Perfect Match
            </span>
            <span className="text-xs text-brand-blue-deep/60 font-medium">
              Based on your scan
            </span>
          </div>
          <h3 className="text-3xl font-bold text-brand-blue-dark">
            SIZE 42{' '}
            <span className="text-lg font-normal text-brand-blue-deep/60">
              EU
            </span>
          </h3>
          <p className="text-sm text-brand-blue-deep/80 mt-1">
            Engineered for your 26.5cm foot length.
          </p>
        </div>

        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm text-brand-blue-deep">
          <Sparkles className="w-6 h-6 text-brand-yellow drop-shadow-sm" fill="currentColor" />
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-brand-green/5 rounded-full blur-2xl" />
    </motion.div>;
}