import { Link } from 'react-router-dom';
import { Award, GraduationCap, Heart, ArrowRight, Lightbulb, Target, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Hero from '@/components/Hero';

const About = () => {
  const credentials = [
    { icon: GraduationCap, text: 'M.Com. - Master of Commerce' },
    { icon: GraduationCap, text: 'M.B.A. - Master of Business Administration' },
    { icon: GraduationCap, text: 'M.Sc. in Counselling Psychology' },
    { icon: Award, text: 'Certified Multiple Intelligence Analysis Analyst' },
  ];

  const services = [
    {
      title: 'Academic Counselling (for Students 8th-12th)',
      description: 'Guidance on choosing streams, study techniques, managing fear/anxiety, and ensuring holistic development.',
    },
    {
      title: 'Career Counselling (Graduates/Post-graduates/Job Seekers)',
      description: 'Helping you identify goals, discover your passion, decide on higher education or entrance exams, enhance skills.',
    },
    {
      title: 'Career Development (Working Professionals)',
      description: 'Explore new ideas, identify passive income opportunities, upskill, build strong profiles/curriculum vitae, enhance networking.',
    },
  ];

  const reasons = [
    {
      title: 'Unique Individuality',
      description: 'We recognise that your journey is yours alone. No two fingerprints are identical just like no two individuals have the exact same combination of traits, interests and potential.',
    },
    {
      title: 'Personal Touch',
      description: 'With years of counselling experience, we bring a personal touch: we understand the anxieties of parents, the questions of students, the drive of professionals and the hopes of individuals seeking change.',
    },
    {
      title: 'Proven Results',
      description: 'Our clients consistently share that our sessions helped them see clearly, target effectively, and feel empowered to act. (Testimonials available on our site.)',
    },
  ];

  return (
    <>
      <Hero variant="page" title="About Us" subtitle="Discover Your Unique Path with Prabha" />

      {/* Introduction */}
      <section className="section-container pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="font-display font-normal mb-6">We believe success isn’t one size fits all it’s about discovering what truly fits you.</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              From childhood through adulthood, many of us make choices that don't align with our true selves. That misalignment can lead to confusion, frustration, or feeling stuck.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              That's why we've built a guidance centre in Chennai dedicated to helping you discover and embrace your uniqueness, and chart a career and life path that's authentic, fulfilling, and right for you through expert career mentorship.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              src="/IMG-20251028-WA0003.jpg" 
              alt="Counselling Session at Elysian Inspires"
              className="aspect-[4/4] rounded-2xl shadow-2xl object-cover w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-container bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="font-display font-normal mb-6">Our Mission</h2>
          <div className="text-left space-y-6">
            <div className="flex items-start">
              <div className="bg-primary w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 mr-4">
                <span className="text-background text-sm">1</span>
              </div>
              <p className="text-lg text-muted-foreground">
                To uncover your innate abilities, personality traits and talents by using scientifically-backed tools and assessments.
              </p>
            </div>
            <div className="flex items-start">
              <div className="bg-primary w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 mr-4">
                <span className="text-background text-sm">2</span>
              </div>
              <p className="text-lg text-muted-foreground">
                To guide you whether you're still in school deciding your stream, a college student choosing your next step, a working professional seeking advancement, or a senior citizen thinking of reinventing yourself.
              </p>
            </div>
            <div className="flex items-start">
              <div className="bg-primary w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 mr-4">
                <span className="text-background text-sm">3</span>
              </div>
              <p className="text-lg text-muted-foreground">
                To deliver customized solutions, not templated ones: we don't believe in "one approach fits all".
              </p>
            </div>
            <div className="flex items-start">
              <div className="bg-primary w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1 mr-4">
                <span className="text-background text-sm">4</span>
              </div>
              <p className="text-lg text-muted-foreground">
                To empower you to make confident choices, align with your passions and strengths, and move forward with clarity and purpose through personalized mentorship from our experienced career coach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section-container">
        <h2 className="font-display font-normal text-center mb-12">What We Offer</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="glass-card p-8">
              <h3 className="font-display font-normal text-xl mb-4">{service.title}</h3>
              <p className="text-muted-foreground">{service.description} Our career coach provides expert mentorship tailored to your unique needs.</p>
            </div>
          ))}
        </div>
        <div className="max-w-4xl mx-auto mt-12 text-center">
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-container bg-secondary/30">
        <h2 className="font-display font-normal text-center mb-12">Why Choose Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <div key={index} className="glass-card p-8">
              <h3 className="font-display text-xl mb-4">{reason.title}</h3>
              <p className="text-muted-foreground">{reason.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Founder Profile */}
      <section className="section-container">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display font-normal text-center mb-12">Our Founder</h2>
          
          {/* Founder Introduction */}
          <div className="glass-card p-8 mb-12">
            <h3 className="font-display font-normal mb-6">Founder and Certified Consultant</h3>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span>M.Com.</span>
              </div>
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span>M.B.A.</span>
              </div>
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
                <GraduationCap className="h-5 w-5 text-primary" />
                <span>M.Sc. in Counselling Psychology</span>
              </div>
              <div className="flex items-center gap-2 bg-secondary px-4 py-2 rounded-full">
                <Award className="h-5 w-5 text-primary" />
                <span className="font-normal">Certified Multiple Intelligence Analysis Analyst</span>
              </div>
            </div>

            <blockquote className="border-l-4 border-primary pl-6 italic text-xl text-foreground my-8 font-display">
              "In life, we spend our childhood pursuing academic excellence, and then eventually step into the professional domain with the dream of making it big. We are aware that the ideal situation would be to follow our passion, but often we are unable to identify our passion and use that as a foundation for further studies or a career choice. We invite you to a session with us to discover your true passion and hidden talents. This will help you make the right choices and achieve success in your academic, personal, and professional fields."
            </blockquote>
          </div>

          {/* Timeline Visualization */}
          <div className="mb-16">
            <h3 className="font-display font-normal text-center mb-12">Her Journey</h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/20"></div>
              
              {/* Timeline items */}
              <div className="space-y-12">
                {/* Item 1 */}
                <div className="relative flex flex-col md:flex-row items-center">
                  <div className="hidden md:block md:w-1/2 pr-8 text-right">
                    <div className="glass-card p-6 inline-block">
                      <h4 className="font-display font-normal text-xl mb-2">Early Teaching & Counselling</h4>
                      <p className="text-muted-foreground">Started teaching and counselling early in life, taking tuition while in school and helping classmates with self-development and life skills.</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary border-4 border-background shadow-lg flex items-center justify-center z-10 md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                    <span className="text-background font-bold text-sm">1</span>
                  </div>
                  <div className="md:hidden mt-4 w-full">
                    <div className="glass-card p-6">
                      <h4 className="font-display font-normal text-xl mb-2">Early Teaching & Counselling</h4>
                      <p className="text-muted-foreground">Started teaching and counselling early in life, taking tuition while in school and helping classmates with self-development and life skills.</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2 pl-8">
                  </div>
                </div>
                
                {/* Item 2 */}
                <div className="relative flex flex-col md:flex-row items-center">
                  <div className="hidden md:block md:w-1/2 pr-8 text-right">
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary border-4 border-background shadow-lg flex items-center justify-center z-10 md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                    <span className="text-background font-bold text-sm">2</span>
                  </div>
                  <div className="md:hidden mt-4 w-full">
                    <div className="glass-card p-6">
                      <h4 className="font-display font-normal text-xl mb-2">Corporate Experience Abroad</h4>
                      <p className="text-muted-foreground">Worked with various multinational organizations in senior positions, gaining tremendous exposure to corporate culture.</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2 pl-8">
                    <div className="glass-card p-6 inline-block">
                      <h4 className="font-display font-normal text-xl mb-2">Corporate Experience Abroad</h4>
                      <p className="text-muted-foreground">Worked with various multinational organizations in senior positions, gaining tremendous exposure to corporate culture.</p>
                    </div>
                  </div>
                </div>
                
                {/* Item 3 */}
                <div className="relative flex flex-col md:flex-row items-center">
                  <div className="hidden md:block md:w-1/2 pr-8 text-right">
                    <div className="glass-card p-6 inline-block">
                      <h4 className="font-display font-normal text-xl mb-2">Founded HR Inc</h4>
                      <p className="text-muted-foreground">Returned to India in 2007 and founded HR Inc, a manpower recruitment company, realizing challenges in matching candidates with jobs.</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary border-4 border-background shadow-lg flex items-center justify-center z-10 md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                    <span className="text-background font-bold text-sm">3</span>
                  </div>
                  <div className="md:hidden mt-4 w-full">
                    <div className="glass-card p-6">
                      <h4 className="font-display font-normal text-xl mb-2">Founded HR Inc</h4>
                      <p className="text-muted-foreground">Returned to India in 2007 and founded HR Inc, a manpower recruitment company, realizing challenges in matching candidates with jobs.</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2 pl-8">
                  </div>
                </div>
                
                {/* Item 4 */}
                <div className="relative flex flex-col md:flex-row items-center">
                  <div className="hidden md:block md:w-1/2 pr-8 text-right">
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary border-4 border-background shadow-lg flex items-center justify-center z-10 md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                    <span className="text-background font-bold text-sm">4</span>
                  </div>
                  <div className="md:hidden mt-4 w-full">
                    <div className="glass-card p-6">
                      <h4 className="font-display font-normal text-xl mb-2">Established Elysian</h4>
                      <p className="text-muted-foreground">Founded Elysian in 2012 with the vision of "Inspiring Intelligence" to help individuals identify their true passion and career path.</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2 pl-8">
                    <div className="glass-card p-6 inline-block">
                      <h4 className="font-display font-normal text-xl mb-2">Established Elysian</h4>
                      <p className="text-muted-foreground">Founded Elysian in 2012 with the vision of "Inspiring Intelligence" to help individuals identify their true passion and career path.</p>
                    </div>
                  </div>
                </div>
                
                {/* Item 5 */}
                <div className="relative flex flex-col md:flex-row items-center">
                  <div className="hidden md:block md:w-1/2 pr-8 text-right">
                    <div className="glass-card p-6 inline-block">
                      <h4 className="font-display font-normal text-xl mb-2">Certified Expertise</h4>
                      <p className="text-muted-foreground">Became a certified Multiple Intelligence Test Consultant and Trainer, specializing in career counselling and motivating young minds.</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary border-4 border-background shadow-lg flex items-center justify-center z-10 md:absolute md:left-1/2 md:transform md:-translate-x-1/2">
                    <span className="text-background font-bold text-sm">5</span>
                  </div>
                  <div className="md:hidden mt-4 w-full">
                    <div className="glass-card p-6">
                      <h4 className="font-display font-normal text-xl mb-2">Certified Expertise</h4>
                      <p className="text-muted-foreground">Became a certified Multiple Intelligence Test Consultant and Trainer, specializing in career counselling and motivating young minds.</p>
                    </div>
                  </div>
                  <div className="hidden md:block md:w-1/2 pl-8">
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Philosophy & Approach */}
          <div className="mb-12">
            <h3 className="font-display font-normal text-center mb-12">Philosophy & Approach</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass-card p-8 text-center">
                <Lightbulb className="h-12 w-12 text-primary mx-auto mb-6" />
                <h4 className="font-display font-normal text-xl mb-4">Discovery</h4>
                <p className="text-muted-foreground">
                  Helping you uncover your innate abilities, personality traits and talents through scientifically-backed tools and assessments.
                </p>
              </div>
              <div className="glass-card p-8 text-center">
                <Target className="h-12 w-12 text-primary mx-auto mb-6" />
                <h4 className="font-display font-normal text-xl mb-4">Direction</h4>
                <p className="text-muted-foreground">
                  Guiding you to make confident choices that align with your passions and strengths for a fulfilling career path.
                </p>
              </div>
              <div className="glass-card p-8 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-6" />
                <h4 className="font-display font-normal text-xl mb-4">Development</h4>
                <p className="text-muted-foreground">
                  Empowering you with customized solutions to build strong profiles and enhance your networking capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Motto */}
      <section className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <Heart className="h-16 w-16 text-primary mx-auto mb-6" />
          <blockquote className="border-l-0 border-t-2 border-b-2 border-primary py-6 italic text-2xl text-foreground mb-8">
            "Believe in yourself, never give up, and achieve your dreams"
          </blockquote>
        </div>
      </section>

      {/* Credentials */}
      <section className="section-container">
        <h2 className="font-display font-normal text-center mb-12">Qualifications & Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {credentials.map((credential, index) => (
            <div key={index} className="glass-card p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <credential.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="text-lg pt-2">{credential.text}</p>
            </div>
          ))}
        </div>
      </section>



      {/* CTA */}
      <section className="section-container bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-normal mb-6">Ready to Redefine your Success?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Book a personalized consultation and start your journey toward career clarity today.
          </p>
          <Link to="/contact">
            <Button className="btn-cinematic text-lg">
              Schedule Your Session
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
};

export default About;