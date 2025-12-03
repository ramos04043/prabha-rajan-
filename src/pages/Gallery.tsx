import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Hero from '@/components/Hero';

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const galleryImages = [
    { title: 'Student Counselling Session', category: 'Coaching Sessions Photos', image: '/s-1.jpg' },
    { title: 'Professional Counselling', category: 'Coaching Sessions Photos', image: '/s-2.jpg' },
    { title: 'Career Guidance Session', category: 'Coaching Sessions Photos', image: '/s-3.jpg' },
    { title: 'Individual Career Coaching', category: 'Coaching Sessions Photos', image: '/s-4.jpg' },
    { title: 'Counselling Session', category: 'Coaching Sessions Photos', image: '/IMG-20251028-WA0003.jpg' },
    { title: 'MIT Analysis Workshop', category: 'Career Counseling Events', image: '/w-1.jpg' },
    { title: 'Career Fair Chennai 2024', category: 'Career Counseling Events', image: '/e-1.jpg' },
    { title: 'Group Workshop - Stream Selection', category: 'Career Counseling Events', image: '/w-2.jpg' },
    { title: 'Success Story Celebration', category: 'Career Counseling Events', image: '/e-2.jpg' },
    { title: 'Corporate Career Workshop', category: 'Career Counseling Events', image: '/w-3.jpg' },
    { title: 'Online Consultation Setup', category: 'Behind the Scenes', image: '/bs-1.jpg' },
    { title: 'Awards & Recognition', category: 'Achievements', image: '/aw-1.jpg' },
    { title: 'New Achievement', category: 'Achievements', image: '/aw-3.jpg' },
    { title: 'Client Appreciation Event', category: 'Career Counseling Events', image: '/e-3.jpg' },
    { title: 'Team Training Session', category: 'Behind the Scenes', image: '/bs-2.jpg' },
  ];

  const categories = ['All', 'Coaching Sessions Photos', 'Career Counseling Events', 'Behind the Scenes', 'Achievements'];

  // Filter images based on active category
  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeCategory);

  return (
    <>
      <Hero
        variant="page"
        title="Career Counseling Events Gallery"
        subtitle="Coaching sessions photos and moments of career transformation"
      />

      <section className="section-container">
        {/* Categories */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full border transition-all ${
                category === activeCategory
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border hover:border-primary hover:text-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300"
            >
              <img 
                src={image.image} 
                alt={image.title}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center flex-col gap-2 p-6 text-center">
                <h3 className="font-display text-xl">{image.title}</h3>
                <p className="text-sm text-primary">{image.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="section-container">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display font-normal mb-6">The Story Behind the Sessions</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Every photo represents a moment of transformation—a student discovering their passion, 
            a professional finding new direction, or a parent gaining confidence in supporting their child's dreams. 
            These coaching sessions photos capture milestones in real people's career journeys.
          </p>
          <p className="text-muted-foreground italic">
            "Witnessing someone's 'aha moment' never gets old. It's why I do this work." — Prabha R
          </p>
        </div>
      </section>
    </>
  );
};

export default Gallery;