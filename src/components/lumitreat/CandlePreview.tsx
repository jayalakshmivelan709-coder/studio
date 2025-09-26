"use client";

import type { CandleDesign } from '@/types';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface CandlePreviewProps {
  design: CandleDesign;
}

const WICK_COLORS: Record<string, string> = {
  'Pretzel Stick': '#A0522D',
  'Licorice Strand': '#1A1A1A',
  'Almond Stick': '#F5DEB3',
};

const Sprinkles = () => (
  <div className="absolute inset-0">
    {[...Array(30)].map((_, i) => {
      const colors = ['#ff7a7a', '#7afaff', '#da7aff', '#fffa7a', '#7aff8d'];
      const style = {
        position: 'absolute',
        width: '4px',
        height: '10px',
        backgroundColor: colors[i % colors.length],
        borderRadius: '2px',
        top: `${10 + Math.random() * 20}%`,
        left: `${10 + Math.random() * 80}%`,
        transform: `rotate(${Math.random() * 90}deg)`,
      };
      return <div key={i} style={style} />;
    })}
  </div>
);

const GoldFlakes = () => (
    <div className="absolute inset-0">
      {[...Array(20)].map((_, i) => {
        const style = {
          position: 'absolute',
          width: `${5 + Math.random() * 5}px`,
          height: `${5 + Math.random() * 5}px`,
          backgroundColor: '#FFD700',
          clipPath: 'polygon(50% 0%, 83% 12%, 100% 43%, 94% 78%, 68% 100%, 32% 100%, 6% 78%, 0% 43%, 17% 12%)',
          top: `${10 + Math.random() * 20}%`,
          left: `${10 + Math.random() * 80}%`,
          transform: `rotate(${Math.random() * 360}deg)`,
          opacity: 0.8
        };
        return <div key={i} style={style} />;
      })}
    </div>
  );

const CocoaDrizzle = () => (
  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
    <path
      d="M10,20 Q20,10 30,20 T50,20 Q60,30, 70,20 T90,20 M15,30 Q25,20 35,30 T55,30 Q65,40, 75,30 T95,30"
      fill="none"
      stroke="#5C2C06"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);


export default function CandlePreview({ design }: CandlePreviewProps) {
  const { shape, color, wick, toppings } = design;

  const candleShapeClasses = {
    Pillar: 'w-48 h-64 rounded-lg',
    Tapered: 'w-32 h-72 [clip-path:polygon(15%_0,85%_0,100%_100%,0_100%)]',
    Tart: 'w-56 h-32 rounded-lg',
  };

  const wickShapeClasses = {
    Pillar: 'h-8 -top-8',
    Tapered: 'h-6 -top-6',
    Tart: 'h-8 -top-8',
  };

  return (
    <div className="relative flex justify-center items-center bg-muted/30 aspect-[4/3]">
      <div className="relative flex justify-center" style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))' }}>
        <AnimatePresence>
            <motion.div
                key={shape + color}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={cn('relative transition-all duration-300', candleShapeClasses[shape])}
                style={{ backgroundColor: color }}
            >
                <div
                    className={cn('absolute left-1/2 -translate-x-1/2 w-2 rounded-t-full', wickShapeClasses[shape])}
                    style={{ backgroundColor: WICK_COLORS[wick] }}
                />
                
                <AnimatePresence>
                    {toppings.includes('Sprinkles') && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><Sprinkles /></motion.div>}
                    {toppings.includes('Gold Flakes') && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><GoldFlakes /></motion.div>}
                    {toppings.includes('Cocoa Drizzle') && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><CocoaDrizzle /></motion.div>}
                </AnimatePresence>

            </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
