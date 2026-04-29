import { motion } from 'framer-motion';
import { getAqiLevel } from '../utils/aqiHelpers';

export default function StatusBadge({ value }) {
  const level = getAqiLevel(value);
  const isHazardous = value > 200;

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-semibold text-sm ${isHazardous ? 'animate-pulse-glow' : ''}`}
      style={{
        background: level.bg,
        color: level.color,
        border: `1px solid ${level.color}30`,
      }}
    >
      <span>{level.emoji}</span>
      <span>{level.label}</span>
    </motion.div>
  );
}
