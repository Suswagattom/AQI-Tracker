import { motion } from 'framer-motion';
import { Shield, Wind, Home, Glasses, Heart, AlertTriangle } from 'lucide-react';

const RECOMMENDATIONS = [
  { minAqi: 0, icon: Heart, text: 'Perfect for outdoor exercise', color: '#22c55e' },
  { minAqi: 51, icon: Wind, text: 'Sensitive groups reduce outdoor work', color: '#eab308' },
  { minAqi: 101, icon: Glasses, text: 'Wear a basic mask outdoors', color: '#f97316' },
  { minAqi: 151, icon: Shield, text: 'N95 mask recommended', color: '#ef4444' },
  { minAqi: 151, icon: Home, text: 'Avoid prolonged outdoor stays', color: '#ef4444' },
  { minAqi: 201, icon: AlertTriangle, text: 'Stay indoors, use air purifier', color: '#a855f7' },
  { minAqi: 201, icon: Home, text: 'GRAP emergency measures active', color: '#7f1d1d' },
];

export default function HealthRecommendations({ aqi }) {
  const applicable = RECOMMENDATIONS.filter(r => aqi >= r.minAqi);
  // Show only the most relevant ones (last 3)
  const shown = applicable.slice(-3);

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
        Health Recommendations
      </h3>
      <div className="space-y-2">
        {shown.map((rec, i) => {
          const Icon = rec.icon;
          return (
            <motion.div
              key={rec.text}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: `${rec.color}10`, border: `1px solid ${rec.color}20` }}
            >
              <Icon size={16} style={{ color: rec.color }} className="shrink-0" />
              <span className="text-sm text-gray-200">{rec.text}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
