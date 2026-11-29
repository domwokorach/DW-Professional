import AccordionGallery from './AccordionGallery';
import AchievementsVideo from './AchievementsVideo';
import { reveal } from '@/components/animations/Reveal';

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section achievements-section" aria-labelledby="achievements-heading">
      <AchievementsVideo />
      <div className="section-tag achievements-tag" {...reveal({ order: 0 })}><span>07</span><span>ACHIEVEMENTS</span></div>
      <div className="section-heading"><h2 id="achievements-heading" {...reveal({ order: 1 })}>Proud <em>moments.</em></h2></div>
      <AccordionGallery />
    </section>
  );
}
