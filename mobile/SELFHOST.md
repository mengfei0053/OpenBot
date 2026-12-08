# Self-hosted OpenBot Mobile

- Server: `https://openbot.mengfei.tech`
- Expo project id (paired with server `EXPO_PROJECT_ID`): `17de9c3e-5d7e-4b62-bbbb-80a488d38039`
- OAuth client: `openbot-mobile`, redirect `openbotmobile://oauth/callback`
- Push needs Firebase `google-services.json` (optional for sign-in smoke tests)
- Local debug APK: `npm ci && npx expo prebuild --platform android && cd android && ./gradlew assembleDebug`
