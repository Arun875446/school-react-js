import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const testimonials = [
    {
      name: 'Priya Ramesh',
      role: 'Parent - Class 8 Student',
      content: 'Excellence Academy has transformed my daughter\'s learning journey. The caring faculty and modern approach make education truly enjoyable. Best decision we made!',
      rating: 5,
    },
    {
      name: 'Rajesh Kumar',
      role: 'Parent - Class 12 Student',
      content: 'The holistic development approach here is remarkable. My son not only excels academically but also in sports and arts. The teachers genuinely care about each student.',
      rating: 5,
    },
    {
      name: 'Lakshmi Sundar',
      role: 'Parent - Class 5 Student',
      content: 'From infrastructure to teaching methods, everything is top-notch. The smart classrooms and interactive learning keep my child engaged and curious.',
      rating: 5,
    },
    {
      name: 'Arun Selvam',
      role: 'Alumni - Class of 2022',
      content: 'Excellence Academy prepared me for both board exams and life. The values instilled here continue to guide me in college. Forever grateful!',
      rating: 5,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('.testimonial-content', { opacity: 0, y: 40 });
      
      gsap.to('.testimonial-content', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 gradient-soft">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Parents Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from our proud parents and students about their Excellence Academy experience
          </p>
        </div>

        <div className="testimonial-content max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-premium relative">
            {/* Stars */}
            <div className="flex gap-1 mb-6 justify-center">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <FiStar key={i} className="text-accent fill-accent text-xl" />
              ))}
            </div>

            {/* Content */}
            <p className="text-lg md:text-xl text-muted-foreground text-center mb-8 italic">
              "{testimonials[currentIndex].content}"
            </p>

            {/* Author */}
            <div className="text-center">
              <h4 className="font-bold text-xl mb-1">{testimonials[currentIndex].name}</h4>
              <p className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4 justify-center mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-secondary hover:bg-accent transition-smooth flex items-center justify-center"
                aria-label="Previous testimonial"
              >
                <FiChevronLeft className="text-xl" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-secondary hover:bg-accent transition-smooth flex items-center justify-center"
                aria-label="Next testimonial"
              >
                <FiChevronRight className="text-xl" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex gap-2 justify-center mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-smooth ${
                    index === currentIndex ? 'bg-accent w-8' : 'bg-muted'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
