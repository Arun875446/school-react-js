import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import smartClassroom from '@/assets/smart-classroom.jpg';
import scienceLab from '@/assets/science-lab.jpg';
import library from '@/assets/library.jpg';
import sportsComplex from '@/assets/sports-complex.jpg';

gsap.registerPlugin(ScrollTrigger);

const Facilities = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.facility-card', { opacity: 0, scale: 0.95 });
      
      gsap.to('.facility-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
        scale: 1,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const facilities = [
    {
      image: smartClassroom,
      title: 'Smart Classrooms',
      description: 'Interactive digital learning environments with modern technology',
    },
    {
      image: scienceLab,
      title: 'Advanced Laboratories',
      description: 'State-of-the-art science labs for hands-on experimentation',
    },
    {
      image: library,
      title: 'Modern Library',
      description: 'Extensive collection with digital resources and quiet study spaces',
    },
    {
      image: sportsComplex,
      title: 'Sports Complex',
      description: 'Professional-grade facilities for cricket, basketball, athletics & more',
    },
  ];

  return (
    <section id="facilities" ref={sectionRef} className="py-20 gradient-soft">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">World-Class Facilities</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Modern infrastructure designed to inspire learning, creativity, and holistic growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {facilities.map((facility, index) => (
            <div 
              key={index}
              className="facility-card group relative rounded-2xl overflow-hidden shadow-card hover:shadow-premium transition-smooth"
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={facility.image} 
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-bold mb-2 text-foreground">{facility.title}</h3>
                <p className="text-muted-foreground">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Facilities List */}
        <div className="mt-16 bg-card rounded-2xl p-8 shadow-card">
          <h3 className="text-2xl font-bold mb-6 text-center">More Facilities</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'Air-Conditioned Transport',
              'Medical Room',
              'Computer Labs',
              'Arts & Music Rooms',
              'Indoor Games Arena',
              'Cafeteria',
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Facilities;
