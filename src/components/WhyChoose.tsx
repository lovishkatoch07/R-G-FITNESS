/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, ShieldCheck, HeartHandshake, Users, Dumbbell, Award, Compass, Flame } from "lucide-react";
import { gymPhoneNumber } from "../data";

const iconsMap: Record<string, any> = {
  Star: Star,
  ShieldCheck: ShieldCheck,
  HeartHandshake: HeartHandshake,
  Users: Users,
  Dumbbell: Dumbbell,
  Award: Award,
  Compass: Compass,
  Flame: Flame,
};

export default function WhyChoose() {
  const items = [
    {
      id: "rating",
      title: "4.4 Star Google Rating",
      description: "Jammu's premier high-rating unisex fitness hub with a reputation for client transformations.",
      iconName: "Star",
      badge: "4.4 Stars"
    },
    {
      id: "reviews",
      title: "82+ Positive Reviews",
      description: "Highly rated by active members who achieved their fat loss and muscle building goals.",
      iconName: "Flame",
      badge: "82+ Reviews"
    },
    {
      id: "trainers",
      title: "Professional Trainers",
      description: "Get trained by certified floor coaches Arif and Rocky for customized posture checks.",
      iconName: "Award",
      badge: "Expert Staff"
    },
    {
      id: "community",
      title: "Friendly Community",
      description: "Train in an energetic, supportive social environment where members push their limits.",
      iconName: "Users",
      badge: "Motivating"
    },
    {
      id: "equipment",
      title: "Modern Fitness Equipment",
      description: "Leverage state of the art biomechanical machines designed for maximum muscle safety.",
      iconName: "Dumbbell",
      badge: "Sleek Stacks"
    },
    {
      id: "unisex",
      title: "Inclusive Unisex Environment",
      description: "A comfortable, welcoming space where both men and women train confidently.",
      iconName: "ShieldCheck",
      badge: "Inclusive"
    },
    {
      id: "guidance",
      title: "Personalized Guidance",
      description: "Get customized support and daily workout pacing recommendations tailored to you.",
      iconName: "Compass",
      badge: "Custom Support"
    },
    {
      id: "atmosphere",
      title: "Motivating Training Atmosphere",
      description: "Carefully designed premium lighting, acoustic styling, and absolute zero intimidation.",
      iconName: "HeartHandshake",
      badge: "Power Vibes"
    }
  ];

  return (
    <section id="why-choose" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Accent Background Glow */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
            ABOUT R.G FITNESS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
            Why Choose R.G Fitness?
          </h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-300 mt-6 leading-relaxed font-light text-base max-w-2xl mx-auto">
            R.G Fitness is one of Jammu's most recognized unisex fitness destinations, built to help members achieve their fitness goals through expert guidance, quality equipment, and a motivating atmosphere.
          </p>
        </div>

        {/* Bento/Grid style representation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => {
            const IconComponent = iconsMap[item.iconName] || Dumbbell;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="glass-card p-6 rounded-2xl glass-card-hover relative group flex flex-col justify-between"
              >
                {/* Glowing border element */}
                <div className="absolute -inset-px bg-gradient-to-br from-emerald-500/20 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500 pointer-events-none" />
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-400 group-hover:text-black transition-colors duration-300">
                      <IconComponent className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 py-0.5 px-2 rounded-full tracking-wider uppercase">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white group-hover:text-emerald-400 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs font-light text-gray-400 mt-2 leading-relaxed">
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
            className="p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-600/5 to-transparent border border-emerald-500/30 flex flex-col justify-between group lg:col-span-1"
          >
            <div>
              <span className="text-[10px] font-black tracking-widest text-emerald-400 uppercase">
                ACHIEVE YOUR GOALS
              </span>
              <h3 className="font-display font-extrabold text-xl text-white mt-2 leading-tight">
                Train Confidently & Comfortably
              </h3>
              <p className="font-sans text-xs text-gray-300 font-light mt-3 leading-relaxed">
                Whether your goal is weight loss, muscle building, strength development, improved endurance, or overall wellness, R.G Fitness provides the environment, coaching, and support necessary to stay consistent and achieve results. Our facility is designed for both beginners and experienced enthusiasts alike.
              </p>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <div className="flex -space-x-2">
                <img className="w-7 h-7 rounded-full border border-black" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100" alt="member" referrerPolicy="no-referrer" />
                <img className="w-7 h-7 rounded-full border border-black" src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=100&h=100" alt="member" referrerPolicy="no-referrer" />
                <img className="w-7 h-7 rounded-full border border-black" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100" alt="member" referrerPolicy="no-referrer" />
              </div>
              <span className="text-[10px] font-semibold text-gray-400">Join Jammu's premium fit community</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
