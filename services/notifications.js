import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Controls how a notification is displayed while the app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Asks for notification permission once. Only asking if we don't already have it.
export async function configureNotifications() {
  const { status } = await Notifications.getPermissionsAsync();
  let finalStatus = status;

  if (finalStatus !== 'granted') {
    const response = await Notifications.requestPermissionsAsync();
    finalStatus = response.status;
  }

  if (finalStatus !== 'granted') {
    return;
  }

  // Android requires a notification channel before one can be shown.
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
}

// Fires 5 seconds after a trip date is saved
export function scheduleTripReminder(dateLabel) {
  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Trip Scheduled',
      body: `Trip scheduled for ${dateLabel}`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      repeats: false,
    },
  });
}
