import { Link } from 'react-router-dom';
import { Fingerprint, Brain, Users, Briefcase, GraduationCap, Heart, ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Hero from '@/components/Hero';

const Services = () => {
  const services = [
    {
      icon: Fingerprint,
      title: 'Multiple Intelligence Analysis',
      challenge: 'Unsure of innate strengths and natural talents',
      approach: 'Scientific fingerprint analysis revealing multiple intelligence types',
      benefit: 'Discover your genetic potential and ideal career pathways',
      audiences: ['Students (10th & 12th)', 'College Students', 'Parents'],
    },
    {
      icon: Brain,
      title: 'Aptitude Tests',
      challenge: 'Difficulty identifying interests, aptitudes, and personality traits',
      approach: 'Comprehensive standardized assessments and expert interpretation',
      benefit: 'Gain deep insights into your psychological profile and career fit',
      audiences: ['All age groups', 'Career changers', 'Students'],
    },
    {
      icon: GraduationCap,
      title: 'Career Counselling - Students (10th/12th)',
      challenge: 'Confusion about stream selection and future career options',
      approach: 'One-on-one sessions combining testing results with market insights for personalized guidance',
      benefit: 'Make informed decisions about academic streams and career goals',
      audiences: ['10th Grade Students', '12th Grade Students', 'Parents'],
    },
    {
      icon: BookOpen,
      title: 'Grades XI–XII (PCM, PCB, CS & Commerce)',
      challenge: 'Confusion about choosing the right career path, courses, and entrance exams after 12th',
      approach: 'Personalized one-on-one counselling sessions that combine psychometric assessments, aptitude insights, and expert market knowledge to create a clear step-by-step career roadmap.',
      benefit: 'Gain clarity on the right career direction, explore best-fit colleges and courses, and make confident, well-informed academic and career decisions.',
      audiences: ['10th Grade Students', '12th Grade Students', 'Parents'],
    },
    {
      icon: Users,
      title: 'Career Counselling - College Students',
      challenge: 'Uncertainty about major selection and career direction',
      approach: 'Personalized guidance on specializations, internships, and skill development',
      benefit: 'Align your education with career aspirations and market demand',
      audiences: ['Undergraduate Students', 'Postgraduate Students'],
    },
    {
      icon: Briefcase,
      title: 'Career Counselling - Professionals',
      challenge: 'Feeling stuck, unfulfilled, or considering a career transition',
      approach: 'Strategic assessment of skills, values, and growth opportunities',
      benefit: 'Navigate career pivots with confidence and create an action plan',
      audiences: ['Working Professionals', 'Mid-career Individuals', 'Entrepreneurs'],
    },
    {
      icon: Heart,
      title: 'Career Counselling - Seniors & Parents',
      challenge: 'Supporting loved ones through career decisions or personal transitions',
      approach: 'Consultations focused on guidance techniques and family dynamics',
      benefit: 'Empower yourself to support others with wisdom and empathy in their journey',
      audiences: ['Parents', 'Senior Citizens', 'Mentors'],
    },
  ];

  return (
    <>
      <Hero
        variant="page"
        title="Our Services"
        subtitle="Redefining career growth through insight, science, and self-discovery"
      />

      <section className="section-container pt-8 pb-12">
        <div className="space-y-12">
          {services.map((service, index) => (
            <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="glass-card p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display font-normal text-2xl mb-4">{service.title}</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-base mb-1 text-destructive">Challenge</h4>
                      <p className="text-muted-foreground">{service.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-base mb-1 text-primary">Our Approach</h4>
                      <p className="text-muted-foreground">{service.approach}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-base mb-1 text-accent">Benefit</h4>
                      <p className="text-muted-foreground">{service.benefit}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm font-semibold mb-2">Ideal For:</p>
                    <div className="flex flex-wrap gap-2">
                      {service.audiences.map((audience, i) => (
                        <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                          {audience}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                {index === 0 ? (
                  <img 
                    src="/Multiple-intelligence.jpg" 
                    alt="Multiple Intelligence Analysis" 
                    className="aspect-square rounded-2xl shadow-2xl object-cover w-full h-full"
                  />
                ) : index === 1 ? (
                  <img 
                    src="/Infographic-3.png" 
                    alt="Aptitude Tests" 
                    className="aspect-square rounded-2xl shadow-2xl object-cover w-full h-full"
                  />
                ) : index === 2 ? (
                  <img 
                    src="/cc.jpg" 
                    alt="Career Counselling - Students (10th/12th)" 
                    className="aspect-square rounded-2xl shadow-2xl object-cover w-full h-full"
                  />
                ) : index === 3 ? (
                  <img 
                    src="/wmremove-transformed (1).jpeg" 
                    alt="Grades XI–XII (PCM, PCB, CS & Commerce)" 
                    className="aspect-square rounded-2xl shadow-2xl object-cover w-full h-full"
                  />
                ) : index === 4 ? (
                  <img 
                    src="/cc-4.jpg" 
                    alt="Career Counselling - College Students" 
                    className="aspect-square rounded-2xl shadow-2xl object-cover w-full h-full"
                  />
                ) : index === 5 ? (
                  <img 
                    src="/cc-5.jpg" 
                    alt="Career Counselling - Professionals" 
                    className="aspect-square rounded-2xl shadow-2xl object-cover w-full h-full"
                  />
                ) : index === 6 ? (
                  <img 
                    src="/cc-6.jpg" 
                    alt="Career Counselling - Seniors & Parents" 
                    className="aspect-square rounded-2xl shadow-2xl object-cover w-full h-full"
                  />
                ) : (
                  <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl shadow-2xl" />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Online Sessions Info */}
      <section className="section-container bg-secondary/30 pt-8 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-normal mb-4">Flexible Online Sessions</h2>
          <p className="text-lg text-muted-foreground mb-6">
            All our services are available through secure online consultations, making it convenient for clients 
            across Chennai and beyond to access expert career guidance from the comfort of home.
          </p>
          <div className="glass-card p-6 inline-block">
            <p className="text-base mb-1">
              <span className="font-display font-normal">Session Duration:</span> 60-90 minutes
            </p>
            <p className="text-base mb-1">
              <span className="font-display font-normal">Follow-up Support:</span> Included for 30 days
            </p>
            <p className="text-base">
              <span className="font-display font-normal">Reports Delivered:</span> Comprehensive written analysis
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-container bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 pt-8 pb-12">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display font-normal mb-4">Ready to Redefine your Success?</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Book a personalized consultation and start your journey toward career clarity today.
          </p>
          <Link to="/contact">
            <Button className="btn-cinematic">
              Schedule Consultation
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default Services;
