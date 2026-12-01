import Image from 'next/image';
import { FEATURED_DESKTOP, FEATURED_MOBILE, hostOf, type FeaturedProject } from '@/data/featured-projects';

export type Device = 'desktop' | 'mobile';

/** A minimal browser (or phone) frame around a real screenshot; without one it says so rather than faking a page. */
export default function BrowserMockup({ project, device, priority = false }: { project: FeaturedProject; device: Device; priority?: boolean }) {
  const src = project.screenshots[device];
  const size = device === 'desktop' ? FEATURED_DESKTOP : FEATURED_MOBILE;
  return (
    <div className={`fp-browser fp-browser--${device}`}>
      <div className="fp-bar" aria-hidden="true">
        <span className="fp-dots"><i /><i /><i /></span>
        <span className="fp-url">{hostOf(project.url)}</span>
      </div>
      <div className="fp-shot" style={{ aspectRatio: `${size.width} / ${size.height}` }}>
        {src ? (
          <Image className="fp-img" src={src} alt={`${device === 'desktop' ? 'Desktop' : 'Mobile'} screenshot of ${project.title}`} width={size.width} height={size.height} sizes={device === 'desktop' ? '(max-width: 900px) 90vw, 560px' : '240px'} priority={priority} />
        ) : (
          <p className="fp-missing" role="img" aria-label={`${project.title} preview unavailable`}>Preview unavailable.<br /><span>Open the live project to view it.</span></p>
        )}
      </div>
    </div>
  );
}
