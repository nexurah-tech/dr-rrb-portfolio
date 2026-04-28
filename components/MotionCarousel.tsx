'use client';

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { EmblaOptionsType } from 'embla-carousel';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Card } from './ui/card';

interface Testimonial {
  quote: string;
  name: string;
  title: string;
  avatar?: string;
}

interface MotionCarouselProps {
  testimonials: Testimonial[];
  options?: EmblaOptionsType;
}

export default function MotionCarousel({ testimonials, options }: MotionCarouselProps) {
  const displayTestimonials = testimonials.length > 0 && testimonials.length <= 3 
    ? [...testimonials, ...testimonials, ...testimonials] 
    : testimonials;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    ...options,
    loop: displayTestimonials.length > 1
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);
  const [isOverButton, setIsOverButton] = useState(false);

  const springConfig = { damping: 25, stiffness: 400 };
  const heartX = useSpring(cursorX, springConfig);
  const heartY = useSpring(cursorY, springConfig);

  const onMouseEnter = useCallback(
    (e: React.MouseEvent) => {
      setIsHovering(true);
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
    },
    [cursorX, cursorY]
  );

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
    },
    [cursorX, cursorY]
  );

  const onScroll = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onScroll);
    emblaApi.on('reInit', onScroll);
    onScroll();
  }, [emblaApi, onScroll]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={() => {
        setIsHovering(false);
        setIsOverButton(false);
      }}
      className="group relative mx-auto max-w-6xl px-4 md:px-12 lg:cursor-none"
    >
      <AnimatePresence>
        {isHovering ? (
          <motion.div
            style={{
              x: heartX,
              y: heartY,
              position: 'fixed',
              top: 0,
              left: 0,
              pointerEvents: 'none',
              zIndex: 9999,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="pointer-events-none hidden items-center justify-center lg:flex"
          >
            <motion.div
              animate={{
                scale: isOverButton ? [1.2, 1.5, 1.2] : [1, 1.3, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: isOverButton ? 0.8 : 1.5,
                ease: 'easeInOut',
              }}
            >
              <Heart
                size={isOverButton ? 18 : 20}
                fill={isOverButton ? '#fff' : '#0f52ba'}
                stroke={isOverButton ? '#0f52ba' : 'none'}
                strokeWidth={isOverButton ? 2 : 0}
                className="transition-colors duration-300"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-6 flex touch-pan-y">
          {displayTestimonials.map((item, index) => (
            <div
              key={index}
              className="min-w-0 flex-[0_0_100%] py-6 pl-6 md:flex-[0_0_50%] lg:flex-[0_0_33.33%]"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <Card className="group/card relative flex h-full flex-col overflow-hidden rounded-[2.5rem] border-none bg-[#fdfdfd] p-[2px]">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 via-brand-200 to-[#FFFF99] opacity-30 transition-opacity duration-1000 group-hover/card:opacity-70" />

                  <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[2.4rem] bg-white p-5 md:p-6">
                    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,_rgba(15,82,186,0.03)_0%,_transparent_50%)]" />
                    <div className="pointer-events-none absolute inset-0 bg-brand-50/30" />
                    <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 rounded-full bg-brand-50/40 blur-3xl" />

                    <div className="relative z-10 flex h-full flex-col">
                      <div className="mb-3 flex items-start justify-between">
                        <Quote
                          className="h-8 w-8 -rotate-1 text-brand-500/40 transition-transform duration-700 group-hover/card:rotate-0"
                          strokeWidth={1}
                        />
                      </div>

                      <p className="mb-4 flex-grow font-heading text-base font-medium italic leading-[1.6] tracking-[-0.01em] text-slate-800 md:text-[1.1rem]">
                        &ldquo;{item.quote}&rdquo;
                      </p>

                      <div className="mb-3 flex items-center gap-2">
                        <div className="h-[1.5px] w-12 rounded-full bg-gradient-to-r from-brand-600 to-[#FFFF99] shadow-sm" />
                      </div>

                      <div className="mt-auto flex items-end justify-between gap-3">
                        <div className="space-y-0.5">
                          <p className="text-base font-black leading-none tracking-tight text-brand-950 transition-colors group-hover/card:text-brand-600">
                            {item.name}
                          </p>
                          <p className="max-w-[180px] text-[8px] font-black uppercase leading-[1.4] tracking-[0.25em] text-brand-700 opacity-80 md:text-[9.5px]">
                            {item.title}
                          </p>
                        </div>

                        {/* Avatar removed as per request */}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute left-0 right-0 top-1/2 z-20 hidden md:flex -translate-y-1/2 justify-between px-1 md:-mx-12">
        <button
          type="button"
          onClick={scrollPrev}
          onMouseEnter={() => setIsOverButton(true)}
          onMouseLeave={() => setIsOverButton(false)}
          className="pointer-events-auto flex h-10 w-10 cursor-none items-center justify-center rounded-full border border-brand-100 bg-white/90 text-brand-600 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-brand-500 hover:text-white active:scale-95"
        >
          <ChevronLeft className="h-5 w-5 focus:outline-none" />
        </button>
        <button
          type="button"
          onClick={scrollNext}
          onMouseEnter={() => setIsOverButton(true)}
          onMouseLeave={() => setIsOverButton(false)}
          className="pointer-events-auto flex h-10 w-10 cursor-none items-center justify-center rounded-full border border-brand-100 bg-white/90 text-brand-600 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-brand-500 hover:text-white active:scale-95"
        >
          <ChevronRight className="h-5 w-5 focus:outline-none" />
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => emblaApi && emblaApi.scrollTo(index)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              selectedIndex % testimonials.length === index ? 'w-8 bg-brand-500' : 'w-2 bg-brand-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
