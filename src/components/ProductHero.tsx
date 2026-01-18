import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingBag, ArrowRight, Wind, Zap, ShieldCheck, Heart, Share2, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import { SmartSizeBlock } from './SmartSizeBlock';
interface ProductHeroProps {
  showSmartSize: boolean;
}
export function ProductHero({
  showSmartSize
}: ProductHeroProps) {
  const [quantity, setQuantity] = useState(1);
  const [isSaved, setIsSaved] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const productImages = ['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=2400&auto=format&fit=crop', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2400&auto=format&fit=crop', 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=2400&auto=format&fit=crop'];
  const handleAddToCart = () => {
    setIsAddingToCart(true);
    setTimeout(() => {
      setIsAddingToCart(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };
  const handleSave = () => {
    setIsSaved(!isSaved);
  };
  return <section className="relative pt-32 pb-12 lg:pt-40 lg:pb-24 overflow-hidden">
      {/* Enhanced Background Elements with animation */}
      <motion.div animate={{
      x: [0, 20, 0],
      rotate: [12, 14, 12]
    }} transition={{
      duration: 8,
      repeat: Infinity,
      ease: 'easeInOut'
    }} className="absolute top-0 right-0 w-2/3 h-full bg-brand-blue-light/30 skew-x-12 translate-x-1/3 -z-10" />
      <div className="absolute top-40 left-10 w-64 h-64 bg-brand-red-bright/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl -z-10" />

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && <motion.div initial={{
        opacity: 0,
        y: -100
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: -100
      }} className="fixed top-24 right-6 z-50 bg-brand-green text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold">Added to cart!</p>
              <p className="text-sm text-white/80">
                Size 42 • Velocity Elite 2.0
              </p>
            </div>
          </motion.div>}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Text & Details */}
          <div className="lg:col-span-5 order-2 lg:order-1 lg:sticky lg:top-32">
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.6
          }}>
              <div className="flex items-center gap-2 mb-4">
                <motion.span animate={{
                opacity: [1, 0.5, 1]
              }} transition={{
                duration: 2,
                repeat: Infinity
              }} className="text-brand-red-bright font-bold tracking-wider text-sm uppercase flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-red-bright animate-pulse"></span>
                  New Release
                </motion.span>
                <span className="w-1 h-1 rounded-full bg-brand-blue-deep/20"></span>
                <span className="text-brand-blue-deep/60 text-sm font-medium">
                  Pro Series
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-brand-blue-dark leading-[0.9] tracking-tight mb-6">
                Velocity <br />
                <span className="text-transparent bg-clip-text bg-gradient-brand">
                  Elite 2.0
                </span>
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(i => <motion.div key={i} initial={{
                  opacity: 0,
                  scale: 0
                }} animate={{
                  opacity: 1,
                  scale: 1
                }} transition={{
                  delay: i * 0.1
                }}>
                      <Star className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
                    </motion.div>)}
                </div>
                <span className="text-sm font-medium text-brand-blue-deep underline decoration-brand-blue-deep/30 underline-offset-4 cursor-pointer hover:text-brand-red-bright transition-colors">
                  428 Reviews
                </span>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-3 mb-2">
                  <motion.span initial={{
                  scale: 0
                }} animate={{
                  scale: 1
                }} transition={{
                  type: 'spring',
                  bounce: 0.5
                }} className="text-4xl font-bold text-brand-blue-dark">
                    $189.00
                  </motion.span>
                  <span className="text-lg text-brand-blue-deep/40 line-through">
                    $220.00
                  </span>
                  <motion.span animate={{
                  rotate: [-2, 2, -2]
                }} transition={{
                  duration: 2,
                  repeat: Infinity
                }} className="px-3 py-1.5 bg-brand-yellow text-brand-blue-dark text-xs font-bold rounded-lg uppercase shadow-lg">
                    Save $31
                  </motion.span>
                </div>
                <p className="text-brand-blue-deep/80 leading-relaxed max-w-md">
                  {showSmartSize ? 'Engineered specifically for your 75kg weight class to maximize energy return. The carbon-fiber plate adapts to your 26.5cm stride length for optimal propulsion.' : 'The ultimate marathon racer. Featuring our lightest foam ever and a propulsive carbon-fiber plate for maximum energy return on race day.'}
                </p>
              </div>

              {showSmartSize && <SmartSizeBlock />}

              {/* Color Selector */}
              <div className="mb-6">
                <label className="text-xs font-bold uppercase tracking-wider text-brand-blue-deep/60 mb-3 block">
                  Color:{' '}
                  <span className="text-brand-blue-dark">Crimson Red</span>
                </label>
                <div className="flex gap-3">
                  {['#8B0000', '#003355', '#0A0E14', '#FFFFFF'].map((color, idx) => <motion.button key={color} whileHover={{
                  scale: 1.1
                }} whileTap={{
                  scale: 0.9
                }} className={`w-10 h-10 rounded-full border-2 ${idx === 0 ? 'border-brand-red-bright ring-2 ring-brand-red-bright/30' : 'border-brand-blue-light hover:border-brand-blue-deep'} transition-all shadow-md`} style={{
                  backgroundColor: color
                }} />)}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="text-xs font-bold uppercase tracking-wider text-brand-blue-deep/60 mb-3 block">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-brand-blue-light/20 rounded-full p-1">
                    <motion.button whileHover={{
                    scale: 1.1
                  }} whileTap={{
                    scale: 0.9
                  }} onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-full bg-white hover:bg-brand-red-bright hover:text-white transition-all flex items-center justify-center shadow-sm">
                      <Minus className="w-4 h-4" />
                    </motion.button>
                    <span className="w-12 text-center font-bold text-brand-blue-dark">
                      {quantity}
                    </span>
                    <motion.button whileHover={{
                    scale: 1.1
                  }} whileTap={{
                    scale: 0.9
                  }} onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-full bg-white hover:bg-brand-red-bright hover:text-white transition-all flex items-center justify-center shadow-sm">
                      <Plus className="w-4 h-4" />
                    </motion.button>
                  </div>
                  <span className="text-sm text-brand-blue-deep/60">
                    {quantity > 1 && `Total: $${(189 * quantity).toFixed(2)}`}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <motion.button onClick={handleAddToCart} disabled={isAddingToCart} whileHover={{
                scale: 1.02
              }} whileTap={{
                scale: 0.98
              }} className="flex-1 py-5 px-8 rounded-full bg-gradient-brand text-white font-bold text-lg shadow-xl shadow-brand-red-bright/30 hover:shadow-2xl hover:shadow-brand-red-bright/50 transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden disabled:opacity-50">
                  {isAddingToCart ? <>
                      <motion.div animate={{
                    rotate: 360
                  }} transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: 'linear'
                  }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                      <span>Adding...</span>
                    </> : <>
                      <motion.div className="absolute inset-0 bg-white/20" initial={{
                    x: '-100%'
                  }} whileHover={{
                    x: '100%'
                  }} transition={{
                    duration: 0.6
                  }} />
                      <ShoppingBag className="w-5 h-5 relative z-10" />
                      <span className="relative z-10">
                        {showSmartSize ? 'ADD TO CART - SIZE 42' : 'ADD TO CART'}
                      </span>
                      <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                    </>}
                </motion.button>

                <motion.button onClick={handleSave} whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} className="py-5 px-6 rounded-full bg-white border-2 border-brand-blue-light text-brand-blue-dark font-bold hover:bg-brand-blue-light/20 transition-all duration-300 flex items-center justify-center gap-2">
                  <motion.div animate={isSaved ? {
                  scale: [1, 1.3, 1]
                } : {}} transition={{
                  duration: 0.3
                }}>
                    <Heart className={`w-5 h-5 ${isSaved ? 'fill-brand-red-bright text-brand-red-bright' : ''}`} />
                  </motion.div>
                  <span className="hidden sm:inline">
                    {isSaved ? 'Saved' : 'Save'}
                  </span>
                </motion.button>

                <motion.button whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} className="py-5 px-6 rounded-full bg-white border-2 border-brand-blue-light text-brand-blue-dark font-bold hover:bg-brand-blue-light/20 transition-all duration-300 flex items-center justify-center">
                  <Share2 className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 p-6 bg-brand-blue-light/10 rounded-2xl border border-brand-blue-light/30">
                {[{
                icon: Wind,
                text: 'Free Shipping',
                subtext: 'On orders $100+'
              }, {
                icon: ShieldCheck,
                text: '2 Year Warranty',
                subtext: 'Full coverage'
              }, {
                icon: Zap,
                text: 'Next Day',
                subtext: 'Express delivery'
              }].map((badge, idx) => <motion.div key={idx} initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: idx * 0.1
              }} className="text-center">
                    <badge.icon className="w-6 h-6 mx-auto mb-2 text-brand-red-bright" />
                    <p className="text-xs font-bold text-brand-blue-dark">
                      {badge.text}
                    </p>
                    <p className="text-xs text-brand-blue-deep/60">
                      {badge.subtext}
                    </p>
                  </motion.div>)}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Enhanced Image Gallery */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            <motion.div initial={{
            opacity: 0,
            y: 40
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }} className="relative z-10">
              {/* Main Image with gallery */}
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden bg-gradient-to-br from-brand-blue-light/20 to-transparent">
                <AnimatePresence mode="wait">
                  <motion.img key={currentImageIndex} src={productImages[currentImageIndex]} alt="Velocity Elite 2.0 Running Shoe" initial={{
                  opacity: 0,
                  scale: 1.1
                }} animate={{
                  opacity: 1,
                  scale: 1
                }} exit={{
                  opacity: 0,
                  scale: 0.9
                }} transition={{
                  duration: 0.5
                }} className="w-full h-full object-contain drop-shadow-2xl p-8" />
                </AnimatePresence>

                {/* Gallery Navigation */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                  {productImages.map((_, idx) => <motion.button key={idx} onClick={() => setCurrentImageIndex(idx)} whileHover={{
                  scale: 1.2
                }} className={`w-3 h-3 rounded-full transition-all ${idx === currentImageIndex ? 'bg-brand-red-bright w-8' : 'bg-white/50 hover:bg-white/80'}`} />)}
                </div>

                {/* Arrow Navigation */}
                <motion.button whileHover={{
                scale: 1.1,
                x: -5
              }} onClick={() => setCurrentImageIndex((currentImageIndex - 1 + productImages.length) % productImages.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-brand-blue-dark hover:bg-white transition-all">
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
                <motion.button whileHover={{
                scale: 1.1,
                x: 5
              }} onClick={() => setCurrentImageIndex((currentImageIndex + 1) % productImages.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-brand-blue-dark hover:bg-white transition-all">
                  <ChevronRight className="w-6 h-6" />
                </motion.button>

                {/* Floating Detail Cards with enhanced animation */}
                <motion.div initial={{
                opacity: 0,
                scale: 0,
                rotate: -10
              }} animate={{
                opacity: 1,
                scale: 1,
                rotate: 0
              }} transition={{
                delay: 0.5,
                type: 'spring'
              }} whileHover={{
                scale: 1.05,
                rotate: 2
              }} className="absolute top-10 right-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/60 hidden md:block">
                  <p className="text-xs font-bold text-brand-blue-deep uppercase tracking-wider mb-1">
                    Weight
                  </p>
                  <p className="text-2xl font-bold text-brand-blue-dark">
                    198g
                  </p>
                  <p className="text-xs text-brand-green mt-1">Ultra Light</p>
                </motion.div>

                <motion.div initial={{
                opacity: 0,
                scale: 0,
                rotate: 10
              }} animate={{
                opacity: 1,
                scale: 1,
                rotate: 0
              }} transition={{
                delay: 0.7,
                type: 'spring'
              }} whileHover={{
                scale: 1.05,
                rotate: -2
              }} className="absolute bottom-10 left-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/60 hidden md:block">
                  <p className="text-xs font-bold text-brand-blue-deep uppercase tracking-wider mb-1">
                    Drop
                  </p>
                  <p className="text-2xl font-bold text-brand-blue-dark">8mm</p>
                  <p className="text-xs text-brand-green mt-1">Optimal</p>
                </motion.div>

                <motion.div initial={{
                opacity: 0,
                scale: 0
              }} animate={{
                opacity: 1,
                scale: 1
              }} transition={{
                delay: 0.9,
                type: 'spring'
              }} whileHover={{
                scale: 1.05
              }} className="absolute top-1/2 right-10 -translate-y-1/2 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/60 hidden lg:block">
                  <p className="text-xs font-bold text-brand-blue-deep uppercase tracking-wider mb-1">
                    Cushion
                  </p>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map(i => <div key={i} className={`w-1.5 h-6 rounded-full ${i <= 4 ? 'bg-brand-red-bright' : 'bg-brand-blue-light/30'}`} />)}
                  </div>
                  <p className="text-xs text-brand-green">Responsive</p>
                </motion.div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex gap-4 mt-6">
                {productImages.map((img, idx) => <motion.button key={idx} onClick={() => setCurrentImageIndex(idx)} whileHover={{
                scale: 1.05
              }} whileTap={{
                scale: 0.95
              }} className={`flex-1 aspect-square rounded-2xl overflow-hidden border-2 transition-all ${idx === currentImageIndex ? 'border-brand-red-bright ring-2 ring-brand-red-bright/30' : 'border-brand-blue-light hover:border-brand-blue-deep'}`}>
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </motion.button>)}
              </div>
            </motion.div>

            {/* Decorative Circle with animation */}
            <motion.div animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360]
          }} transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-brand-blue-light/40 to-transparent -z-10 rounded-full" />
          </div>
        </div>
      </div>
    </section>;
}