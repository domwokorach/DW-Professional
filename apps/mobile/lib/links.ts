import { Linking } from 'react-native';

const ALLOWED_PROTOCOLS = /^(https?|mailto|tel):/i;

/** Opens a URL in the system browser / mail / phone app. Only web, mail and phone links are opened, and failures are swallowed so a bad link never crashes a screen. */
export function openUrl(url: string) {
  if (!ALLOWED_PROTOCOLS.test(url.trim())) return;
  Linking.openURL(url.trim()).catch(() => undefined);
}
