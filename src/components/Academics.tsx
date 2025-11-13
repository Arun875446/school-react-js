import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiBookOpen, FiUsers, FiTrendingUp, FiAward } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const Academics = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.academic-card', { opacity: 0, y: 30 });
      
      gsap.to('.academic-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const programs = [
    {
      icon: <FiBookOpen />,
      title: 'Primary Education',
      grades: 'Classes 1-5',
      description: 'Building strong foundations with interactive learning and creative exploration.',
    },
    {
      icon: <FiUsers />,
      title: 'Middle School',
      grades: 'Classes 6-8',
      description: 'Developing critical thinking and subject expertise through experiential learning.',
    },
    {
      icon: <FiTrendingUp />,
      title: 'Secondary Education',
      grades: 'Classes 9-10',
      description: 'CBSE board preparation with comprehensive subject knowledge and skill development.',
    },
    {
      icon: <FiAward />,
      title: 'Senior Secondary',
      grades: 'Classes 11-12',
      description: 'Specialized streams (Science, Commerce, Humanities) for career-focused excellence.',
    },
  ];

  return (
    <section id="academics" ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Academic Excellence</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            CBSE-affiliated curriculum designed to foster intellectual growth, creativity, and lifelong learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="academic-card bg-card rounded-2xl p-8 shadow-card hover:shadow-premium transition-smooth hover:-translate-y-2 border border-border"
            >
              <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center text-primary-foreground text-2xl mb-6">
                {program.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{program.title}</h3>
              <p className="text-accent font-semibold mb-4">{program.grades}</p>
              <p className="text-muted-foreground">{program.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-secondary rounded-xl">
            <h4 className="font-bold text-lg mb-2">Smart Classrooms</h4>
            <p className="text-muted-foreground text-sm">Interactive digital boards and modern teaching aids</p>
          </div>
          <div className="text-center p-6 bg-secondary rounded-xl">
            <h4 className="font-bold text-lg mb-2">Expert Faculty</h4>
            <p className="text-muted-foreground text-sm">Highly qualified teachers with proven track records</p>
          </div>
          <div className="text-center p-6 bg-secondary rounded-xl">
            <h4 className="font-bold text-lg mb-2">Career Guidance</h4>
            <p className="text-muted-foreground text-sm">Personalized counseling for future success</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;
