/** First focusable element on every page: jumps over the header to <main id="main-content"> (SC 2.4.1). */
export default function SkipToContent() {
  return (
    <a className="skip-link" href="#main-content">
      Skip to main content
    </a>
  );
}
