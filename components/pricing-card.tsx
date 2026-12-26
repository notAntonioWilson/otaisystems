'use client';

import { motion } from 'framer-motion';
import { Check, Zap, Briefcase, Building2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useRouter } from 'next/navigation';

interface PricingCardProps {
  label: string;
  description: string;
  features: string[];
  popular?: boolean;
  tier?: string;
  title?: string;
}

export function PricingCard({ label, description, features, popular = false, tier, title }: PricingCardProps) {
  const router = useRouter();

  const getIcon = () => {
    switch(tier ? tier.charAt(0).toUpperCase() + tier.slice(1) : label) {
      case 'Starter': return <Zap className="w-6 h-6 text-primary" />;
      case 'Professional': return <Briefcase className="w-6 h-6 text-primary" />;
      case 'Enterprise': return <Building2 className="w-6 h-6 text-primary" />;
      default: return <Zap className="w-6 h-6 text-primary" />;
    }
  };

  const handleScheduleClick = () => {
    router.push(`/schedule/${(tier || label).toLowerCase()}`);
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <div
        className={`glass-card p-6 h-full flex flex-col rounded-xl transition-all duration-300 ${
          popular ? 'glow-accent-sm' : ''
        }`}
      >
        <div className="mb-5">
          <div className="flex items-center gap-3 mb-3">
            {getIcon()}
            <h3 className="text-xl font-bold">{title || label}</h3>
            {popular && (
              <span className="ml-auto text-xs font-semibold bg-primary/20 text-primary px-3 py-1 rounded-full border border-primary/30">
                Popular
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground leading-[1.6]">{description}</p>
        </div>

        <button
          onClick={handleScheduleClick}
          className={`w-full py-2.5 px-5 rounded-lg font-semibold mb-6 transition-all ${
            popular
              ? 'bg-primary text-primary-foreground hover:bg-primary/90'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          Schedule a call
        </button>

        <div className="mb-3">
          <h4 className="text-sm font-semibold text-muted-foreground">What you get:</h4>
        </div>

        <ul className="space-y-2.5 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm text-foreground/90 leading-[1.6]">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
