"use client"

import React, { useState, useEffect, useCallback, useRef } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { EmblaCarouselType } from 'embla-carousel'
import Autoplay from 'embla-carousel-autoplay'
import Image from 'next/image'
import { DotButton, PrevButton, NextButton } from './hero-slider-controls'
import { CarFilters } from '../car-filters'
import { motion } from 'framer-motion'

const slides = [
  {
    image: "https://placehold.co/1920x1080.png",
    alt: "Sleek black sedan on a city street at night",
    dataAiHint: "dark luxury car",
    headline: "Experience True Luxury",
    subHeadline: "Find the perfect sedan for your sophisticated journey."
  },
  {
    image: "https://placehold.co/1920x1080.png",
    alt: "Red convertible sports car on a coastal highway",
    dataAiHint: "red sports car",
    headline: "Feel the Wind in Your Hair",
    subHeadline: "Top-down adventures await in our convertible collection."
  },
  {
    image: "https://placehold.co/1920x1080.png",
    alt: "White SUV on a mountain road",
    dataAiHint: "white suv mountain",
    headline: "Explore Without Limits",
    subHeadline: "Our SUVs are built for your family's next big adventure."
  },
  {
    image: "https://placehold.co/1920x1080.png",
    alt: "Futuristic electric car charging in a modern garage",
    dataAiHint: "electric car charging",
    headline: "Drive the Future",
    subHeadline: "Discover our range of cutting-edge electric vehicles."
  },
  {
    image: "https://placehold.co/1920x1080.png",
    alt: "Rugged pickup truck in a desert landscape",
    dataAiHint: "pickup truck desert",
    headline: "Power and Performance",
    subHeadline: "Get the job done with our durable and reliable trucks."
  }
];

export const HeroSlider = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 8000, stopOnInteraction: false, stopOnMouseEnter: true })]);
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi])

  const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setPrevBtnDisabled(!emblaApi.canScrollPrev())
    setNextBtnDisabled(!emblaApi.canScrollNext())
  }, [])
  
  const onScroll = useCallback((emblaApi: EmblaCarouselType) => {
    const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()))
    setScrollProgress(progress * 100)
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    onSelect(emblaApi)
    onScroll(emblaApi)
    emblaApi.on('select', onSelect)
    emblaApi.on('scroll', onScroll)
    emblaApi.on('reInit', onSelect)
  }, [emblaApi, onSelect, onScroll])

  return (
    <section className="relative w-full h-screen overflow-hidden" ref={emblaRef}>
      <div className="flex h-full">
        {slides.map((slide, index) => (
          <div className="relative flex-[0_0_100%] h-full" key={index}>
            <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  className="object-cover w-full h-full animate-ken-burns"
                  priority={index === 0}
                  data-ai-hint={slide.dataAiHint}
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-black/30 to-transparent"></div>
          </div>
        ))}
      </div>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <motion.div
            key={selectedIndex} // Re-trigger animation on slide change
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center text-white"
        >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-shadow-lg">
                {slides[selectedIndex].headline}
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-shadow">
                {slides[selectedIndex].subHeadline}
            </p>
        </motion.div>
      </div>
      
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4">
        <CarFilters />
      </div>


      <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between">
        <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
        <NextButton onClick={scrollNext} disabled={nextBtnDisabled} />
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <DotButton
            key={index}
            onClick={() => scrollTo(index)}
            className={'h-3 w-3 after:h-3 after:w-3'.concat(
              index === selectedIndex ? ' after:bg-white' : ' after:bg-white/50'
            )}
          />
        ))}
      </div>
      
      <div className="absolute bottom-0 left-0 h-1 bg-white/20 w-full">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-linear" 
            style={{ width: `${scrollProgress}%` }}
          ></div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1">
          <div className="h-full bg-primary animate-autoplay-progress" style={{ animationDuration: '8s' }}></div>
      </div>

    </section>
  )
}
