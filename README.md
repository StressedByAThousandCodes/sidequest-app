# SideQuest App

Mobile app for SideQuest, a free app that turns the real world into a game map. The whole map starts hidden, and entering an area reveals it.

Built with Expo (React Native, TypeScript) and Expo Router. The backend lives in the `sidequest-api` repository.

## Structure

```
src/
  app/                Screens and layout only (Expo Router)
  features/
    auth/             Sign-in: API calls, auth state, login screen
    map/              Map and fog overlay
    exploration/      Location tracking and area unlocking
    stats/            Progress and stats
  shared/
    components/       Reusable UI
    lib/              Helpers such as config
```

The feature folders mirror the backend modules.

## Requirements

- Node.js (current LTS)
- A free Expo account, signed in on both your computer (`npx expo login`) and the Expo Go app on your phone
- The SideQuest API running (see the `sidequest-api` README)

## First-time setup

1. Install dependencies:

   ```
   npm install
   ```

2. Tell the app where the API is. Copy `.env.example` to `.env.local` and put your computer's address in it. On a Mac, find it with `ipconfig getifaddr en0`. Your phone and computer must be on the same Wi-Fi network.

   ```
   cp .env.example .env.local
   ```

   `.env.local` is ignored by Git. If your Wi-Fi network changes, your address changes too, so update this one line.

## Run

1. Start the API so your phone can reach it (from the `sidequest-api` folder):

   ```
   dotnet run --project src/SideQuest.Api --urls http://0.0.0.0:5066
   ```

2. Start the app. The `--clear` flag makes Expo re-read `.env.local`:

   ```
   npx expo start --clear
   ```

3. Scan the QR code with Expo Go on your phone.

## Check types

```
npx tsc --noEmit
```

## Notes

- Sign-in is **development only**: you type a name and the API signs you in without verifying a token. Real Apple and Google sign-in will replace it.
- Expo Go shows Apple Maps on iPhone. Google Maps and background location need a development build, which comes later.
- Development has been done on iPhone only so far.
