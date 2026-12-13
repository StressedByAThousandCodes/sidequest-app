const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_URL is not set. Create a .env.local file in the project root " +
      "with a line like: EXPO_PUBLIC_API_URL=http://<your-mac-ip>:5066, then restart Expo.",
  );
}

/** Base address of the SideQuest API, without a trailing slash. */
export const API_URL = apiUrl.replace(/\/+$/, "");
