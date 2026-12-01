import { Linking } from 'react-native';
import { openUrl } from '~/lib/links';

describe('openUrl', () => {
  let open: jest.SpyInstance;
  beforeEach(() => { open = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined); open.mockClear(); });
  afterEach(() => jest.restoreAllMocks());

  it.each(['https://www.dominicwokorach.me', 'http://example.com/a?b=1', 'mailto:hello@example.com', 'tel:+441234567890'])('opens %s', (url) => {
    openUrl(url);
    expect(open).toHaveBeenCalledWith(url);
  });

  it.each(['javascript:alert(1)', 'data:text/html,<script>1</script>', 'file:///etc/passwd', 'intent://x#Intent;end', '', 'not a url'])('refuses %p', (url) => {
    openUrl(url);
    expect(open).not.toHaveBeenCalled();
  });

  it('never throws when the system cannot open the link', async () => {
    open.mockRejectedValue(new Error('No handler'));
    expect(() => openUrl('https://example.com')).not.toThrow();
    await Promise.resolve();
  });
});
