/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BadgeIndianRupee, Sparkles, Cpu, Users, Wind, HeartHandshake } from "lucide-react";
import { whyChooseItems } from "../data";

// Resolve dynamic SVG icons comfortably
const iconsMap: Record<string, any> = {
  BadgeIndianRupee: BadgeIndianRupee,
  Cpu: Cpu,
  Sparkles: Sparkles,
  Users: Users,
  Wind: Wind,
  HeartHandshake: HeartHandshake,
};

export default function WhyChoose() {
  const items = [
    {
      id: "equipment",
      title: "Premium Strength Equipment",
      description: "Train using world-class biomechanical machines, heavy power cages, competition barbells, and plate-loaded setups designed for peak performance.",
      iconName: "Cpu",
      badge: "World-Class"
    },
    {
      id: "powerlifting",
      title: "Powerlifting-Friendly Facility",
      description: "Features dedicated combo racks, competition-style steel plates, heavy-duty lifting platforms, and a specialized environment for strength athletes.",
      iconName: "Sparkles",
      badge: "Specialized"
    },
    {
      id: "guidance",
      title: "Professional Guidance",
      description: "Our certified coaches and polite trainers are always on the floor, ready to demonstrate proper biomechanics, workout pacing, and safety loops.",
      iconName: "HeartHandshake",
      badge: "Expert Support"
    },
    {
      id: "community",
      title: "Friendly Community",
      description: "Join one of Jammu's most motivating athletic environments where lifters, beginners, and fitness enthusiasts support each other's growth.",
      iconName: "Users",
      badge: "Motivating"
    },
    {
      id: "infrastructure",
      title: "Modern Infrastructure",
      description: "A clean, modern, and fully air-conditioned facility with RO drinking water, pristine restrooms, and optimized ventilation for peak intensity.",
      iconName: "Wind",
      badge: "Clean & Safe"
    }
  ];

  return (
    <section id="why-choose" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Accent Background Glow */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
            Designed for Greatness
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
            Why Choose THE STRENGTH CULTURE?
          </h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-400 mt-4 leading-relaxed font-light text-base">
            THE STRENGTH CULTURE is one of the finest strength-training facilities in North India and a leading fitness destination in Jammu.
          </p>
        </div>

        {/* Bento/Grid style representation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => {
            const IconComponent = iconsMap[item.iconName] || Cpu;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl glass-card-hover relative group flex flex-col justify-between"
              >
                {/* Glowing border element */}
                <div className="absolute -inset-px bg-gradient-to-br from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500 pointer-events-none" />
                
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-400 group-hover:text-black transition-colors duration-300">
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 py-0.5 px-2 rounded-full tracking-wider uppercase">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-white group-hover:text-emerald-400 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm font-light text-gray-400 mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

          {/* Premium Highlight Interactive Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-600/5 to-transparent border border-emerald-500/30 flex flex-col justify-between group"
          >
            <div>
              <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase">
                ACHIEVE YOUR GOALS
              </span>
              <h3 className="font-display font-extrabold text-2xl text-white mt-2 leading-tight">
                Train Efficiently & Safely
              </h3>
              <p className="font-sans text-sm text-gray-300 font-light mt-3 leading-relaxed">
                Whether you're a beginner starting your fitness journey, an athlete looking to improve performance, or an experienced powerlifter chasing new personal records, THE STRENGTH CULTURE provides the equipment, environment, and support needed to achieve your goals.
              </p>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <div className="flex -space-x-2">
                <img className="w-8 h-8 rounded-full border border-black" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100" alt="member" referrerPolicy="no-referrer" />
                <img className="w-8 h-8 rounded-full border border-black" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&h=100" alt="member" referrerPolicy="no-referrer" />
                <img className="w-8 h-8 rounded-full border border-black" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100" alt="member" referrerPolicy="no-referrer" />
              </div>
              <span className="text-xs font-semibold text-gray-400">Join 350+ Local Jammu Fit community</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
