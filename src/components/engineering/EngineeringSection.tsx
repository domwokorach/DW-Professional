import { reveal } from '@/components/animations/Reveal';
import EngineeringCards from './EngineeringCards';

export default function EngineeringSection() {
  return (
    <section id="engineering" className="section engineering-section" aria-labelledby="engineering-heading">
      <div className="section-tag" {...reveal({ order: 0 })}><span>10</span><i />ENGINEERING</div>
      <div className="section-heading">
        <h2 id="engineering-heading" {...reveal({ order: 1 })}>GitHub Actions <em>Reporting</em></h2>
        <p {...reveal({ order: 2 })}>Live, commit-attributed test, code quality, security, accessibility, performance and deployment verification from the workflows that run on master.</p>
      </div>
      <EngineeringCards />
    </section>
  );
}
