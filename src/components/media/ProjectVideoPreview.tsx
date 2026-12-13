import { useId } from 'react';
import { cloudinaryVideoSources } from '@/lib/cloudinary';
import type { ProjectVideo } from '@/data/project-videos';
import AccessibleVideoPlayer from './AccessibleVideoPlayer';
import VideoTranscript from './VideoTranscript';

/** Frame for a project's video: title, the text description, the player and the transcript. Reused by any role with a video. */
export default function ProjectVideoPreview({ video }: { video: ProjectVideo }) {
  const id = useId();
  const sources = cloudinaryVideoSources(video.cloudinary);
  return (
    <div className="vp" role="group" aria-labelledby={`${id}-t`}>
      {video.heading ? <h5 className="vp-heading" id={`${id}-t`}>{video.heading}</h5> : null}
      {video.intro ? <p className="vp-intro">{video.intro}</p> : null}
      <p className="vp-title"{...(video.heading ? {} : { id: `${id}-t` })}>Video: {video.title}</p>
      <p className="vp-summary" id={`${id}-d`}>{video.summary}</p>
      <AccessibleVideoPlayer
        title={video.title}
        sources={sources}
        poster={video.poster.src}
        width={video.width}
        height={video.height}
        durationSeconds={video.durationSeconds}
        describedBy={`${id}-d`}
        audible={video.audible}
        captions={video.captions}
      />
      <p className="vp-direct"><a href={sources[sources.length - 1].src} target="_blank" rel="noopener noreferrer">Open the video directly<span className="sr-only"> (MP4 file, opens in a new tab)</span></a> if the player does not work for you.</p>
      <VideoTranscript entries={video.transcript} silent={!video.audible && video.captions.length === 0} />
    </div>
  );
}
