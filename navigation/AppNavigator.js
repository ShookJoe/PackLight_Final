import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Colors } from '../constants/colors';
import Dashboard from '../screens/Dashboard';
import ManageItem from '../screens/ManageItem';
import PackSummary from '../screens/PackSummary';
import TrailheadMap from '../screens/TrailheadMap';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

// Bottom tabs for the 3 main screens, ManageItem is a modal not a 4th tab
function PackTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: Colors.white,
        tabBarActiveTintColor: Colors.primary500,
      }}
    >
      <Tabs.Screen
        name="Dashboard"
        component={Dashboard}
        options={{
          title: 'Pack Dashboard',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="TrailheadMap"
        component={TrailheadMap}
        options={{
          title: 'Trailhead Map',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="map" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="PackSummary"
        component={PackSummary}
        options={{
          title: 'Pack Summary',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="pie-chart" size={size} color={color} />
          ),
        }}
      />
    </Tabs.Navigator>
  );
}

// Root stack: PackTabs is the app, ManageItem is the Add/Edit modal
export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: Colors.white,
      }}
    >
      <Stack.Screen
        name="PackTabs"
        component={PackTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ManageItem"
        component={ManageItem}
        options={{ presentation: 'modal', title: 'Gear Item' }}
      />
    </Stack.Navigator>
  );
}
