# PackLight

A React Native (Expo) app for hikers and backpackers to log gear, track pack
weight, and prep for a trip. Built for Mobile Devices Software Development final project.

Every extra pound matters on the trail. PackLight lets you log your gear,
mark what's packed versus worn, see a weight breakdown by category, find
nearby trailheads on a map, and set a reminder before you leave.

## Features

- Pack Dashboard - full gear list with photo thumbnails, weight, and category

- Add/Edit Item - camera capture, weight entry in g/kg/oz/lb, worn toggle

- Trailhead Map - live location, pans to search nearby trailheads, peaks,
  waterfalls, and caves via the Overpass API (OpenStreetMap)

- Pack Summary - total/pack/worn weight breakdown, per category bars,
  trip date reminder with a local push notification

- Firebase persistence - all gear and trip data synced to a Realtime
  Database, so it's there next time you open the app

## Tech stack

- Expo
- React Native
- React Navigation
- Context + useReducer for state
- Firebase Realtime Database via axios
- react-native-maps + expo-location for the map
- expo-notifications for the local push reminder
- expo-image-picker for gear photos

## Getting started

bash
npm install
npx expo start
Scan the QR code with Expo Go (iOS or Android)