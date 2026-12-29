CPHRApp — Google Maps browser prototype

Add your Google Maps API key:
1. Open index.html in a text editor.
2. Find YOUR_GOOGLE_MAPS_API_KEY.
3. Replace that placeholder with your Google Maps JavaScript API key and save.

The browser map key is visible in page source by design. After confirming the map works, restrict it to the Maps JavaScript API and your exact website referrers in Google Cloud Console. Do not leave an unrestricted key on a public site.

Upload to GitHub:
1. Open https://github.com/coffeePalace/CPHRAppTwo
2. Choose Add file > Upload files.
3. Upload index.html, manifest.webmanifest, and sw.js.
4. Commit to the main branch.

Vercel:
If your Vercel project is connected to this repository, the commit should trigger a deployment automatically. If not, import coffeePalace/CPHRAppTwo from Vercel, choose Framework Preset Other, root directory ./, and leave build command blank.

Limitations: This is a front-end prototype. It stores demo data in the current browser only, has no real employee accounts or server-side admin permissions, and displays illustrative sample coordinates rather than actual GPS. Production use needs a shared backend, authentication, secure admin roles, and explicit employee location-sharing controls.
