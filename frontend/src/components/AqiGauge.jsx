import { motion } from 'framer-motion';
import { getAqiColor } from '../utils/aqiHelpers';

export default function AqiGauge({ value, label, max = 500, size = 120 }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const clampedValue = Math.min(Math.max(value || 0, 0), max);
  const progress = clampedValue / max;
  const offset = circumference * (1 - progress);
  const color = getAqiColor(clampedValue);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          {/* Background circle */}
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
          {/* Progress circle */}
          <motion.circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
            style={{ filter: `drop-shadow(0 0 8px ${color}60)` }}
          />
        </svg>
        {/* Center value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            key={value}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-2xl font-bold"
            style={{ color }}
          >
            {value != null ? Math.round(value) : '--'}
          </motion.span>
        </div>
      </div>
      <span className="text-xs text-gray-400 font-medium tracking-wide uppercase">{label}</span>
    </div>
  );
}
