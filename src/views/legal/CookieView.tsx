import { CookiePreferences } from '@/components/privacy';
import { CONSENT_KEY } from '@/lib';
import { THEME_KEY } from '@/lib/theme';
import LegalPage from './LegalPage';

export default function CookieView() {
  return (
    <LegalPage eyebrow="Legal" title={<>Cookie <em>policy.</em></>}>
      <p>This site does not use analytics, advertising or tracking cookies or tools. It sets a small number of strictly necessary cookies, only when you use the feature that needs them.</p>

      <h2>Cookies this site sets</h2>
      <div className="legal-table" role="table" aria-label="Cookies">
        <div role="row" className="legal-table__head"><span role="columnheader">Name</span><span role="columnheader">Purpose</span><span role="columnheader">Kept until</span></div>
        <div role="row"><span role="cell"><code>resume_grant</code></span><span role="cell">Lets you download the résumé after you verify your email. Strictly necessary.</span><span role="cell">15 minutes after verification</span></div>
        <div role="row"><span role="cell"><code>pa_li_oauth</code>, <code>pa_li</code></span><span role="cell">Complete the optional LinkedIn sign-in and carry the details you approve into the form. Set only if you choose LinkedIn. Strictly necessary.</span><span role="cell"><code>pa_li_oauth</code>: 10 minutes. <code>pa_li</code>: 1 hour, or until you disconnect or submit the form</span></div>
        <div role="row"><span role="cell">Administrator session</span><span role="cell">Keeps the site owner signed in to the private administration area. Visitors never receive it.</span><span role="cell">8 hours, or 30 minutes of inactivity</span></div>
      </div>

      <h2>What is stored in your browser</h2>
      <p>Up to two items are saved in your browser&apos;s local storage. Neither is a cookie, and neither is sent to the server:</p>
      <div className="legal-table" role="table" aria-label="Stored items">
        <div role="row" className="legal-table__head"><span role="columnheader">Name</span><span role="columnheader">Purpose</span><span role="columnheader">Kept until</span></div>
        <div role="row"><span role="cell"><code>{CONSENT_KEY}</code></span><span role="cell">Remembers whether you chose “Accept all” or “Reject all”. Strictly necessary.</span><span role="cell">You change your choice or clear your browser data</span></div>
        <div role="row"><span role="cell"><code>{THEME_KEY}</code></span><span role="cell">Remembers whether you chose the light or dark theme. Only saved if you press the theme button; until then the site follows your device setting.</span><span role="cell">You change it or clear your browser data</span></div>
      </div>

      <h2>Optional cookies</h2>
      <p>If optional cookies (for example, analytics) are ever added, they will only run after you choose “Accept all”, and this page will list them. Choosing “Reject all” keeps them off.</p>

      <h2>Change your choice</h2>
      <p>You can change your decision at any time. This reopens the privacy pop-up.</p>
      <CookiePreferences />
    </LegalPage>
  );
}
