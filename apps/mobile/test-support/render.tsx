import { render } from '@testing-library/react-native';
import type { ReactElement } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// iPhone-like metrics (notch + home indicator) so safe-area-dependent layout renders as on a device.
const initialMetrics = { frame: { x: 0, y: 0, width: 390, height: 844 }, insets: { top: 47, left: 0, right: 0, bottom: 34 } };

export const renderApp = (ui: ReactElement) => render(<SafeAreaProvider initialMetrics={initialMetrics}>{ui}</SafeAreaProvider>);
