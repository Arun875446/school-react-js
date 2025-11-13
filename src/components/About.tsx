import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Counter from './Counter';
import studentsHappy from '@/assets/students-happy.jpg';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.about-content', { opacity: 0, y: 40 });
      
      gsap.to('.about-content', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 gradient-soft">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="about-content">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About Excellence Academy
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Founded with a vision to create future leaders, Excellence Academy stands as a beacon 
              of quality education in Tamil Nadu. Our CBSE-affiliated institution combines academic 
              rigor with character building, ensuring every student reaches their fullest potential.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              We believe in holistic development – nurturing not just brilliant minds, but compassionate 
              hearts and resilient spirits. Our experienced faculty, state-of-the-art facilities, and 
              student-centric approach create an environment where learning becomes a joyful journey.
            </p>

            {/* Stats Counter */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <Counter end={2500} suffix="+" />
                <p className="text-sm text-muted-foreground mt-2">Students</p>
              </div>
              <div className="text-center">
                <Counter end={150} suffix="+" />
                <p className="text-sm text-muted-foreground mt-2">Teachers</p>
              </div>
              <div className="text-center">
                <Counter end={25} suffix="+" />
                <p className="text-sm text-muted-foreground mt-2">Years</p>
              </div>
            </div>
          </div>

          <div className="about-content">
            <div className="relative">
              <img 
                src={studentsHappy} 
                alt="Happy Students at Excellence Academy"
                className="rounded-2xl shadow-premium w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 gradient-accent rounded-2xl opacity-20 -z-10" />
              <div className="absolute -top-6 -right-6 w-40 h-40 gradient-hero rounded-2xl opacity-15 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
