Migranten von Hawaii - a medieval island settling game (English and German), alone against the computer, together at one device or online

This folder is the finished website. Nothing needs to be built.

  index.html             the whole game (one file)
  sw.js                  offline copy, so the game also works without internet
  manifest.webmanifest   lets you add the game to the home screen
  icon-180/192/512.png   app icons
  firebase-config.json   settings for online play (same Firebase project as Ordo Ludorum)
  firebase-rules.json    paste into Realtime Database > Rules > Publish (keeps the rules of the Ordo Ludorum games and adds this game, under its former name "holmstead")

Put all files at the top of a GitHub repository, then turn on Settings > Pages > Deploy from a branch > main > / (root).
