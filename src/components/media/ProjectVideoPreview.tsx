import { useId } from 'react';
import { cloudinaryVideoSources } from '@/lib/cloudinary';
import type { ProjectVideo } from '@/data/project-videos';
import MediaPlayer from './MediaPlayer';

/** Frame for a project's video: title, the text description and the player (which carries its transcript and direct link). Reused by any role with a video. */
export default function ProjectVideoPreview({ video }: { video: ProjectVideo }) {
  const id = useId();
  const sources = cloudinaryVideoSources(video.cloudinary);
  return (
    <div className="vp" role="group" aria-labelledby={`${id}-t`}>
      {video.heading ? <h5 className="vp-heading" id={`${id}-t`}>{video.heading}</h5> : null}
      {video.intro ? <p className="vp-intro">{video.intro}</p> : null}
      <p className="vp-title"{...(video.heading ? {} : { id: `${id}-t` })}>Video: {video.title}</p>
      <p className="vp-summary" id={`${id}-d`}>{video.summary}</p>
      <MediaPlayer
        title={video.title}
        sources={sources}
        poster={video.poster.src}
        width={video.width}
        height={video.height}
        durationSeconds={video.durationSeconds}
        describedBy={`${id}-d`}
        audible={video.audible}
        captions={video.captions}
        transcript={video.transcript}
      />
    </div>
  );
}
