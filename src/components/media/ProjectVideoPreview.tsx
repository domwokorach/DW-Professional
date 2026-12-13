import { useId } from 'react';
import { cloudinaryVideoSources } from '@/lib/cloudinary';
import type { ProjectVideo } from '@/data/project-videos';
import AccessibleVideoPlayer from './AccessibleVideoPlayer';
import VideoTranscript from './VideoTranscript';

/** Frame for a project's video: title, the text description, the player and the transcript. Reused by any role with a video. */
export default function ProjectVideoPreview({ video }: { video: ProjectVideo }) {
  const id = useId();
  return (
    <div className="vp" role="group" aria-labelledby={`${id}-t`}>
      <p className="vp-title" id={`${id}-t`}>Video: {video.title}</p>
      <p className="vp-summary" id={`${id}-d`}>{video.summary}</p>
      <AccessibleVideoPlayer
        title={video.title}
        sources={cloudinaryVideoSources(video.cloudinary)}
        poster={video.poster.src}
        width={video.width}
        height={video.height}
        durationSeconds={video.durationSeconds}
        describedBy={`${id}-d`}
        audible={video.audible}
        captions={video.captions}
      />
      <VideoTranscript entries={video.transcript} silent={!video.audible && video.captions.length === 0} />
    </div>
  );
}
