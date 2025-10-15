'use client';
import { React, useState, useEffect } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { SlideComponent } from './SlideComponet';
import Image from 'next/image'


const HeroComponent = () => {

  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const slides = [
    {
      id: 1,
      image: '/banner-1.jpg',
      title: 'Slide 1',
      mainTitle: 'New Arrivals',
      price: '$99.99',
      ctaAction: () => alert('Slide 1 - CTA clickeado')
    },
    {
      id: 2,
      image: '/banner-2.jpg',
      title: 'Slide 2',
      mainTitle: 'Summer Collection',
      price: '$79.99',
      ctaAction: () => alert('Slide 2 - CTA clickeado')
    },
    {
      id: 3,
      image: '/banner-3.jpg',
      title: 'Slide 3',
      mainTitle: 'Exclusive Offers',
      price: '$59.99',
      ctaAction: () => alert('Slide 3 - CTA clickeado')
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setAutoplay(false);
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoplay(false);
  }

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setAutoplay(false);
  }

  useEffect(() => {
    if (!autoplay) {
      const timer = setTimeout(() => setAutoplay(true), 5000);
      return () => clearTimeout(timer);
    }
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoplay, slides.length]);


  return (
    <div className='relative w-full'>
      
      <div className="container pt-6 lg:pt-0 relative w-full h-[300px] md:h-[500px] lg:h-[600px]">
        {slides.map((slide) => (
          <SlideComponent key={slide.id} {...slide} currentSlide={currentSlide} />
        ))}
      </div>

      {/* Flechas de navegación */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-1/14 top-1/2 transform -translate-y-1/2 z-20 md:bg-[var(--accent)] hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label="Slide anterior"
      >
        <FiChevronLeft size={28} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-1/14 top-1/2 transform -translate-y-1/2 z-20 md:bg-[var(--accent)] hover:bg-black/50 text-white p-3 rounded-full transition-all duration-300 backdrop-blur-sm"
        aria-label="Siguiente slide"
      >
        <FiChevronRight size={28} />
      </button>

      {/* Dots de navegación */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${index === currentSlide
              ? 'bg-white w-8 h-3'
              : 'bg-white/50 hover:bg-white/75 w-3 h-3'
              }`}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroComponent