import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiX } from 'react-icons/fi';
import heroCampus from '@/assets/hero-campus.jpg';
import smartClassroom from '@/assets/smart-classroom.jpg';
import scienceLab from '@/assets/science-lab.jpg';
import library from '@/assets/library.jpg';
import sportsComplex from '@/assets/sports-complex.jpg';
import studentsHappy from '@/assets/students-happy.jpg';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.gallery-item', { opacity: 0, scale: 0.9 });
      
      gsap.to('.gallery-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const images = [
    { src: heroCampus, alt: 'Campus View' },
    { src: smartClassroom, alt: 'Smart Classroom' },
    { src: scienceLab, alt: 'Science Laboratory' },
    { src: library, alt: 'Library' },
    { src: sportsComplex, alt: 'Sports Complex' },
    { src: studentsHappy, alt: 'Happy Students' },
  ];

  return (
    <section id="gallery" ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Campus Gallery</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A glimpse into our vibrant campus life and world-class infrastructure
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div 
              key={index}
              className="gallery-item relative group cursor-pointer rounded-xl overflow-hidden aspect-square"
              onClick={() => setSelectedImage(image.src)}
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-smooth" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-background/95 backdrop-blur-lg z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-8 right-8 text-foreground text-4xl hover:text-accent transition-smooth"
            onClick={() => setSelectedImage(null)}
            aria-label="Close"
          >
            <FiX />
          </button>
          <img 
            src={selectedImage} 
            alt="Gallery Image"
            className="max-w-full max-h-full rounded-2xl shadow-premium"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
