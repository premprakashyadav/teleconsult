# Android and iOS (same screens as web and admin, from public/)
Needs Node 20+. Android: Android Studio. iOS: a Mac with Xcode.
1. Set `window.API_BASE='https://your-domain'` in public/config.js for the mobile build. Set it back to '' before building the web server.
2. `cd app && npm install && npm run bundle && npx cap add android && npx cap add ios && npx cap sync`
3. Android: add CAMERA, RECORD_AUDIO and MODIFY_AUDIO_SETTINGS to android/app/src/main/AndroidManifest.xml. Add Bluetooth permissions as in the bluetooth-le plugin README.
4. iOS: add NSCameraUsageDescription, NSMicrophoneUsageDescription and NSBluetoothAlwaysUsageDescription to Info.plist.
5. `npx cap open android` or `npx cap open ios`, then run on a real phone.

Test video and Razorpay UPI on real devices. Cached patient data is stored unencrypted: add encrypted storage before real use.

# Upgrading an existing database
`docker compose -f docker-compose.prod.yml exec -T db psql -U hub hub < db/03-more.sql`
