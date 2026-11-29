import EngineeringCards from './EngineeringCards';
import { reveal } from '@/components/animations/Reveal';

export default function EngineeringSection({ origin = '' }: { origin?: string }) {
  return (
    <section id="engineering" className="section engineering-section" aria-labelledby="engineering-heading">
      <div className="section-tag" {...reveal({ order: 0 })}><span>10</span><i />ENGINEERING</div>
      <div className="section-heading">
        <h2 id="engineering-heading" {...reveal({ order: 1 })}>Built. Tested. <em>Delivered.</em></h2>
        <p {...reveal({ order: 2 })}>Engineering beyond the interface. Automated quality assurance, maintainable architecture and reliable delivery workflows.</p>
      </div>
      <EngineeringCards origin={origin} />
    </section>
  );
}
