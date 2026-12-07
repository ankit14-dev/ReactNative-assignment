# CampusStore — Assignment 1 (Foundation: CampusStore Home)

A static React Native + Expo home screen for **CampusStore**, a campus-essentials browsing app where students can explore stationery, snacks, study gear, bottles, and hostel essentials.

## Assignment 1 Scope

Built strictly with Class 1 React Native fundamentals:

- **Safe Area & Root Layout**: `SafeAreaView` (`react-native-safe-area-context`) with safe top/left/right insets.
- **Campus Header**: App name (`CampusStore`), tagline (`Ready for your next class`), campus badge, and campus location row arranged with Flexbox (`flexDirection: 'row'`, `justifyContent`, `alignItems`).
- **Search Bar**: Uncontrolled `TextInput` with an informative placeholder inside a Flexbox row.
- **Scrollable Body**: `ScrollView` containing the **Shop by Category** section title, short introductory text, and campus catalog highlights (category cards and interactive search arrive in Assignment 2).
- **Styling**: Organized `StyleSheet.create` styles with clear padding, contrast, typography, and spacing; all text is wrapped in `<Text>`.

## Project Structure

```text
assignment1/
├── app.json
├── package.json
├── tsconfig.json
└── src/
    ├── app/
    │   ├── _layout.tsx    # Root ThemeProvider + native tabs layout
    │   ├── index.tsx      # CampusStore Home screen (Assignment 1)
    │   └── explore.tsx    # Template Explore tab
    └── constants/
        └── theme.ts
```

## Running the App

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start Expo dev server:

   ```bash
   npx expo start
   ```

3. Open in **Expo Go**, **Android Emulator** (`npm run android`), **iOS Simulator** (`npm run ios`), or **Web** (`npm run web`).

## Verification

- Type check: `npx tsc --noEmit`
- Lint: `npm run lint`
