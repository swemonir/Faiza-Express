import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Activity, Zap, Droplets, Award, Users, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
export function ProductDetails() {
  const features = [{
    icon: <Layers className="w-6 h-6" />,
    title: 'Adaptive Cushioning',
    desc: 'Dual-density foam reacts to your specific weight distribution for softer landings.',
    stat: '40% more responsive'
  }, {
    icon: <Zap className="w-6 h-6" />,
    title: 'Energy Return',
    desc: 'Carbon plate geometry tuned to your pace goals for maximum propulsion.',
    stat: '87% energy return'
  }, {
    icon: <Activity className="w-6 h-6" />,
    title: 'Biometric Fit',
    desc: 'Upper mesh expands exactly where your foot needs it based on scan data.',
    stat: 'Custom fit zones'
  }, {
    icon: <Droplets className="w-6 h-6" />,
    title: 'All-Weather Grip',
    desc: 'Continental™ Rubber outsole provides extraordinary traction in wet and dry conditions.',
    stat: '3x grip power'
  }];
  const specs = [{
    label: 'Weight',
    value: '198g',
    unit: "Men's Size 9"
  }, {
    label: 'Drop',
    value: '8mm',
    unit: 'Heel to Toe'
  }, {
    label: 'Stack Height',
    value: '39mm',
    unit: 'Heel / 31mm Forefoot'
  }, {
    label: 'Cushion',
    value: 'Max',
    unit: 'Responsive Foam'
  }, {
    label: 'Support',
    value: 'Neutral',
    unit: 'Natural Gait'
  }, {
    label: 'Terrain',
    value: 'Road',
    unit: 'Optimized'
  }];
  const testimonials = [{
    name: 'Alex Rivera',
    role: 'Pro Marathoner',
    image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=400&fit=crop',
    quote: "The most responsive shoe I've ever worn. Shaved 3 minutes off my PR.",
    rating: 5,
    verified: true
  }, {
    name: 'Sarah Chen',
    role: 'Ultra Runner',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    quote: 'Perfect for long distances. My feet feel fresh even after 50K.',
    rating: 5,
    verified: true
  }, {
    name: 'Marcus Johnson',
    role: 'Trail Enthusiast',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    quote: 'The grip is insane. Confidence on any surface, any weather.',
    rating: 5,
    verified: true
  }];
  const howItWorks = [{
    step: '1',
    title: 'Scan Your Feet',
    desc: 'Our AI analyzes 12 biomechanical data points'
  }, {
    step: '2',
    title: 'Get Matched',
    desc: 'Algorithm finds your perfect size and model'
  }, {
    step: '3',
    title: 'Run Better',
    desc: 'Experience optimized performance from day one'
  }];
  return <>
      {/* Features Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-blue-dark mb-4">
              Engineered for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-brand">
                Your Run
              </span>
            </h2>
            <p className="text-brand-blue-deep/70 max-w-2xl mx-auto text-lg">
              We don't just build shoes. We build propulsion systems tailored to
              your biomechanics.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => <motion.div key={idx} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: idx * 0.1
          }} whileHover={{
            y: -8,
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
          }} className="group p-6 rounded-2xl bg-gradient-to-br from-brand-blue-light/10 to-transparent hover:from-brand-blue-light/30 border border-brand-blue-light/30 hover:border-brand-red-bright/30 transition-all duration-300 relative overflow-hidden">
                <motion.div className="absolute inset-0 bg-gradient-brand opacity-0 group-hover:opacity-5 transition-opacity" initial={false} />
                <div className="w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center text-brand-red-deep mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 relative z-10">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-blue-dark mb-3 relative z-10">
                  {feature.title}
                </h3>
                <p className="text-brand-blue-deep/70 leading-relaxed mb-4 relative z-10">
                  {feature.desc}
                </p>
                <div className="flex items-center gap-2 relative z-10">
                  <div className="h-1 w-12 bg-gradient-brand rounded-full"></div>
                  <span className="text-xs font-bold text-brand-red-bright uppercase tracking-wider">
                    {feature.stat}
                  </span>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Technical Specs Grid */}
      <section className="py-20 bg-brand-blue-light/20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-brand-blue-dark mb-4">
              Technical Specifications
            </h2>
            <p className="text-brand-blue-deep/70">
              Precision engineering in every detail
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {specs.map((spec, idx) => <motion.div key={idx} initial={{
            opacity: 0,
            scale: 0.8
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            delay: idx * 0.05
          }} whileHover={{
            scale: 1.05
          }} className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all border border-brand-blue-light/30">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue-deep/60 mb-2">
                  {spec.label}
                </p>
                <p className="text-3xl font-bold text-brand-blue-dark mb-1">
                  {spec.value}
                </p>
                <p className="text-xs text-brand-blue-deep/60">{spec.unit}</p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-brand-blue-dark mb-4">
              How It Works
            </h2>
            <p className="text-brand-blue-deep/70 max-w-2xl mx-auto">
              Three simple steps to your perfect running shoe
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-red-bright via-brand-blue-deep to-brand-green"></div>

            {howItWorks.map((item, idx) => <motion.div key={idx} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: idx * 0.2
          }} className="relative">
                <div className="flex flex-col items-center text-center">
                  <motion.div whileHover={{
                scale: 1.1,
                rotate: 360
              }} transition={{
                duration: 0.6
              }} className="w-20 h-20 rounded-full bg-gradient-brand text-white text-3xl font-bold flex items-center justify-center mb-6 shadow-2xl relative z-10">
                    {item.step}
                  </motion.div>
                  <h3 className="text-2xl font-bold text-brand-blue-dark mb-3">
                    {item.title}
                  </h3>
                  <p className="text-brand-blue-deep/70">{item.desc}</p>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-brand-blue-light/20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-brand-blue-dark mb-4">
              Trusted by Athletes
            </h2>
            <p className="text-brand-blue-deep/70">
              See what runners are saying
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => <motion.div key={idx} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: idx * 0.1
          }} whileHover={{
            y: -8
          }} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all border border-brand-blue-light/30">
                <div className="flex items-center gap-4 mb-6">
                  <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-brand-blue-light/30" />
                  <div>
                    <h4 className="font-bold text-brand-blue-dark">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-brand-blue-deep/60">
                      {testimonial.role}
                    </p>
                  </div>
                  {testimonial.verified && <motion.div initial={{
                scale: 0
              }} whileInView={{
                scale: 1
              }} transition={{
                delay: 0.3
              }} className="ml-auto">
                      <CheckCircle className="w-5 h-5 text-brand-green" />
                    </motion.div>}
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => <motion.div key={i} initial={{
                opacity: 0,
                scale: 0
              }} whileInView={{
                opacity: 1,
                scale: 1
              }} transition={{
                delay: 0.1 * i
              }}>
                      <Award className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
                    </motion.div>)}
                </div>
                <p className="text-brand-blue-deep/80 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Large Editorial Image Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} className="rounded-3xl overflow-hidden relative h-[600px] group">
            <motion.img whileHover={{
            scale: 1.05
          }} transition={{
            duration: 0.6
          }} src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2400&auto=format&fit=crop" alt="Runner in motion" className="w-full h-full object-cover transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark/95 via-brand-blue-dark/40 to-transparent flex flex-col justify-end p-8 md:p-16">
              <motion.div initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }}>
                <h3 className="text-4xl md:text-6xl font-bold text-white mb-6 max-w-2xl leading-tight">
                  "The most responsive shoe I've ever worn."
                </h3>
                <p className="text-white/90 text-xl font-medium mb-8">
                  — Alex Rivera, Pro Marathoner
                </p>
                <motion.button whileHover={{
                scale: 1.05,
                x: 10
              }} className="inline-flex items-center gap-3 px-8 py-4 bg-white text-brand-blue-dark font-bold rounded-full shadow-2xl hover:shadow-white/20 transition-all">
                  Read Full Story
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-brand-blue-dark to-brand-blue-deep text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{
            icon: Users,
            value: '50K+',
            label: 'Happy Runners'
          }, {
            icon: Award,
            value: '4.9/5',
            label: 'Average Rating'
          }, {
            icon: TrendingUp,
            value: '87%',
            label: 'Energy Return'
          }, {
            icon: CheckCircle,
            value: '2 Year',
            label: 'Warranty'
          }].map((stat, idx) => <motion.div key={idx} initial={{
            opacity: 0,
            scale: 0.5
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            delay: idx * 0.1,
            type: 'spring'
          }} className="text-center">
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-brand-yellow" />
                <motion.p initial={{
              opacity: 0
            }} whileInView={{
              opacity: 1
            }} viewport={{
              once: true
            }} className="text-5xl font-bold mb-2">
                  {stat.value}
                </motion.p>
                <p className="text-white/70">{stat.label}</p>
              </motion.div>)}
          </div>
        </div>
      </section>
    </>;
}