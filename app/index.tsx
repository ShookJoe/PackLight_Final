import { useEffect } from 'react';

import AppNavigator from '../navigation/AppNavigator';
import { configureNotifications } from '../services/notifications';
import PackContextProvider from '../store/packContext';

export default function App() {
  // Ask for notification permission once when the app first loads.
  useEffect(() => {
    configureNotifications();
  }, []);

  return (
    <PackContextProvider>
      <AppNavigator />
    </PackContextProvider>
  );
}
