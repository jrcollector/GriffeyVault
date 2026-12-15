Griffey Vault DEV 1.8.6
Upload all files in pwa-dev together in one commit. Do not replace production index.html.
Bootstrap from 1.8.0: close every DEV window/tab after visiting online to stage the worker, then reopen. Repeat if necessary. Do not clear site data or uninstall. The old build has no update button.
Future updates: Check for Updates, then Install Update when ready and idle. Close other DEV windows first. Browser lifecycle can activate a waiting worker when all old clients close.
Google Drive data and local storage are not modified by the update mechanism.
