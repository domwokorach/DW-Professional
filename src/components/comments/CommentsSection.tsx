import { TextType } from '@/components/animations';
import { testimonials } from '@/data/testimonials';
import { avatarsEnabled } from '@/lib/avatar-store.server';
import CommentsBoard from './CommentsBoard';
import TestimonialsMarquee from './TestimonialsMarquee';
import { reveal } from '@/components/animations/Reveal';

/** "What people are saying": an Add Comment form and the feed of approved comments (candidate side only). */
export default function CommentsSection() {
  return (
    <section id="comments" className="section comments-section" aria-labelledby="comments-heading">
      <div className="section-tag" {...reveal({ order: 0 })}><span>08</span><i/>TESTIMONIALS</div>
      <div className="section-heading">
        <TextType id="comments-heading" prefix="What people are" emphasis="saying." duration={0.9} />
        <p {...reveal({ order: 1 })}>Worked with me or seen my work? Leave a comment. New comments are reviewed before they appear here.</p>
      </div>
      <TestimonialsMarquee items={testimonials} />
      <CommentsBoard avatarsEnabled={avatarsEnabled()} />
    </section>
  );
}
