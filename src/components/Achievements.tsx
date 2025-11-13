import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiAward, FiTrendingUp } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const Achievements = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.achievement-card', { opacity: 0, y: 40 });
      
      gsap.to('.achievement-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toppers = [
    {
      name: 'Priya Sharma',
      grade: 'Class 12 - Science',
      marks: '98.2%',
      achievement: 'CBSE Board Topper',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    },
    {
      name: 'Arjun Kumar',
      grade: 'Class 10',
      marks: '97.8%',
      achievement: 'District Rank 1',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    },
    {
      name: 'Ananya Reddy',
      grade: 'Class 12 - Commerce',
      marks: '96.4%',
      achievement: 'Commerce Stream Topper',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    },
    {
      name: 'Vikram Patel',
      grade: 'Class 10',
      marks: '96.0%',
      achievement: 'Science Olympiad Gold',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    },
    {
      name: 'Meera Nair',
      grade: 'Class 12 - Humanities',
      marks: '95.6%',
      achievement: 'State Rank 3',
      image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop',
    },
    {
      name: 'Rahul Iyer',
      grade: 'Class 10',
      marks: '95.2%',
      achievement: 'Maths Excellence Award',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    },
  ];

  return (
    <section id="achievements" ref={sectionRef} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <FiAward className="text-accent text-3xl" />
            <h2 className="text-4xl md:text-5xl font-bold">Student Achievements</h2>
            <FiTrendingUp className="text-accent text-3xl" />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrating our brilliant minds who have made us proud with their exceptional academic performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {toppers.map((student, index) => (
            <div 
              key={index}
              className="achievement-card bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-premium transition-smooth hover:-translate-y-2 border border-border opacity-100"
            >
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                <img 
                  src={student.image} 
                  alt={student.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold text-sm shadow-glow">
                  {student.marks}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground">{student.name}</h3>
                <p className="text-primary font-semibold mb-1">{student.grade}</p>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <FiAward className="text-accent" />
                  <span>{student.achievement}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-secondary rounded-xl">
            <h4 className="text-3xl font-bold text-primary mb-2">100%</h4>
            <p className="text-muted-foreground text-sm">Board Pass Rate</p>
          </div>
          <div className="text-center p-6 bg-secondary rounded-xl">
            <h4 className="text-3xl font-bold text-primary mb-2">45+</h4>
            <p className="text-muted-foreground text-sm">Students Above 95%</p>
          </div>
          <div className="text-center p-6 bg-secondary rounded-xl">
            <h4 className="text-3xl font-bold text-primary mb-2">12</h4>
            <p className="text-muted-foreground text-sm">State Ranks</p>
          </div>
          <div className="text-center p-6 bg-secondary rounded-xl">
            <h4 className="text-3xl font-bold text-primary mb-2">98.4%</h4>
            <p className="text-muted-foreground text-sm">Average Score</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
