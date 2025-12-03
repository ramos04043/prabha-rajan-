import { Star, Quote } from 'lucide-react';
import Hero from '@/components/Hero';
import { useState, useEffect, useRef } from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Alvis Andrews',
      role: '12th Grade Student',
      location: 'Chennai',
      text: 'Elysian inspires is truly one of the best destination for career guidance. Ms. Prabha is a kind and encouraging person who has a diverse knowledge on career guidance. Truly had a great experience.',
      rating: 5,
    },
    {
      name: 'Gayathri G',
      role: 'IT Professional (8 years)',
      location: 'Chengalpattu',
      text: 'I was in a really bad situation before. I didn\'t have confidence. I thought it was because of the career I chose. I thought that I wasn\'t right for this. But after I came, my doubts are clarified and now I at least feel positive after I got advice from you ma\'am. Thanks a lot.',
      date: 'October 6, 2019',
      rating: 5,
    },
    {
      name: 'Aishwarya Sridhar',
      role: 'College Student',
      location: 'Chennai',
      text: 'I had a great experience at Elysian inspires counseling. I was looking for guidance on my future career aspects and it was provided to me in a very unique way. The facts about my skills helped me understand my strengths and weakness, which in return guided me/ helped me understand what next step to take for a better career. I loved how easy and motivation the counselling was. Every person looking for a path or guidance should visit them.',
      date: 'March 25, 2020',
      rating: 5,
    },
    {
      name: 'Vikram Reddy',
      role: 'Parent',
      location: 'Chennai',
      text: 'Went to Ms. Prabha\'s office very confused about my career and future plans, she guided me through everything very patiently. I am clear on what I should pursue now. 10/10 would recommend if you are seeking guidance.',
      rating: 5,
    },
    {
      name: 'Meera Nair',
      role: 'Marketing Manager',
      location: 'Chennai',
      text: 'I was stuck in a career plateau for 3 years. The career counselling sessions helped me identify skill gaps and create an action plan. Within 6 months, I got promoted. Thank you, Prabha mam!',
      rating: 5,
    },
    {
      name: 'Arjun Patel',
      role: '10th Grade Student',
      location: 'Chengalpattu',
      text: 'Choosing between science and commerce seemed impossible. The Multiple Intelligence Analysis showed my business and creative strengths. I chose commerce with full confidence and my parents were convinced by the scientific report.',
      rating: 5,
    },
  ];

  // Custom hook for counter animation
  const useCounter = (end, duration = 2000) => {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const counterRef = useRef(null);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        },
        { threshold: 0.5 }
      );

      if (counterRef.current) {
        observer.observe(counterRef.current);
      }

      return () => {
        if (counterRef.current) {
          observer.unobserve(counterRef.current);
        }
      };
    }, [isVisible]);

    useEffect(() => {
      if (isVisible) {
        let start = 0;
        const increment = end / (duration / 16);
        
        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.ceil(start));
          }
        }, 16);

        return () => clearInterval(timer);
      }
    }, [isVisible, end, duration]);

    return { count, ref: counterRef };
  };

  // Counter components
  const StudentsCounter = () => {
    const { count, ref } = useCounter(500);
    return (
      <div ref={ref}>
        <div className="text-5xl font-display font-bold text-primary mb-2">{count}+</div>
      </div>
    );
  };

  const SatisfactionCounter = () => {
    const { count, ref } = useCounter(95);
    return (
      <div ref={ref}>
        <div className="text-5xl font-display font-bold text-primary mb-2">{count}%</div>
      </div>
    );
  };

  const YearsCounter = () => {
    const { count, ref } = useCounter(20);
    return (
      <div ref={ref}>
        <div className="text-5xl font-display font-bold text-primary mb-2">{count}+</div>
      </div>
    );
  };

  return (
    <>
      <Hero
        variant="page"
        title="Career Counseling Reviews"
        subtitle="Client testimonials and success stories from our guidance services"
      />

      <section className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card relative p-5">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-primary/20" />
              
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-lg mb-4 leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex-shrink-0" />
                <div>
                  <p className="font-normal text-lg">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-container bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <StudentsCounter />
            <p className="text-lg text-muted-foreground">Students Guided Through Career Counseling</p>
          </div>
          <div>
            <SatisfactionCounter />
            <p className="text-lg text-muted-foreground">Satisfaction Rate in Client Testimonials</p>
          </div>
          <div>
            <YearsCounter />
            <p className="text-lg text-muted-foreground">Years of Career Counseling Experience</p>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="section-container bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-normal mb-6">Why Clients Trust Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-card p-4">
              <h3 className="font-display text-xl mb-2">Scientific Approach</h3>
              <p className="text-muted-foreground">
                All recommendations backed by validated psychometric assessments and Multiple Intelligence Analysis in our career counseling services
              </p>
            </div>
            <div className="glass-card p-4">
              <h3 className="font-display text-xl mb-2">Personalized Attention</h3>
              <p className="text-muted-foreground">
                Every client receives one-on-one sessions tailored to their unique situation through personalized guidance
              </p>
            </div>
            <div className="glass-card p-4">
              <h3 className="font-display text-xl mb-2">Proven Track Record</h3>
              <p className="text-muted-foreground">
                20+ years of experience with hundreds of successful career transformations through our guidance
              </p>
            </div>
            <div className="glass-card p-4">
              <h3 className="font-display text-xl mb-2">Ongoing Support</h3>
              <p className="text-muted-foreground">
                30-day follow-up included with every session to ensure your success
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;