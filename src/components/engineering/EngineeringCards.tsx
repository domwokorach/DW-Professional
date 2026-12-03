import { ExternalLink } from 'lucide-react';
import { pipelineTools, repoUrl } from '@/data/engineering';
import { reveal } from '@/components/animations/Reveal';
import { REPO_URL } from '@/lib/engineering/types';
import CoverageSummary from './CoverageSummary';

export default function EngineeringCards() {
  return (
    <>
      <div className="eng-cicd-table-wrap" {...reveal({ order: 3 })}>
        <table className="eng-cicd-table">
          <caption>GitHub Actions and Jenkins testing tools</caption>
          <thead>
            <tr>
              <th scope="col">Testing tool</th>
              <th scope="col">Purpose</th>
              <th scope="col">Reporting source</th>
            </tr>
          </thead>
          <tbody>
            {pipelineTools.map((item) => (
              <tr key={item.tool}>
                <th scope="row">{item.tool}</th>
                <td>{item.purpose}</td>
                <td>{item.reportingSource}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CoverageSummary />
      <div className="eng-cicd-links" {...reveal({ order: 4 })}>
        <a className="eng-link" href={`${REPO_URL}/actions`} target="_blank" rel="noopener noreferrer">
          GitHub Actions<ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a className="eng-link" href={repoUrl({ path: 'Jenkinsfile', kind: 'blob' })} target="_blank" rel="noopener noreferrer">
          Jenkins pipeline<ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </>
  );
}
