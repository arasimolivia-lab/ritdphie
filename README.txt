Both settings are in config.js. Open it in any text editor.

Live Instagram posts
1. @ritdphie must be a Business or Creator account.
2. Make an account at behold.so, connect @ritdphie, create a widget feed.
3. Paste the feed ID into beholdFeedId.
Until then, the popup shows chapter photos.

Google Calendar
1. In Google Calendar on a computer, open the chapter calendar's Settings.
2. Under "Access permissions", turn on "Make available to public".
   Everyone on the internet can then see those events, so keep private ones off it.
3. Under "Integrate calendar", copy the Calendar ID into googleCalendarId.

Alumni sign-up form (Connect page)
1. Make a free form at formspree.io, or any service that accepts a POST and returns a success status.
2. Paste its URL into alumniFormUrl in config.js.
Until then, the form writes an email for the person to send to alumniEmail. Nothing is collected automatically.

Events without Google Calendar
Add a line per event to the events list in config.js, with title, date, time and place. Past events hide themselves.
