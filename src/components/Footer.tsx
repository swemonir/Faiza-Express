import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, ArrowRight } from 'lucide-react';
export function Footer() {
  return <footer className="bg-brand-blue-light pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <span className="text-xl font-bold tracking-tight text-brand-blue-dark">
                AERO<span className="font-light">STRIDE</span>
              </span>
            </div>
            <p className="text-brand-blue-deep/80 text-sm leading-relaxed">
              Engineered for the dedicated runner. We combine data-driven design
              with premium materials to help you break your personal bests.
            </p>
            <div className="flex gap-4">
              <SocialIcon icon={<Facebook className="w-4 h-4" />} />
              <SocialIcon icon={<Twitter className="w-4 h-4" />} />
              <SocialIcon icon={<Instagram className="w-4 h-4" />} />
              <SocialIcon icon={<Youtube className="w-4 h-4" />} />
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-bold text-brand-blue-dark mb-6">Shop</h3>
            <ul className="space-y-4 text-sm text-brand-blue-deep/80">
              <li>
                <a href="#" className="hover:text-brand-red-bright transition-colors">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-red-bright transition-colors">
                  Men's Running
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-red-bright transition-colors">
                  Women's Running
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-red-bright transition-colors">
                  Accessories
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-brand-blue-dark mb-6">Support</h3>
            <ul className="space-y-4 text-sm text-brand-blue-deep/80">
              <li>
                <a href="#" className="hover:text-brand-red-bright transition-colors">
                  Fit Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-red-bright transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-red-bright transition-colors">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-red-bright transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-brand-blue-dark mb-6">
              Stay in the loop
            </h3>
            <p className="text-sm text-brand-blue-deep/80 mb-4">
              Get the latest drops and training tips.
            </p>
            <form className="flex flex-col gap-3">
              <input type="email" placeholder="Enter your email" className="px-4 py-3 rounded-lg bg-white border border-transparent focus:border-brand-blue-deep focus:ring-1 focus:ring-brand-blue-deep outline-none text-sm transition-all" />
              <button type="button" className="px-4 py-3 rounded-lg bg-brand-blue-deep text-white font-medium text-sm hover:bg-brand-blue-dark transition-colors flex items-center justify-center gap-2">
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-brand-blue-deep/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-blue-deep/60">
          <p>© 2024 AeroStride Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-blue-dark">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-brand-blue-dark">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>;
}
function SocialIcon({
  icon
}: {
  icon: React.ReactNode;
}) {
  return <a href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-brand-blue-deep hover:bg-brand-red-bright hover:text-white transition-all duration-300 shadow-sm">
      {icon}
    </a>;
}