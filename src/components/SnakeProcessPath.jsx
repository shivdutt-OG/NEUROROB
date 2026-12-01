import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Rocket, PackageCheck } from 'lucide-react';

/**
 * SnakeProcessPath
 *
 * Desktop:
 * - Cards alternate left/right.
 * - Circles remain on the left/right snake positions.
 * - Each card is centered directly underneath its circle.
 * - The snake path remains unchanged.
 *
 * Mobile:
 * - Simple vertical layout.
 */

const ROW_HEIGHT = 232;

const NODE_LEFT_X = 21;
const NODE_RIGHT_X = 79;

const SnakeProcessPath = ({ steps }) => {
  const totalHeight = steps.length * ROW_HEIGHT;

  // Exact positions used by both the SVG path and the circles
  const points = useMemo(() => {
    return steps.map((_, i) => ({
      x: i % 2 === 0 ? NODE_LEFT_X : NODE_RIGHT_X,
      y: i * ROW_HEIGHT + ROW_HEIGHT / 2,
    }));
  }, [steps]);

  // Smooth snake path
  const pathD = useMemo(() => {
    return points.reduce((d, pt, i) => {
      if (i === 0) {
        return `M ${pt.x} ${pt.y}`;
      }

      const prev = points[i - 1];
      const midY = (prev.y + pt.y) / 2;

      return `${d} C ${prev.x} ${midY}, ${pt.x} ${midY}, ${pt.x} ${pt.y}`;
    }, '');
  }, [points]);

  return (
    <div className="w-full">

      {/* =========================================================
          DESKTOP / TABLET
      ========================================================== */}
      <div
        className="relative hidden md:block"
        style={{ height: totalHeight }}
      >

        {/* ================= SVG PATH ================= */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox={`0 0 100 ${totalHeight}`}
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Background path */}
          <path
            d={pathD}
            stroke="#2A2A2A"
            strokeWidth="0.25"
            strokeLinecap="round"
          />

          {/* Animated orange path */}
          <motion.path
            d={pathD}
            stroke="#FF7A00"
            strokeWidth="0.25"
            strokeLinecap="round"
            strokeDasharray="0.8 1"
            initial={{
              pathLength: 0,
              opacity: 0,
            }}
            whileInView={{
              pathLength: 1,
              opacity: 1,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: 1.6,
              ease: 'easeInOut',
            }}
          />
        </svg>

        {/* ================= STEPS ================= */}
        {steps.map((step, i) => {
          const isFirst = i === 0;
          const isLast = i === steps.length - 1;

          const nodeX =
            i % 2 === 0 ? NODE_LEFT_X : NODE_RIGHT_X;

          const nodeY =
            i * ROW_HEIGHT + ROW_HEIGHT / 2;

          return (
            <React.Fragment key={step.no}>

              {/* =================================================
                  NODE
              ================================================== */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.6,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.6,
                }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.1,
                }}
                className="absolute z-20 flex flex-col items-center gap-2"
                style={{
                  left: `${nodeX}%`,
                  top: `${nodeY}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div
                  className="
                    w-16 h-16
                    rounded-full
                    flex items-center justify-center
                    border-2 border-primary-accent
                    bg-[#0f0f0f]
                    shadow-[0_0_20px_rgba(255,122,0,0.35)]
                  "
                >
                  {isFirst ? (
                    <Rocket className="w-6 h-6 text-primary-accent" />
                  ) : isLast ? (
                    <PackageCheck className="w-6 h-6 text-primary-accent" />
                  ) : (
                    <span
                      className="
                        font-orbitron
                        font-bold
                        text-primary-accent
                        text-lg
                      "
                    >
                      {step.no}
                    </span>
                  )}
                </div>

                {(isFirst || isLast) && (
                  <span
                    className="
                      text-[10px]
                      font-bold
                      tracking-widest
                      uppercase
                      text-primary-accent
                      whitespace-nowrap
                    "
                  >
                    {isFirst ? 'Start' : 'Shipped'}
                  </span>
                )}
              </motion.div>

              {/* =================================================
                  CARD
                  Centered directly underneath the circle.

                  IMPORTANT: this element does NOT animate x/y.
                  Framer Motion takes over the `transform` CSS
                  property the moment you animate a motion value
                  like x or y — it composes its own transform from
                  those values and silently drops any transform you
                  set in `style` (here, translateX(-50%)). That was
                  what knocked the card off-center from its circle.
                  Only opacity is animated, so the style transform
                  stays in full control of horizontal centering.
              ================================================== */}
              <motion.div
                initial={{
                  opacity: 0,
                }}
                whileInView={{
                  opacity: 1,
                }}
                viewport={{
                  once: true,
                  amount: 0.4,
                }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.1 + 0.1,
                }}
                className="
                  absolute
                  glass-panel
                  rounded-xl
                  p-5
                  z-10
                "
                style={{
                  left: `${nodeX}%`,
                  top: `${nodeY + 48}px`,
                  transform: 'translateX(-50%)',
                  width: '42%',
                }}
              >
                <h4 className="font-bold text-white mb-1.5">
                  {step.title}
                </h4>

                <p className="text-sm text-secondary-text leading-relaxed">
                  {step.description}
                </p>
              </motion.div>

            </React.Fragment>
          );
        })}
      </div>

      {/* =========================================================
          MOBILE
      ========================================================== */}
      <div className="md:hidden space-y-4">

        {steps.map((step, i) => {
          const isFirst = i === 0;
          const isLast = i === steps.length - 1;

          return (
            <motion.div
              key={step.no}
              initial={{
                opacity: 0,
                x: -20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.3,
              }}
              transition={{
                duration: 0.4,
                delay: i * 0.06,
              }}
              className="
                glass-panel
                p-5
                rounded-xl
                flex
                items-start
                gap-4
              "
            >

              {/* Mobile node */}
              <div
                className="
                  w-11 h-11
                  rounded-full
                  flex items-center justify-center
                  border-2
                  border-primary-accent
                  bg-[#0f0f0f]
                  shrink-0
                "
              >
                {isFirst ? (
                  <Rocket className="w-4 h-4 text-primary-accent" />
                ) : isLast ? (
                  <PackageCheck className="w-4 h-4 text-primary-accent" />
                ) : (
                  <span
                    className="
                      font-orbitron
                      font-bold
                      text-primary-accent
                      text-xs
                    "
                  >
                    {step.no}
                  </span>
                )}
              </div>

              {/* Mobile content */}
              <div>
                <h4 className="font-bold text-white mb-1">
                  {step.title}
                </h4>

                <p className="text-sm text-secondary-text leading-relaxed">
                  {step.description}
                </p>
              </div>

            </motion.div>
          );
        })}

      </div>
    </div>
  );
};

export default SnakeProcessPath;
