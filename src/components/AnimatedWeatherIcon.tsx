import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { WeatherConditionKind } from '../hooks/useWeatherForecast';

interface AnimatedWeatherIconProps {
  condition: WeatherConditionKind;
  isDay?: boolean;
  sizeClass?: string;
}

export const AnimatedWeatherIcon: React.FC<AnimatedWeatherIconProps> = ({
  condition,
  isDay = true,
  sizeClass = 'h-5 w-5',
}) => {
  const reduceMotion = useReducedMotion();

  if (condition === 'clear' && isDay) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <motion.g
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 24, repeat: Infinity, ease: 'linear' }
          }
          style={{ originX: '12px', originY: '12px' }}
          stroke="#F59E0B"
          strokeWidth="1.75"
          strokeLinecap="round"
        >
          <line x1="12" y1="2.2" x2="12" y2="4.4" />
          <line x1="12" y1="19.6" x2="12" y2="21.8" />
          <line x1="2.2" y1="12" x2="4.4" y2="12" />
          <line x1="19.6" y1="12" x2="21.8" y2="12" />
          <line x1="5.1" y1="5.1" x2="6.7" y2="6.7" />
          <line x1="17.3" y1="17.3" x2="18.9" y2="18.9" />
          <line x1="18.9" y1="5.1" x2="17.3" y2="6.7" />
          <line x1="6.7" y1="17.3" x2="5.1" y2="18.9" />
        </motion.g>
        <motion.circle
          cx="12"
          cy="12"
          r="4.5"
          fill="#FBBF24"
          stroke="#F59E0B"
          strokeWidth="1.2"
          animate={
            reduceMotion
              ? undefined
              : { scale: [1, 1.07, 1], opacity: [0.95, 1, 0.95] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ originX: '12px', originY: '12px' }}
        />
      </svg>
    );
  }

  if (condition === 'clear' && !isDay) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <motion.path
          d="M19.2 14.4A7.2 7.2 0 0 1 9.6 4.8a7.2 7.2 0 1 0 9.6 9.6Z"
          fill="#93C5FD"
          stroke="#60A5FA"
          strokeWidth="1.4"
          strokeLinejoin="round"
          animate={reduceMotion ? undefined : { rotate: [-4, 4, -4] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ originX: '12px', originY: '12px' }}
        />
        <motion.circle
          cx="17.5"
          cy="6.2"
          r="1"
          fill="#E0F2FE"
          animate={
            reduceMotion
              ? undefined
              : { opacity: [0.35, 1, 0.35], scale: [0.8, 1.2, 0.8] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </svg>
    );
  }

  if (condition === 'partly-cloudy') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <motion.g
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 26, repeat: Infinity, ease: 'linear' }
          }
          style={{ originX: '9px', originY: '9px' }}
        >
          <circle cx="9" cy="9" r="3.4" fill={isDay ? '#FBBF24' : '#93C5FD'} />
          <path
            d="M9 3.6v1.2M9 13.2v1.2M3.6 9h1.2M13.2 9h1.2M5.2 5.2l.85.85M11.95 11.95l.85.85M12.8 5.2l-.85.85"
            stroke={isDay ? '#F59E0B' : '#60A5FA'}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </motion.g>
        <motion.path
          d="M8.5 18.5h8.2a3.3 3.3 0 0 0 .35-6.58A4.6 4.6 0 0 0 8.1 10.7a3.9 3.9 0 0 0 .4 7.8Z"
          fill="currentColor"
          className="text-slate-200 dark:text-slate-300"
          stroke="#94A3B8"
          strokeWidth="1.2"
          animate={reduceMotion ? undefined : { x: [-0.8, 0.9, -0.8] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </svg>
    );
  }

  if (condition === 'rain' || condition === 'drizzle') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <path
          d="M7.2 15.2h9.5a3.3 3.3 0 0 0 .4-6.58A4.8 4.8 0 0 0 7.7 7.4a4 4 0 0 0-.5 7.8Z"
          fill="currentColor"
          className="text-slate-300 dark:text-slate-400"
          stroke="#64748B"
          strokeWidth="1.2"
        />
        {[8.5, 12.2, 15.8].map((x, idx) => (
          <motion.line
            key={x}
            x1={x}
            y1="16.5"
            x2={x - 1}
            y2="19.6"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinecap="round"
            animate={
              reduceMotion
                ? undefined
                : { y: [-1, 3.2], opacity: [0, 1, 0] }
            }
            transition={
              reduceMotion
                ? undefined
                : {
                    duration: condition === 'drizzle' ? 1.3 : 0.9,
                    delay: idx * 0.24,
                    repeat: Infinity,
                    ease: 'linear',
                  }
            }
          />
        ))}
      </svg>
    );
  }

  if (condition === 'thunderstorm') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <path
          d="M7.2 14.5h9.5a3.3 3.3 0 0 0 .4-6.58A4.8 4.8 0 0 0 7.7 6.7a4 4 0 0 0-.5 7.8Z"
          fill="currentColor"
          className="text-slate-400 dark:text-slate-500"
          stroke="#475569"
          strokeWidth="1.2"
        />
        <motion.path
          d="M12.6 13.5 10.2 17.3h2.4l-1 3.4 3.6-4.6h-2.5l1.1-2.6Z"
          fill="#FBBF24"
          animate={
            reduceMotion
              ? undefined
              : { opacity: [0.25, 1, 0.2, 0.95, 0.25] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </svg>
    );
  }

  if (condition === 'snow') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={sizeClass}
        aria-hidden="true"
      >
        <path
          d="M7.2 14.8h9.5a3.3 3.3 0 0 0 .4-6.58A4.8 4.8 0 0 0 7.7 7a4 4 0 0 0-.5 7.8Z"
          fill="currentColor"
          className="text-slate-200 dark:text-slate-300"
          stroke="#94A3B8"
          strokeWidth="1.2"
        />
        {[8.8, 12.2, 15.6].map((x, idx) => (
          <motion.circle
            key={x}
            cx={x}
            cy="17"
            r="1.15"
            fill="#BAE6FD"
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [-0.8, 3.6],
                    x: [0, idx % 2 === 0 ? 1 : -1, 0],
                    opacity: [0, 1, 0],
                  }
            }
            transition={
              reduceMotion
                ? undefined
                : {
                    duration: 1.7,
                    delay: idx * 0.35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
          />
        ))}
      </svg>
    );
  }

  // Cloudy / Fog
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={sizeClass}
      aria-hidden="true"
    >
      <motion.path
        d="M7.2 16.4h9.5a3.3 3.3 0 0 0 .4-6.58A4.8 4.8 0 0 0 7.7 8.6a4 4 0 0 0-.5 7.8Z"
        fill="currentColor"
        className="text-slate-200 dark:text-slate-300"
        stroke="#94A3B8"
        strokeWidth="1.25"
        animate={reduceMotion ? undefined : { x: [-1, 1, -1] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
        }
      />
      {condition === 'fog' && (
        <motion.path
          d="M6.5 19.2h11"
          stroke="#94A3B8"
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={reduceMotion ? undefined : { opacity: [0.4, 0.9, 0.4] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      )}
    </svg>
  );
};
