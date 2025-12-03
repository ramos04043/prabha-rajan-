import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Hero from '@/components/Hero';
import { useState } from 'react';

const Journal = () => {
  const posts = [
    {
      slug: 'feeling-stuck-in-your-job',
      title: 'Feeling Stuck In Your Job? — 7 Career Advice Strategies to Take Today',
      excerpt: 'Career stagnation is more common than you think. Discover practical career planning tips to reignite your professional journey and find fulfillment again.',
      date: 'August 4, 2025',
      readTime: '8 min read',
      category: 'Career Development',
    },
    {
      slug: 'choosing-right-stream-10th',
      title: 'How to Choose the Right Stream After 10th Grade: Essential Career Planning Tips',
      excerpt: 'A comprehensive guide with expert career advice for students and parents navigating one of the most important educational decisions.',
      date: 'July 28, 2025',
      readTime: '6 min read',
      category: 'Student Guidance',
    },
    {
      slug: 'multiple-intelligence-analysis-career-counselling',
      title: 'Understanding Multiple Intelligence Analysis: Science Behind Career Clarity and Advice',
      excerpt: 'Explore how Dermatoglyphics Multiple Intelligence Test can reveal your innate strengths and guide your career path with our expert career planning tips.',
      date: 'July 15, 2025',
      readTime: '10 min read',
      category: 'Career Testing',
    },
    {
      slug: 'mid-career-transition-guide',
      title: 'The Complete Guide to Mid-Career Transitions: Career Advice for Your Next Chapter',
      excerpt: 'Thinking of changing careers? Learn how to navigate this challenging but rewarding journey with confidence using our proven career planning tips.',
      date: 'July 2, 2025',
      readTime: '12 min read',
      category: 'Career Change',
    },
    {
      slug: 'parenting-career-support',
      title: 'How Parents Can Support Children\'s Career Decisions: Essential Career Advice',
      excerpt: 'Practical career planning tips for parents on balancing guidance with freedom in their children\'s career exploration.',
      date: 'June 20, 2025',
      readTime: '7 min read',
      category: 'Parenting',
    },
  ];

  const categories = ['All', 'Career Development', 'Student Guidance', 'Career Testing', 'Career Change', 'Parenting'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <>
      <Hero
        variant="page"
        title="The Journal"
        subtitle="Expert career advice and guidance for your professional journey"
      />

      <section className="section-container pt-4 pb-6">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 rounded-full border transition-all text-sm ${
                category === selectedCategory
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border hover:border-primary hover:text-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <div className="glass-card overflow-hidden mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {filteredPosts[0].slug === 'feeling-stuck-in-your-job' ? (
                <div className="square-image-container">
                  <img 
                    src="/blog 1.jpg" 
                    alt="Feeling Stuck In Your Job" 
                    className="square-image"
                  />
                </div>
              ) : filteredPosts[0].slug === 'choosing-right-stream-10th' ? (
                <div className="square-image-container">
                  <img 
                    src="/how-to-choose-the-right-stream-after-10th-grade-610x610-1.jpg" 
                    alt="How to Choose the Right Stream After 10th Grade" 
                    className="square-image"
                  />
                </div>
              ) : filteredPosts[0].slug === 'multiple-intelligence-analysis-career-counselling' ? (
                <div className="square-image-container">
                  <img 
                    src="/Multiple-intelligence.jpg" 
                    alt="Understanding Multiple Intelligence Analysis" 
                    className="square-image"
                  />
                </div>
              ) : filteredPosts[0].slug === 'mid-career-transition-guide' ? (
                <div className="square-image-container">
                  <img 
                    src="/premium_photo-1687531328338-1ed679e96505.jpeg" 
                    alt="The Complete Guide to Mid-Career Transitions" 
                    className="square-image"
                  />
                </div>
              ) : filteredPosts[0].slug === 'parenting-career-support' ? (
                <div className="square-image-container">
                  <img 
                    src="/ggg.jpg" 
                    alt="How Parents Can Support Children's Career Decisions" 
                    className="square-image"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-accent/20" />
              )}
              <div className="p-4 lg:p-6 flex flex-col justify-center">
                <span className="text-primary font-semibold text-xs mb-1">{filteredPosts[0].category}</span>
                <h2 className="font-display text-2xl mb-2">
                  <Link to={`/journal/${filteredPosts[0].slug}`} className="link-underline">
                    {filteredPosts[0].title}
                  </Link>
                </h2>
                <p className="text-muted-foreground mb-3 text-sm leading-relaxed">{filteredPosts[0].excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {filteredPosts[0].date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {filteredPosts[0].readTime}
                  </div>
                </div>
                <Link to={`/journal/${filteredPosts[0].slug}`}>
                  <Button variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-sm py-1.5 px-3">
                    Read Article
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredPosts.slice(filteredPosts.length > 0 && selectedCategory === 'All' ? 1 : 0).map((post) => (
            <div key={post.slug} className="glass-card overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
              {post.slug === 'feeling-stuck-in-your-job' ? (
                <div className="square-image-container">
                  <img 
                    src="/blog 1.jpg" 
                    alt="Feeling Stuck In Your Job" 
                    className="square-image"
                  />
                </div>
              ) : post.slug === 'choosing-right-stream-10th' ? (
                <div className="square-image-container">
                  <img 
                    src="/how-to-choose-the-right-stream-after-10th-grade-610x610-1.jpg" 
                    alt="How to Choose the Right Stream After 10th Grade" 
                    className="square-image"
                  />
                </div>
              ) : post.slug === 'multiple-intelligence-analysis-career-counselling' ? (
                <div className="square-image-container">
                  <img 
                    src="/Multiple-intelligence.jpg" 
                    alt="Understanding Multiple Intelligence Analysis" 
                    className="square-image"
                  />
                </div>
              ) : post.slug === 'mid-career-transition-guide' ? (
                <div className="square-image-container">
                  <img 
                    src="/premium_photo-1687531328338-1ed679e96505.jpeg" 
                    alt="The Complete Guide to Mid-Career Transitions" 
                    className="square-image"
                  />
                </div>
              ) : post.slug === 'parenting-career-support' ? (
                <div className="square-image-container">
                  <img 
                    src="/ggg.jpg" 
                    alt="How Parents Can Support Children's Career Decisions" 
                    className="square-image"
                  />
                </div>
              ) : (
                <div className="aspect-[16/9] bg-gradient-to-br from-primary/20 to-accent/20" />
              )}
              <div className="p-4">
                <span className="text-primary font-semibold text-xs">{post.category}</span>
                <h3 className="font-display text-xl mt-1.5 mb-1.5">
                  <Link to={`/journal/${post.slug}`} className="link-underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-muted-foreground mb-2 text-sm leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </div>
                </div>
                <Link
                  to={`/journal/${post.slug}`}
                  className="inline-flex items-center text-primary font-medium hover:gap-1 transition-all text-sm"
                >
                  Read More
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        {filteredPosts.length === 0 && (
          <div className="text-center py-6">
            <h3 className="font-display text-xl mb-2">No posts found</h3>
            <p className="text-muted-foreground text-sm">There are no articles in this category yet. Check back later!</p>
          </div>
        )}
      </section>

      {/* Newsletter Section */}
      <section className="section-container bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 py-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display mb-2">Stay Inspired</h2>
          <p className="text-base text-muted-foreground mb-4">
            Subscribe to receive expert career advice and exclusive insights delivered to your inbox.
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="your.email@example.com"
              className="bg-background text-sm h-9"
            />
            <Button className="btn-cinematic whitespace-nowrap text-sm px-4 py-2">Subscribe</Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Journal;