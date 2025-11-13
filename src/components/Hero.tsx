import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Button } from './ui/button';
import { FiArrowRight, FiBookOpen, FiAward } from 'react-icons/fi';
import heroCampus from '@/assets/hero-campus.jpg';

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const floatingRef1 = useRef<HTMLDivElement>(null);
  const floatingRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Hero Animations
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
      });

      gsap.from(subtitleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });

      gsap.from(ctaRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'power2.out',
      });

      // Floating animation for decorative elements
      gsap.to(floatingRef1.current, {
        y: -20,
        rotation: 5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(floatingRef2.current, {
        y: -30,
        rotation: -5,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="hero" 
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroCampus} 
          alt="Excellence Academy Campus"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/60" />
      </div>

      {/* Floating Decorative Elements */}
      <div ref={floatingRef1} className="absolute top-32 right-20 opacity-20 hidden lg:block">
        <FiBookOpen className="text-accent text-8xl" />
      </div>
      <div ref={floatingRef2} className="absolute bottom-32 right-40 opacity-15 hidden lg:block">
        <FiAward className="text-primary text-7xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 
            ref={titleRef}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Nurturing Excellence,
            <span className="block text-primary">
              Building Futures
            </span>
          </h1>
          
          <p 
            ref={subtitleRef}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl"
          >
            Join Tamil Nadu's premier CBSE institution where tradition meets innovation. 
            Empowering young minds with world-class education, modern facilities, and holistic development.
          </p>
          
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact">
              <Button 
                size="lg"
                className="gradient-accent shadow-glow text-lg hover:scale-105 transition-smooth"
              >
                Enroll Now <FiArrowRight className="ml-2" />
              </Button>
            </Link>
            <Link to="/about">
              <Button 
                size="lg"
                variant="outline"
                className="text-lg hover:bg-secondary transition-smooth"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
