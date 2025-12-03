import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Hero from '@/components/Hero';

const Home = () => {
  const services = [
    {
      title: 'Discover Yourself',
      description:
        'Scientific tools and deep conversations that reveal who you truly are — your strengths, values, and potential.',
    },
    {
      title: 'Career Counselling',
      description:
        'Comprehensive career guidance that helps students, graduates, and professionals find clarity and confidence in their next step.',
    },
    {
      title: 'Design Your Roadmap',
      description:
        'Get a personalized action plan with the right courses, skills, and milestones to move towards your ideal career path.',
    },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: '12th Grade Student',
      text: 'Prabha ma’am helped me choose the perfect career path. I now feel confident and focused about my future!',
    },
    {
      name: 'Rajesh Kumar',
      role: 'IT Professional',
      text: 'The career counselling session was a game-changer. I finally discovered what truly motivates me at work.',
    },
  ];

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <Hero variant="home" title="" subtitle="">
        <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-4 pt-12 md:pt-20 pb-0 md:pb-8">
          {/* ====== Left Text Content ====== */}
          <div className="flex-1 text-center md:text-left mb-12 md:mb-0">
            <h1 className="font-display text-3xl md:text-5xl font-normal leading-tight text-foreground mb-6">
              Tired of feeling stuck{' '}
              <span className="text-primary">no matter how much advice you get?</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Stop overthinking every move. With the right guidance you’ll see exactly what fits you — your interests, values, and goals.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground font-medium mb-8">
              Simple insights. Clear direction. Real confidence.
            </p>

            {/* ✅ Checklist Section (Updated with gold primary color) */}
            <ul className="space-y-2 mb-6 text-left inline-block md:block">
              {[
                'Discover your unique strengths',
                'Match your interests with real career options',
                'Replace confusion with confidence',
                'Get a roadmap you can actually follow',
                'Start making progress toward your dream path',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-base text-foreground">
                  <span
                    className="text-[hsl(39,36%,58%)] text-lg mt-0.5"
                    role="img"
                    aria-label="checkmark"
                  >
                    ✅
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* ====== CTA Buttons ====== */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/contact">
                <Button className="btn-cinematic text-lg group w-full sm:w-auto">
                  Book Your Clarity Session
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  variant="outline"
                  className="text-lg border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto"
                >
                  Talk to Prabha R
                </Button>
              </Link>
            </div>
          </div>

          {/* ====== Right Image ====== */}
          <div className="flex-1 flex justify-center md:justify-end">
            <img
              src="/here.jpg"
              alt="Career Clarity Guidance"
              className="w-72 h-72 md:w-[420px] md:h-[420px] object-cover rounded-2xl shadow-xl border-2 border-primary/20"
            />
          </div>
        </div>
      </Hero>

      {/* ================= SERVICES SECTION ================= */}
      <section className="section-container bg-secondary/30 pt-0 mt-0 pb-8">
        <div className="flex flex-col gap-8 items-center">
          <div className="w-full">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-5xl font-normal mb-6 text-foreground leading-tight">
                Transform Your Life Decision
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>

              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mx-auto text-center">
                Personalized career guidance backed by science to help you redefine success on your own terms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-0">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="border-2 border-primary rounded-lg p-6 bg-card shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 mb-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-normal">
                    Step {index + 1}
                  </div>
                  <h3 className="font-display text-2xl font-normal mb-3 text-foreground leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link to="/services">
                <Button
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS SECTION ================= */}
      <section className="section-container -mt-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-normal mb-4 text-foreground leading-tight">
            Success Stories
          </h2>
          <p className="text-xl text-muted-foreground">
            Real people, real transformations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card p-6 border rounded-lg shadow-md bg-card"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="h-5 w-5 text-primary"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.176c.969 0 1.371 1.24.588 1.81l-3.383 2.46a1 1 0 00-.364 1.118l1.286 3.97c.3.921-.755 1.688-1.54 1.118l-3.383-2.46a1 1 0 00-1.176 0l-3.383 2.46c-.785.57-1.84-.197-1.54-1.118l1.286-3.97a1 1 0 00-.364-1.118L2.049 9.397c-.783-.57-.38-1.81.588-1.81h4.176a1 1 0 00.95-.69l1.286-3.97z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-normal text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-lg text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/testimonials">
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              Read More Stories
            </Button>
          </Link>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="section-container bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-5xl font-normal mb-6 text-foreground leading-tight">
            Ready to Redefine Your Success?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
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

export default Home;
