const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PhoneDialog-Btf6Z_ho.js","./PhoneDialog-CGkIcotH.js","./dialog-CWm-NLDB.js","./BackupDialog-B4WTLh6d.js","./saved-OAXz7a4n.js","./stored-BTAxriwN.js","./field-D60Mw5Vw.js","./ProblemDialog-DR4SiDkX.js","./remote-B1S3-kcO.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,o as r,r as i,s as a,t as o,u as s}from"./dialog-CWm-NLDB.js";import{n as c,r as l,t as u}from"./preload-helper-KJHiknFV.js";import{t as d}from"./remote-B1S3-kcO.js";import{c as f,i as p}from"./field-D60Mw5Vw.js";var m=()=>[{heading:s(`Privacy policy`),entries:[{topic:s(`No tracking.`),rest:[s(`No analytics, no ads, no account, and the app sets no cookies. Its makers get no data about you.`)]},{topic:s(`Sound stays here.`),rest:[s(`The microphone, a shared tab and your audio files are analysed on your device while they play, and so is what other apps play, in the Android app. Nothing is recorded or uploaded.`)]},{topic:s(`Song titles stay here.`),rest:[s(`If you allow it, the Android app sees which song another app plays, to show its title and cover or take the colours of the cover. Its buttons for the song only tell that app to pause or to change the song. It reads no notifications, although that is what Android calls the permission.`)]},{topic:s(`Pictures and videos`),rest:[s(`are made on your device and go straight to your downloads or your gallery.`)]},{topic:s(`Links carry your text.`),rest:[s(`The address holds the scene, style and text, so that a link or its QR code shows the same picture. Whoever gets the link can read it, and the web server receives it when the link is opened.`)]}]},{heading:s(`Saved on this device only`),entries:[{rest:[s(`The looks you save under a name, with their text.`)]},{rest:[s(`Your text and its style, the motion, tilt, background, time of day, weather, festive days (with the picture before them), birthdays and own days with their text, the programme of the day, language, sensitivity, song title, album colours, song beside the picture, screensaver, live wallpaper and lights settings, the addresses of your webhooks for the lights and the TV, what you answered when setting up, that you have seen the landscape hint, whether this device has an OLED screen, and for a week that this device needs a simpler picture.`)]},{rest:[s(`A running timer, until you close the tab.`)]},{rest:[s(`The app's own files, so that it starts offline. Your browser's site settings delete them.`)]},{topic:s(`Deleting it:`),rest:[s(`with "Delete saved settings and looks" in the About dialog, or by removing the Android app.`)]}]},{heading:s(`Who else is involved`),entries:[{topic:`GitHub`,rest:[s(`hosts these pages and, like every web host, sees the IP address of visitors (`),{text:s(`privacy statement`),href:`https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement`},s(`). The app has no server of its own.`)]},{topic:`YouTube`,rest:[s(`is contacted only when you connect it, or send or share a YouTube link to this screen. The app uses YouTube API Services for that: by playing a video you agree to the `),{text:s(`YouTube Terms of Service`),href:`https://www.youtube.com/t/terms`},s(`, and the `),{text:s(`Google Privacy Policy`),href:`https://www.google.com/policies/privacy`},s(` applies. The player may set cookies and show ads.`)]},{topic:`Vimeo`,rest:[s(`is contacted only when you play a Vimeo link here or send one to this screen. The app asks its player not to track you; otherwise its own rules apply (`),{text:s(`privacy policy`),href:`https://vimeo.com/privacy`},s(`).`)]},{topic:`SoundCloud`,rest:[s(`is contacted only when you connect it. Its player then follows its own rules (`),{text:s(`privacy policy`),href:`https://soundcloud.com/pages/privacy`},s(`) and may set cookies. The app from Google Play does not offer it.`)]},{topic:s(`Your Home Assistant`),rest:[s(`gets up to three colours of the picture and whether music plays, only if you enter its address and switch on Lights follow the colours on screen, and the picture with its text when you press Send to the TV, or the link of a video you play there.`)]},{topic:s(`Lamps with WLED`),rest:[s(`get how loud the music is and which tones it has, 25 times a second, while they follow the picture and music plays (only in our Android app). That stays in your home network, and the sound itself on this device.`)]},{topic:s(`Questions?`),rest:[{text:s(`Barokai on GitHub`),href:`https://github.com/Barokai`},s(` makes this app.`)]}]}],h=`# Changelog

<!--
Shown in the app when clicking the version in the bottom-right corner, hence in English.
Newest first. Headings: "## 1.2.3 – YYYY-MM-DD" (entries before 0.1.0 only have a date).
One bullet per change that users notice, on one line, optionally starting with "**Topic:**".
No internals (tooling, refactoring): those are in the git history. Parsed by src/changelog.ts.
-->

## 0.130.0 – 2027-01-02

- **Android Auto:** A version of the Android app for phones that opens on the screen of a parked car, too

## 0.129.2 – 2027-01-02

- **Touch screens:** A tap that brings back the hidden controls no longer also presses the one under the finger

## 0.129.1 – 2027-01-02

- **Android app:** The live wallpaper settings are no longer there twice

## 0.129.0 – 2027-01-02

- **What is playing:** In the Android app, the song of Spotify or another player can stand beside the picture or across the bottom, with its cover and buttons for back, pause and next (Audio Source)

## 0.128.0 – 2026-12-31

- **Night Train:** Lit towns on the far shore, where the ride used to pass only the dark sea
- **Android app:** While it follows the sound of the device, it says when there is nothing to hear

## 0.127.5 – 2026-12-29

- **Android app:** Opened on the phone while it was on another display, the picture fills the screen again instead of half of it

## 0.127.4 – 2026-12-28

- **Fire TV:** Videos from YouTube and Vimeo show their picture; until now there was only the sound and a black screen
- **Messages:** While a video plays on the screen of Starlight Cinema or Synth Room, a message appears below it instead of behind it

## 0.127.3 – 2026-12-28

- **Fire TV:** When it does not let the app hear its sound, the hint now says what helps, instead of sending you to the settings

## 0.127.2 – 2026-12-28

- **Festive days:** Switched off on a festive day, the picture from before comes back at once, unless you chose another one meanwhile

## 0.127.1 – 2026-12-28

- **Festive days:** The switch "Festive days bring their style" is remembered; until now it was often back at its old place after a reload

## 0.127.0 – 2026-12-28

- **Videos:** A smart home can send several videos at once, from YouTube and Vimeo mixed; they play one after the other, each in its own scene. "Next" goes on to the next one

## 0.126.2 – 2026-12-28

- **Vimeo:** "Pause / play" from a phone or a smart home pauses a video of Vimeo on the TV; until now it went on after a second

## 0.126.1 – 2026-12-28

- **Vimeo:** A first attempt at that, which was not enough

## 0.126.0 – 2026-12-28

- **Commands:** A smart home now sends a video with \`video=…\`, whether it is from YouTube or Vimeo; \`youtube=…\` still works

## 0.125.0 – 2026-12-28

- **Vimeo:** Links of Vimeo play as well, in the same field as YouTube (Audio Source, Send to the TV, "Share" on a phone)
- **Videos:** A video or playlist that has ended goes away after eight seconds, and so does one that cannot be played; the app then listens to the music of the device again, if it did before

## 0.124.1 – 2026-12-28

- **Starlight Cinema:** The guests at the snack bar look like people now, with arms, legs, hair and clothes

## 0.124.0 – 2026-12-27

- **Album cover:** In the Android app the cover of a song from another app, such as Spotify, now comes with its title; in the Synth Room it stands on the record shelf for as long as the song plays. Needs the new version of the app and "Show the title of a new song" (Audio Source)

## 0.123.0 – 2026-12-27

- **Album colours:** With the next song the picture takes on the new colours while it moves, within about a second; it no longer stands still for that

## 0.122.1 – 2026-12-27

- **Starlight Cinema:** The two people in the back of the pickup have legs now and really sit on their bench

## 0.122.0 – 2026-12-27

- **Text:** Neon glows less, so that a clock or a song title stays readable; the new style "Soft neon" is calmer still
- **Song titles:** They follow the "Glow" slider of the text, too
- **Album colours:** The picture no longer goes black when the next song starts: the old one stays until the new colours are ready

## 0.121.3 – 2026-12-27

- **Start:** The first screen shows the whole name, and "Loading…" stands below the horizon

## 0.121.2 – 2026-12-27

- **Tempo:** On a TV the button to tap the tempo is gone, because a remote control cannot keep the beat; "Auto" and the number stay. In German it now says what you do: "Im Takt tippen"

## 0.121.1 – 2026-12-27

- **Lights with music:** The beat is easier to see: the light sinks further between two beats

## 0.121.0 – 2026-12-27

- **Lights with music:** In the Android app, lamps with WLED move with the music, in the colours of the picture. See "Move with the music" under Lights; Home Assistant and WLED need a few lines for it

## 0.120.6 – 2026-12-27

- **Palms and grass:** Fine leaves and blades of grass no longer break into dots, most of all on a TV

## 0.120.5 – 2026-12-27

- **Lights:** On a TV, too, they follow a new scene or style as soon as it appears; it could take another three seconds

## 0.120.4 – 2026-12-27

- **Lights:** They follow at once when the scene or style changes, instead of up to three seconds later

## 0.120.3 – 2026-12-27

- **Without controls in the app:** A link that opens without controls now does so in the Android app, too, and Home Assistant can hide them when it sends a picture

## 0.120.2 – 2026-12-27

- **Device instead of phone:** The Android app now says "the sound of this device", because it also runs on tablets and TVs

## 0.120.1 – 2026-12-27

- **Start screen:** While the app loads, it now shows its name and "Loading…" instead of an empty sky
- **Slow TVs and tablets:** After the start the picture could be white for some seconds, above all in step with other screens. That is fixed

## 0.120.0 – 2026-12-27

- **Centre text and clock:** A new button in the Text panel puts both back in the middle after they were moved. They keep their height in the picture: sky, center or low
- **Clock in the middle:** In the screensaver, and in a picture that is on all day, the clock now only wanders up and down and stays centred
- **OLED screens:** The Screensaver panel of the Android app asks whether the screen is an OLED one. If you say yes, clock and picture also wander sideways as before, to protect it

## 0.119.2 – 2026-12-27

- **TVs:** Heavy scenes such as City Drive and Neon Beach are sharper again on a TV that can almost keep up, and still run smoothly. On a Fire TV Stick, Arcade, Rooftop Bar, City Skyline and Marble Pool are sharper too

## 0.119.1 – 2026-12-27

- **Fire TV Stick and slow TVs:** Heavy scenes run nearly twice as smoothly, because the picture may get a little less sharp than before when the device can't keep up

## 0.119.0 – 2026-12-27

- **Music on several screens:** Screens in step now follow the music with their light: glow, lamps, signs and equaliser bars. Nothing moves differently, so they still show the same moment

## 0.118.2 – 2026-12-27

- **Song titles on a TV:** On some TVs with Android 12, nothing could be chosen on the page where one allows them. The app now opens a page that works with the remote and shows the way (needs the new version of the Android app)

## 0.118.1 – 2026-12-27

- **With other screens:** On a slow TV or tablet the picture could start over again and again. That is fixed
- **Two screens, the same city:** The same windows are lit and the same shops open on every device. For that, windows, stars and signs are spread anew once in every scene
- **One wide picture:** Both halves glow alike, so the seam hardly shows any more

## 0.118.0 – 2026-12-26

- **One wide picture on two screens:** Under Playback, choose the left half, then copy the link or send it to the TV: the other screen shows the right half. The two may differ in shape
- **With other screens:** The box "In step with other screens" is a list now; "The same moment" is what it was

## 0.117.0 – 2026-12-26

- **Several screens in step:** Tick "In step with other screens" under Playback, then copy the link or send it to the TV: every screen shows the same moment of the same picture, also when one joins later. Music does not move the picture meanwhile

## 0.116.0 – 2026-12-26

- **German:** The controls speak German when the device does; the language can be chosen in the About dialog
- **Style panel:** On narrow screens the buttons have two rows, so their words no longer touch the edge

## 0.115.0 – 2026-12-26

- **New scene Marble Pool:** Columns, palms and neon arches along a pool that runs out into the sea, where the sun goes down; it mirrors everything, and swimming rings bob on it with the bass

## 0.114.0 – 2026-12-26

- **Links without controls:** Tick the box under Style, and a copied link opens with only the picture and a short hint how to show the controls

## 0.113.0 – 2026-12-26

- **New style, Ocean Drive:** Dark palms under a sky that sinks from deep violet through magenta and coral to warm yellow. It starts on the beach and suits every scene

## 0.112.0 – 2026-12-26

- **On all day:** After five minutes without a key or a touch, the text and the view wander by a few pixels, too slowly to see, so that a clock does not burn into an OLED screen

## 0.111.0 – 2026-12-26

- **Fewer flashes:** A new choice for Motion in the Playback panel. The picture still follows the music, but softly: no bursts of light, no flickering signs, no fireworks

## 0.110.0 – 2026-12-26

- **Battery saver:** While it is on, the Android app and the live wallpaper draw a simpler picture with fewer frames, and go back afterwards by themselves

## 0.109.0 – 2026-12-26

- **Report a problem:** In the About dialog, a text to copy that says how the picture runs on your device, without your texts and addresses. Nothing is sent by the app

## 0.108.0 – 2026-12-26

- **Links on a TV:** The links in the About dialog did nothing there; now they show a QR code to open them on your phone

## 0.107.2 – 2026-12-26

- **YouTube:** In the Android app, a video now always pauses while the picture is popped out, and can be played on afterwards
- **Sound of the device:** The panel says before Android asks for the microphone that nothing is recorded or sent

## 0.107.1 – 2026-12-26

- **SoundCloud:** The coming app from Google Play leaves it out; the website and the app you install yourself keep it

## 0.107.0 – 2026-12-26

- **Privacy policy:** The About dialog has it now, and it is a page of its own (\`privacy.html\`), with the terms that apply to YouTube videos

## 0.106.2 – 2026-12-26

- **YouTube:** That did not always work yet: now a video plays on after every command on phones and tablets, continues after a pause, and "YouTube stopped" no longer appears after "Stop"

## 0.106.1 – 2026-12-26

- **YouTube:** On phones and tablets a video plays on after a command from your smart home, such as a message, and the app no longer says "YouTube stopped" when that command was to stop it

## 0.106.0 – 2026-12-26

- **Android app:** Share a video or a playlist from the YouTube app with Synthwave: play it on the TV, if "Send to the TV" is set up, or right there. This needs version 0.106.0 of the app
- **Smart home:** The command \`listen=on\` lets the app on the TV follow the music of other apps again, such as Spotify, and ends a YouTube video

## 0.105.0 – 2026-12-26

- **Send to the TV:** Paste the link of a YouTube video or playlist on your phone or computer, and it plays on the TV, in the picture. Pause it, go to the next one or stop it from there. The app on the TV needs no update
- **YouTube:** Whole playlists play now, one video after the other. Videos that may only be watched on YouTube itself are left out
- In Starlight Cinema and the Synth Room the camera comes a little closer for a video, so on a TV it plays on their screens, not in the corner
- **Remote control:** The keys for play, pause, next and previous work for a YouTube video, and there are buttons "Pause", "Next" and "Stop" for remotes without them

## 0.104.2 – 2026-12-26

- The tempo of the music is found on fast screens too (120 Hz and more, as on many phones and monitors)

## 0.104.1 – 2026-12-26

- **SoundCloud:** The buttons to follow the real beat, such as "Listen with the microphone", were missing below its player. The music also goes on when you look at another audio source, and after a link that did not work you can enter another one.

## 0.104.0 – 2026-12-26

- **Android app:** If the site ever moves to another address, the app follows it by itself and takes looks and settings along.

## 0.103.0 – 2026-12-26

- **YouTube and SoundCloud with the real beat:** Once one of them plays, "Listen with the microphone" lets the visuals follow what is heard, with the real tempo. On a computer you can share the sound of the tab instead, which also works with headphones; in the Android app it is the sound of the device.
- **YouTube in the Synth Room:** The video plays on the TV there.
- **Playlists:** A note says that only the video in the link plays.

## 0.102.0 – 2026-12-26

- **YouTube:** The video stays in the lower left corner when the controls are hidden. In Starlight Cinema it plays on the big screen, where that is large enough.
- **YouTube on phones:** It stops there when the page is not in front. The app now says so before the picture is popped out, and offers "Play on" when you come back.

## 0.101.0 – 2026-12-26

- **First start:** Whoever opens the app for the first time gets a few short questions, and then sees only what is of use: without Home Assistant, for example, no lights and no "Send to the TV". Tap the version, then "Set up again", to answer them anew.
- **Lights:** The switch is now called "Lights follow the colours on screen".

## 0.100.0 – 2026-12-26

- **Less in the way:** The addresses for the lights and for "Send to the TV" are folded away once they are entered. Tap the line to change or test them.

## 0.99.2 – 2026-12-26

- **Send to the TV:** The button below the address is now called "Send a test picture", like the one for the lights. For every day there is "Send to the TV" under Style; both send all that is on screen.

## 0.99.1 – 2026-12-26

- **Send to the TV:** The TV now shows the picture as it is on your phone. It used to keep its own weather, time of day and clock, so that clouds could cover the sun of every picture. They stay until another picture comes, also when a smart home tells the weather meanwhile.

## 0.99.0 – 2026-12-26

- **New scene, Neon Reef:** Under water, with jellyfish that move with the bass, glowing corals, a school of fish and light that falls through the waves. An arcade sank here: its sign flickers, and one machine still runs.
- **New style, Lost Lagoon:** The same reef in green water and golden light.

## 0.98.0 – 2026-12-26

- **Programme of the day:** One style for the morning and the day, one for the evening and one for the night, for a picture that is always on. You find it in the Ambient panel. A picture you choose yourself stays until the next change.
- **Always on:** A picture that is never closed now changes on festive days and birthdays, too, in the morning.

## 0.97.0 – 2026-12-26

- **Birthdays and own days:** In the Ambient panel you can enter a date with a line of text and a style, or one of your saved looks. On that day the app, the screensaver and the live wallpaper start with it, and the next day your own picture is back.
- **Balloons and confetti:** A new extra for every scene, under Parts and extras.

## 0.96.0 – 2026-12-26

- **Take it along:** Your saved looks and settings as one file or as text, for another device, or to have them back after deleting the browser's data. Click the version, then "Take looks and settings along". The addresses of your webhooks are left out unless you ask for them.

## 0.95.0 – 2026-12-26

- **Send to the TV:** The way back from "Open on phone". Enter the address of a webhook in Home Assistant once, and a button under Style shows the picture of your phone or computer on the TV. In a browser Home Assistant needs https for that, the Android app can do without.

## 0.94.0 – 2026-12-26

- **Timer:** 5, 10, 25 or any other number of minutes as large digits in the picture, for the kitchen or for work. At the end the picture lights up a few times, with fireworks where there is a sky. Your own text comes back afterwards.

## 0.93.0 – 2026-12-26

- **Messages (Android app):** Home Assistant can put a line into the picture for a few seconds, such as "Washing is done". It has the text style of the picture, which is as before afterwards.

## 0.92.1 – 2026-12-26

- **Festive styles in any weather:** Silent Night keeps its moon and snow, and All Hallows its sun, also when the weather under Ambient or from Home Assistant is cloudy.

## 0.92.0 – 2026-12-26

- **Android app without internet:** The app now brings its own copy of the studio, so it also starts the very first time without internet, or if the site is ever gone. With internet it shows the newest version, as before.
- **Text:** The field shows the text of a link or a saved look that you open, not the one from before.
- **Style:** The buttons in the row with "Save look" have room for their words again.

## 0.91.0 – 2026-12-26

- **Open a link:** The chain button under Style shows the picture of a link you copied. The part after the ? is enough, and it works without internet.
- **When the site is down:** The app now also starts from its saved copy when the site answers with an error, not only without internet.

## 0.90.0 – 2026-12-26

- **New style, Silent Night:** Christmas at the mountain lake, with fairy lights on the pines and the cabin, snow, and a sleigh that flies past the moon.
- **New style, All Hallows:** Halloween on the neon road, with glowing pumpkins, bats in front of the sun, bare trees and fog. Pumpkins and sleigh can also be added to other styles of their scene under Parts and extras.
- **Festive days:** Switch on "Festive days bring their style" under Ambient, and the app starts with the right one around Halloween, Christmas and New Year. Afterwards your own picture comes back.

## 0.89.0 – 2026-12-26

- **Save on older devices (Android app):** Pictures and videos can now be saved on Android 7 to 9 as well. Android asks once whether the app may use the storage.
- **Ready for Android 17 (Android app):** Lights in your home network need a permission there, which Android asks for when it is needed.

## 0.88.2 – 2026-12-26

- **Steadier on a TV:** Scenes that ran unevenly, such as Mountain Aurora and Neon Beach, get a little less sharp instead, to keep an even 30 pictures per second.

## 0.88.1 – 2026-12-25

- **Smoother on older tablets and phones:** A device that cannot keep up now gets an even 30 pictures per second, at a lower resolution and without film grain and scanlines unless you pick them, instead of an uneven rate. The app remembers that for a week, so the next start, the screensaver and the live wallpaper are smooth sooner.

## 0.88.0 – 2026-12-25

- **New scene, Synth Room:** A room at night full of synthesisers that play along with the music. A tube TV shows your text, the clock or the song title, and the city is behind the window.
- **New style, Late Session:** The room in amber and petrol, with rain on the window.

## 0.87.0 – 2026-12-25

- **Next picture from the quick settings (Android app):** A tile beside Wi-Fi and Bluetooth brings another picture to the live wallpaper. Add it in the controls under Live wallpaper, or by editing the quick settings.

## 0.86.1 – 2026-12-25

- **Faster start:** A still sky shows at once instead of a black page, and the scene fades in over it a little sooner than before.

## 0.86.0 – 2026-12-25

- **Colours from the album cover (Android app):** The picture takes on the colours of the song that plays in Spotify and other apps, and changes with the next one. Switch it on under Audio Source.

## 0.85.4 – 2026-12-25

- **Live wallpaper (Android app):** It takes over the picture as soon as you go to the home screen, and no longer changes when you use Pop out.

## 0.85.3 – 2026-12-25

- **On a TV:** When a new version is ready, OK opens the controls with "Reload" already chosen. Press OK again to load it.

## 0.85.2 – 2026-12-25

- **On a TV:** Buttons that are of no use there are gone, such as copying, saving images and videos, and the pop-out window. "Open on phone" takes the picture along.

## 0.85.1 – 2026-12-25

- **Style:** The buttons are tidier: "Surprise" is next to the list, and saving, copying and the QR code for the phone share one row.
- **Controls:** Playback, Ambient and Save are shorter, with settings side by side, and all lists and buttons have the same size. On a TV, lists stay below each other for the remote control.

## 0.85.0 – 2026-12-25

- **Lights:** The lights of your room can follow the picture. Enter the address of a webhook in Home Assistant under Lights; the README has an example.
- **Android app:** It takes links to a picture, such as from the QR code. Allow it once in Android's settings for the app, under Open by default.

## 0.84.0 – 2026-12-25

- **Starlight Cinema:** A new scene, a drive-in cinema under the stars with old films on the big screen. Your text, the clock and the countdown are on the screen, too, and so is the title of the song, if you show song titles.
- **Double Feature:** A new style for it, in cherry red and mint.

## 0.83.0 – 2026-12-25

- **Open on phone:** Under Style, a QR code opens the picture on this screen on your phone, to save it or to change it there. Made for the TV, where nothing can be saved or typed easily.

## 0.82.1 – 2026-12-25

- **Smart home:** A command that changes nothing no longer fades the picture or restarts the scene show, so that the weather can be sent regularly.

## 0.82.0 – 2026-12-25

- **Weather:** Choose clear, cloudy, rain or snow under Ambient, for every style and every scene outdoors. Clouds cover the sky and hide the sun, the moon and the stars.
- **Smart home:** Home Assistant can send the weather outside to the Android app. The README has an example.
- **Mountain Aurora:** It can rain here too.

## 0.81.1 – 2026-12-25

- **Text:** Clock, countdown and text are centred by what you see of them. Before, times with a 1 in them sat a little to the side.
- **TV:** The countdown takes less work to draw, and a scene that was too heavy in a higher resolution no longer tries it again and again.

## 0.81.0 – 2026-12-25

- **Countdown:** Choose Countdown under Clock to count down to the New Year, or to a date of your own. At zero there are fireworks, in every scene with a view of the sky.
- **Arcade:** Text and clock can be seen in this scene now.

## 0.80.0 – 2026-12-25

- **New scene, Rooftop Bar:** A bar high above the city on a rainy night, with neon, strings of lights, puddles and drops on the glass. The light behind the bottles follows the music.
- **New style, Last Call:** The bar in amber and red above a teal city.

## 0.79.0 – 2026-12-25

- **Smart home:** Home Assistant and others can open the Android app with a style, a scene or a text, or change them while it runs. The README has examples (needs the new version of the Android app).

## 0.78.0 – 2026-12-25

- **Song titles of other apps:** In the Android app, "Show the title of a new song" now also works for Spotify and others on the TV or phone. Android asks once to allow access to notifications; the app reads only which song plays (needs the new version of the Android app).

## 0.77.0 – 2026-12-25

- **Live wallpaper:** Double tap a free spot on the home screen for another picture. It stays until you choose one in the app; the Live wallpaper panel can turn this off. Android's own wallpaper screen now has a settings button that leads there (needs the new version of the Android app).

## 0.76.0 – 2026-12-25

- **Colours:** Open Colours under Style to change the sky, sun, neon, sea and more of any style. Save look keeps your version, Copy link shares it, and Reset colours brings the old ones back.

## 0.75.0 – 2026-12-25

- **Time of day:** In the Ambient panel, let the picture follow the clock: dawn, a turquoise day, a golden dusk and a moonlit night, in the scenes under the open sky. Or pick one of them for good. The live wallpaper and the screensaver follow it too.

## 0.74.1 – 2026-12-25

- The Live wallpaper panel in the Android app now says how to change the wallpaper once it is set.

## 0.74.0 – 2026-12-25

- **Live wallpaper for Android phones:** No longer a trial. In the Android app, the new Live wallpaper panel puts your picture behind the home screen. Choose whether it follows the app or keeps its own picture, how smoothly it moves and whether the text is shown. This needs the new version of the app.

## 0.73.0 – 2026-12-25

- **Live wallpaper, a trial:** The Android app can put your last picture behind the home screen of a phone. Hold the app's icon and choose "Live wallpaper (trial)". It stops whenever the home screen is covered or the screen is off. This needs the new version of the app.

## 0.72.0 – 2026-12-25

- **New scene, Coast Road:** A drive along a winding coast at night, with cliffs on one side and the moonlit sea on the other. Palms, lamps and a lighthouse pass by, and every beat sends a pulse of light along the guard rail.
- **New style, Riviera:** The same road in the last sun of a warm evening.

## 0.71.1 – 2026-12-25

- The controls fade out softly at the top and bottom where there is more to scroll to, instead of ending in a hard cut.

## 0.71.0 – 2026-12-25

- **Save from the Android app:** Pictures and videos now go into the gallery of your phone, with a Share button. This needs the new version of the app and Android 10.
- On an iPhone, "Save image" in the controls opens the share menu too, like the Save button.

## 0.70.0 – 2026-12-25

- **The picture feels the drop:** It now follows the parts of a song, not just its beat. Quiet parts turn paler, a build-up slowly moves in, and when the bass comes back the picture bursts into light. This works in every scene; the Sensitivity slider sets how strongly.

## 0.69.0 – 2026-12-25

- **Updates by themselves:** An open page or app switches to a new version when nobody is using it, also on a TV and as the screensaver. Music, recordings, full screen and a paused picture are never interrupted; the Reload button is still there.
- After an update, opening the app no longer asks for another reload.

## 0.68.0 – 2026-12-25

- **Screensaver settings in the Android app:** Choose what the screensaver shows: the last picture, always the same one, or all styles in turn. It can have its own clock and get darker at night.
- **Kinder to the screen:** As a screensaver, clock and picture wander slowly, so that nothing bright stays in one place for hours.

## 0.67.1 – 2026-12-24

- **Android app:** A proper icon that fills the shape of your other icons and follows their colours.

## 0.67.0 – 2026-12-24

- **Swipe to change the scene:** On touch screens, swipe left or right over the picture.
- **Android app on phones:** The app for Android TV now fits phones, too: sharp picture, touch controls and a Pop out button for a small window on top of other apps. Follow the sound of the phone to let Spotify and other apps move the picture.

## 0.66.0 – 2026-12-24

- **Videos for stories:** Record a video as a story (9:16), square or wide picture, whatever the shape of your window. These are MP4 files where the browser can make them, which other apps take, and on phones you can share them right away.
- Videos run more smoothly.

## 0.65.0 – 2026-12-24

- **Tilt to look around:** On phones and tablets the picture can follow how you hold the device, like looking through a window. Switch it on in the Playback panel; iPhones ask for permission. It stays off with calm motion.

## 0.64.2 – 2026-12-24

- **Livelier:** Every beat you hear now stands out, also in loud songs with bass all the time, and the glow pulses with it. The default sensitivity is higher; the slider in the Audio Source panel makes it calmer or wilder.

## 0.64.1 – 2026-12-24

- **TV:** The keyboard on the screen opens only when you press OK on a text field, no longer when you just pass one with the arrows.

## 0.64.0 – 2026-12-24

- **Music in the Android TV app:** The visuals can follow whatever the TV plays, for example Spotify in the background. Turn it on under Audio Source, TV sound; the screensaver then follows the music, too. This needs the new version of the app.

## 0.63.1 – 2026-12-24

- **Smoother cities:** City Skyline Night, City Drive and Night Train need much less graphics power, on every device. Their reflections are clearer, because only the nearest building is mirrored.
- **TV:** Heavy scenes start smoothly instead of stuttering for the first seconds, and may use a lower resolution to keep 30 frames per second.

## 0.63.0 – 2026-12-24

- **Android TV app:** There is now a small app for Android TV and Google TV, with a tile on the home screen, and it can be the screensaver. It shows this site, so it always has the newest scenes.

## 0.62.0 – 2026-12-24

- **On a TV:** The studio works with a remote control: arrows, OK and Back, with larger controls. With the controls hidden, left and right change the scene. TVs are recognised by themselves; add \`?tv=1\` to the address if yours is not.

## 0.61.0 – 2026-12-24

- **Snow:** A new extra next to rain, for every scene under the open sky, and outside the window of the night train.
- **Fireworks:** A new extra for City Skyline Night and Neon Beach. With music the shells burst right on the beat.
- **New Year:** A new style: a cold blue city at midnight with golden windows, snow and fireworks.

## 0.60.0 – 2026-12-24

- **Arcade:** A new scene: a stroll through a dark arcade, past machines that play by themselves, over a carpet of its time and toward a neon sun. The columns between the machines are equalisers.
- **Insert Coin:** A new style for it, in the red, blue and yellow of old cartridges.

## 0.59.0 – 2026-12-24

- **Night Train:** A new scene: the window seat of a night train. A neon city, the moonlit bay with a lighthouse and a harbour pass by, and the posts beside the track pass on the beat.
- **Last Train:** A new style for it: the same ride in the rain, in teal and amber.

## 0.58.0 – 2026-12-24

- **Canyon Run:** A new scene: a low flight through a winding canyon of light, under arches of rock and toward the sun. The walls rise with the music like an equaliser, and every beat sends a ring of light ahead.
- **Desert Heat:** A new style for it, in amber, copper and teal.

## 0.57.0 – 2026-12-24

- **Scene show:** New under "Ambient": scenes, styles or your saved looks take turns every few minutes, on the beat if music plays. Your text and clock stay. The address keeps it, so a bookmark can start it.
- **Sleep timer:** Also under "Ambient": after 15 minutes to 2 hours the picture goes dark, the music pauses and the screen may turn off. A tap or a key brings the picture back.

## 0.56.0 – 2026-12-24

- **Clock:** New under the text field: shows the time, or the time and the date, in the picture, in the style of your text and movable like it. Links and saved looks keep it, and the desktop wallpaper has a setting for it.

## 0.55.0 – 2026-12-24

- **Equaliser bars:** New under "Parts and extras" in Neon Sunset: two rows of light bars along the horizon that follow the music, from the bass beside the road to the treble at the outside.

## 0.54.0 – 2026-12-24

- **Song title:** With "Show the title of a new song" under Audio Source, the title of a file, YouTube or SoundCloud track fades into the picture for a few seconds when it starts, in the style of your text.

## 0.53.0 – 2026-12-24

- **Sensitivity:** A new slider under Audio Source sets how strongly the picture reacts to the music.
- **Tempo from the title:** A song or file with "128 BPM" in its title sets the tempo by itself.
- **Auto:** The button next to the BPM field now lights up while the tempo comes from the music, instead of looking switched off.
- **YouTube and SoundCloud:** The picture follows the tempo you tap or type. A made-up BPM is no longer shown, and the picture rests while a YouTube video is paused.

## 0.52.0 – 2026-12-24

- **Smooth changes:** Another scene or style now fades through black instead of jumping, also in the pop-out and in recorded videos.

## 0.51.0 – 2026-12-24

- **My looks:** "Save look" under Style keeps the picture on screen, with its text, under a name of your own. It stays in your browser and can be renamed and deleted.
- **Undo:** After "Surprise me" a button brings back the picture before, up to 20 steps.

## 0.50.1 – 2026-12-24

- **Pop out:** The floating picture is always 16:9 and no longer squeezed on an upright phone. There is a button for it in the upper right corner, too.

## 0.50.0 – 2026-12-24

- **Pop out:** New button under Playback. The picture moves into a small floating window that stays on top while you use other apps, on Android and on the desktop.

## 0.49.0 – 2026-12-24

- **Save:** New button in the upper right corner. It saves the picture at the size of your screen, which on a phone fits as a wallpaper, and offers the phone's share menu.
- **Window size:** Pictures saved at this size use the real pixels of sharp displays.

## 0.48.0 – 2026-12-24

- **Tab / system audio:** Grayed out, with a note, where the browser cannot share it (phones, Firefox, Safari).
- **Audio files on phones:** Songs that the phone's file app does not mark as audio play now, too.
- **Screen stays on:** While music plays or in full screen, the phone no longer goes dark.
- **After a call or the lock screen:** The sound and the pictures that follow it carry on.
- **Video:** iPhones that cannot record WebM save an MP4.

## 0.47.0 – 2026-12-24

- **About:** Tap the version for what the app is, what is saved in your browser, what is not, and who else is involved. A button deletes the saved settings. The list of changes is one tap further.

## 0.46.0 – 2026-12-24

- **Phones:** The controls are a sheet in the lower half, so the picture stays in view while you change it. Nothing is cut off at the end any more, and buttons and fields are easier to hit.
- **Hide and Full screen:** New buttons in the upper right corner. On a touch screen, tap the picture to bring the controls back.
- **Landscape:** On a phone held upright, a one-time hint suggests landscape and can turn the picture for you.
- **Install app:** The button now shows up reliably, also in the upper right corner. On Android there are instructions until the browser offers it.
- **Audio on phones:** Opens on the microphone, because phones cannot share tab audio.
- **Screen readers:** Every field has a name.

## 0.45.1 – 2026-12-24

- **Neon Beach:** All palms stand on the sand now, none in the water.

## 0.45.0 – 2026-12-23

- **Beat detection:** Finds the tempo of far more music, including syncopated rhythms and busy bass lines, and pulses on the beat instead of in between.

## 0.44.0 – 2026-12-23

- **Desktop wallpaper:** A ready-made folder for Wallpaper Engine and Lively, with style, scene, text and quality in the program's own settings. Paste a shared link there to get exactly that picture.
- **Offline:** All fonts and the changelog are there after the first visit, not only what you already used.
- **First visit:** The page no longer reloads itself once.

## 0.43.0 – 2026-12-23

- **Parts and extras:** New check boxes to switch parts of a scene on or off, such as rain, the car, columns, stars or palms. Shared links include them.
- **Terminal:** Both city scenes are drawn as glowing outlines too.
- **City Drive:** Cars no longer show headlights from behind.

## 0.42.0 – 2026-12-23

- **City Drive:** Shops along the pavement, traffic in both lanes, and buildings with floors, glass and neon trims.
- **City Skyline:** Taller towers with finer windows, a promenade with lamps, and softer reflections on the water.
- **Neon signs:** Real lettering instead of bars, in an alphabet of its own.
- **Rain:** The rain extra also works in City Skyline.

## 0.41.0 – 2026-12-23

- **Neon Sunset:** A glossy ground that mirrors the sun, mountains and palms, a richer sun, mist and thin clouds.
- **Neon Beach:** Dunes with rippled sand and finer grass in the wind, waves with foam, a moon with craters, and a lit far shore.
- **Palms:** Finer leaves, and they nod in time with the beat.
- **Rain:** The rain extra of a look now also works in Neon Sunset and Neon Beach.

## 0.40.0 – 2026-12-23

- **Export:** Saved pictures are no longer stretched or blurred when their shape differs from the window's.
- **Sharing:** The link and the address also carry a tempo you set by hand (\`bpm\`) and the calm motion setting.

## 0.39.0 – 2026-12-23

- **Vaporwave:** Classical marble busts stand on pedestals between the columns.

## 0.38.0 – 2026-12-23

- **Outrun Poster:** A new car: a low, wide sports car of the eighties with a slatted rear window, a wing and double tail lights.
- **Roads in time with the music:** Once the tempo is steady, the lines on the road in Neon Sunset, City Drive and Space Flight pass on the beat.

## 0.37.0 – 2026-12-23

- **Styles:** Street lamps, haze, speed lines, pier lamps, sand, foam and the light on the water now follow the style. Cyber Noir has magenta and cyan lamps in a cold haze, Miami Sunset warm sand and golden water, and Terminal turns the city scenes green, too.
- **City Drive:** When it rains, the drops draw rings on the wet road.

## 0.36.0 – 2026-12-23

- **Tempo:** Type the beats per minute if you know them, next to the Tap tempo button. After tapping, the field shows the result, so you can correct it.

## 0.35.1 – 2026-12-23

- **Faster updates:** After an update the browser loads only what changed, about 140 kB instead of 970 kB.

## 0.35.0 – 2026-12-23

- **New scene, Mountain Aurora:** Northern lights over snowy mountains, mirrored in a still lake with pines and a lit cabin. The lights brighten and move faster with the music, and the kick runs along their lower edge.
- **New style, Northern Lights:** Green to violet lights over a cold blue night.

## 0.34.0 – 2026-12-23

- **New scene, Space Flight:** Fly along a road of light through neon gates, past tumbling rocks and a ringed planet, toward a glow among coloured clouds and stars. The gates flare with the kick and the flight gets faster with the music.
- **New style, Deep Space:** Violet and teal space with a warm planet.

## 0.33.0 – 2026-12-23

- **Share everything:** The address bar now follows every change, with all text options (style, font, size, glow, colour, position and so on) and the effects. "Copy link" gives a short, readable address, and it looks the same for everyone, whatever text settings they had saved.

## 0.32.2 – 2026-12-23

- **No more flicker:** The picture no longer flashes black or loses sharpness when another window has the focus. In the background it now runs at 30 instead of 15 frames per second, and the film grain stands still while paused.
- **Space bar:** Space pauses and resumes the animation, as P does.
- **Controls:** Even spacing between buttons and labels, and the note about YouTube* and SoundCloud* is always visible right below the buttons.

## 0.32.1 – 2026-12-23

- **Text:** All lines show up when you add a second or third one while typing (they were cut off before), and text that is moved to the side or up stays inside the picture.
- **Wide pictures:** Headers and other very wide pictures are cropped instead of stretched sideways.
- **Cyber Noir:** The rain falls from the sky down to the street, not only just above the road.
- **Pause:** The box with the current track no longer covers the "Pause animation" button; it now sits beside the controls. The shortcuts (P, H, F, T) also work right after you moved a slider.
- **Scene list:** It always names the scene on screen, also when a style changes it.

## 0.32.0 – 2026-12-23

- **Desktop wallpaper:** Started inside Wallpaper Engine, or opened with \`?audio=desktop\` in Lively, the picture follows the sound of your whole computer without any click or permission. Setup notes are in \`docs/DESKTOP.md\`.

## 0.31.0 – 2026-12-23

- **Calm motion:** If your system asks for less motion, the picture now drifts slowly instead of standing still, and the music no longer makes it pulse or flash. You can switch between "Full" and "Calm" under Playback (or with \`?motion=calm\`), and the Pause button still freezes it.

## 0.30.0 – 2026-12-23

- **Longer videos:** Pick how long the video should be (5, 10, 20, 30 or 60 seconds) before you record it.

## 0.29.0 – 2026-12-23

- **Share your picture:** Under Style, "Copy look" copies what you see (scene, colours, parts, effects and text style) as a style you can paste into \`?look=\` or keep, and "Copy link" copies an address that shows the same picture, with its text.

## 0.28.0 – 2026-12-23

- **In time with the music:** Once the beat is steady (or tapped in), the camera rocks with it in every scene, the neon signs flare on each beat and the red beacons on the towers blink in time. Without a steady beat everything calms down again.

## 0.27.0 – 2026-12-23

- **Tap tempo:** Tap the new button (or press \`T\`) in the beat of the music to set the tempo yourself. It helps with music the automatic beat detection cannot follow, and it keeps going when nothing is playing. "Auto" goes back to listening.
- **Audio link:** \`?audio=mic\`, \`file\`, \`tab\`, \`youtube\` or \`soundcloud\` opens that audio source, so a bookmark is one click from the music.

## 0.26.1 – 2026-12-23

- **Neon signs:** Signs have rounded corners, a dark backing plate and lines of lettering, and no two read alike.
- **Beach:** The sand has wind ripples that fade out toward the horizon.
- **Mountains:** The low-poly mountains catch a little light on their faces, so their shapes read even where they are dark.

## 0.26.0 – 2026-12-23

- **Styles:** A style can now recolour the neon signs, the lit windows, the sea and the rain, not only the sky and the grid. Skyline Sunset has a warm city, Miami Sunset a teal sea with a pink horizon, and Cyber Noir only magenta and cyan lights.

## 0.25.0 – 2026-12-23

- **Outrun Poster:** A dark sports car drives ahead of you on the road, with tail lights that flare on the beat, and the whole picture looks like an old folded poster: faded colours, paper fibres, a crease down the middle and a few specks of dust.
- **Styles:** Effects have a new "paper" amount, and styles can use it (\`"paper"\` in a look's \`post.tweak\`); the car is a new extra (\`"car"\`).

## 0.24.0 – 2026-12-23

- **Terminal:** The style now looks like a vector display on a curved tube: the picture bends at the edges and the corners go dark, the sun is an outline with lines instead of a filled disc, and the floor is thin sharp lines.
- **Styles:** Effects have a new "curvature" amount, and styles can use it (\`"curvature"\` in a look's \`post.tweak\`).

## 0.23.0 – 2026-12-23

- **Cyber Noir:** It rains on the wet street: thin streaks of light fall and lean toward the car as it drives, and the treble makes the rain a little heavier.

## 0.22.0 – 2026-12-23

- **Vaporwave:** The style now has a pink and mint checkerboard floor and marble columns along the road, some of them broken. Styles can switch on extras like these (\`"extras": ["checkerboard", "columns"]\` in a look).

## 0.21.0 – 2026-12-23

- **Install:** The studio can be installed as an app (an "Install app" button in the panel, or Share, then Add to Home Screen on iPhone and iPad). It has its own window, starts without a network after the first visit, and offers a "Reload" when a new version is ready.

## 0.20.1 – 2026-12-23

- **Glow:** On small pictures (a small box on a page, or when the quality drops on a slow device) the glow no longer washes out the whole scene.

## 0.20.0 – 2026-12-23

- **Embed:** The background can now be put on any website as a \`<synthwave-bg>\` element, with the same scenes, styles, seeds and text (\`<synthwave-bg scene="drive" look="cyber-noir" text="Hello"></synthwave-bg>\`). It pauses when it is out of view, and can follow the sound of a player on the page.

## 0.19.0 – 2026-12-23

- **Background:** \`?scene=\` opens a scene directly (for example \`?scene=drive\` or \`?scene=neon-beach\`), and the address now always names the scene, style and seed on screen, so it can be copied and used as a background link.
- **Background:** \`F\` switches fullscreen on and off.
- **Background:** If your system asks for reduced motion, the picture starts paused; the Pause button or \`P\` resumes it.
- **Background:** Browsers without WebGL now get a still synthwave picture with a short note instead of an empty page.

## 0.18.0 – 2026-12-23

- **Beat:** The visuals now find the tempo of the music (shown as BPM next to the track name once it is steady) and lock on to it: the sun, the text and the glow pulse on the beat, and keep going through a missed one, instead of reacting to every peak.
- **Beat:** Beats are now found much more reliably: the kick drum is picked out of the bass and judged against the recent level, so quiet and loud music both work.
- **Audio:** The bass, mid and treble levels now cover the same frequencies on every device, attack faster than they fall, and react the same at any frame rate.

## 0.17.0 – 2026-12-23

- **Audio:** The visuals can now follow real music from more places: **Tab / system** shares the sound of any tab or the whole system through the browser (Chrome or Edge; works with the Spotify web player, YouTube and others), and **File** plays an audio file from your computer, by button or by dropping it anywhere on the page.
- **Audio:** YouTube and SoundCloud are marked with a star: they play in their own player and the visuals follow a simulated beat, not the music.
- **Audio:** Cancelling the browser's sharing or microphone dialog no longer stops the source that was playing, and the audio system starts only when you pick a source.

## 0.16.1 – 2026-12-23

- **Neon Sunset:** The palms along the road now drive past with it, growing in out of the haze in the distance, instead of standing still while the road moves. The palms of the Neon Sunset scene stand in a different place for every seed than before.

## 0.16.0 – 2026-12-23

- **Styles:** New Style dropdown with seven looks that change the scene, the colours, which parts are shown, the effects and the text style in one go: Classic, Outrun Poster, Skyline Sunset, Miami Sunset, Cyber Noir, Vaporwave and Terminal. "Surprise me" picks a random style with a new seed.
- **Share:** The address always names the style and the seed on screen (\`?look=\` and \`?seed=\`), so you can copy it to get the same picture. A style can also be given as JSON in \`?look=\`.
- **Effects:** The post-processing dropdown is now called Effects, to tell it from the new Style.
- **Layouts:** Every seed now makes a different picture than before, because the parts a style can switch off (sky, sparkles, palms and so on) now have their own random numbers, so switching one off does not move the rest.

## 0.15.0 – 2026-12-23

- **Playback:** New Playback panel: pause the animation with a button or the \`P\` key (the picture stays up and still follows edits and resizing), and choose what happens when you work in another window: slow down to 15 fps (the default, so it no longer stutters while you do something else), pause, or keep running.

## 0.14.0 – 2026-12-23

- **Palms:** Real palm trees in Neon Sunset and Neon Beach: tapering trunks with rings, feather fronds with hundreds of leaflets (some hanging down), and a cluster of coconuts.
- **Neon Beach:** The pier has cross beams, rail posts and a shelter with a pyramid roof at its end, and tufts of dune grass grow on the sand.
- **City scenes:** Buildings have air-conditioning blocks and lift housings on their roofs and three kinds of facade: separate windows, bands of glass and tall slits. The street lamps in City Drive have tapering posts, bases and arched arms. Every seed makes a different city than before.

## 0.13.1 – 2026-12-23

- **Controls:** The control panel no longer runs into its right edge: the panels, selects and sliders have the same space on the right as on the left, and the three audio source tabs fit inside their panel.

## 0.13.0 – 2026-12-23

- **City Drive:** Rebuilt as a night drive down a wet street between lit towers, toward a low sun: lane markings and pavement, street lamps in amber and cyan with glowing heads and pools of light, the buildings and the lamps mirrored in the wet road, a glittering column of sun on the asphalt, streaks of light that stretch with your speed, and neon signs on the walls. The buildings fade into the haze with distance. The bass makes you drive faster and the windows brighter; the mids make the signs glow.
- **City scenes:** The windows of the towers no longer speckle, and distant windows blend into a soft glow instead of shimmering.

## 0.12.0 – 2026-12-23

- **City Skyline Night:** Rebuilt as a city across the bay at dusk: several rows of towers with stepped tops and masts, fading into the haze, windows in warm, cool and pink light that flicker on and off, neon signs, blinking red aircraft lights, the sun going down behind the low skyline, and everything mirrored in the water. Windows brighten with the bass and signs with the mids.

## 0.11.0 – 2026-12-23

- **Save:** New Save panel: save the picture as a PNG at Full HD, 4K, story (1080×1920), square or header (1500×500) size, or at your window's size, and record a 10-second WebM video. The file name carries the seed, so you can recreate the picture.
- **Text:** Drag the text with the mouse or a finger to place it anywhere; the Move sliders follow.

## 0.10.0 – 2026-12-23

- **Text:** Two new styles (Outline and Hologram), four fonts (Orbitron, Audiowide, Monoton, VT323), a colour slider, line spacing, and three positions (sky, centre, low) with sliders to move the text. Pick an animation: pulse with the music, static, flicker like a neon tube, or a shimmer that sweeps across. Chrome text now has a star flare.
- **Fonts:** All fonts now come with the app instead of being loaded from Google.

## 0.9.0 – 2026-12-23

- **Neon Beach:** Rebuilt as a moonlit beach: a big moon over a starry sky, a glittering sea with foam along a wavy shoreline, a pier with glowing neon lamps that reflect in the water, and palm silhouettes. The lamps and the shoreline pulse with the music.

## 0.8.0 – 2026-12-23

- **Text:** Type your own text (up to three lines) into the picture and watch it update as you type. Pick a Chrome, Neon or Sunset style, and change its size and glow. The text glows with the scene and pulses a little with the music, and your text is remembered. Add \`?text=Neon|Nights\` to the address to set it there (\`|\` starts a new line).
- **Controls:** Press \`H\` to hide or show all controls, or add \`?ui=0\` to start without them.

## 0.7.0 – 2026-12-23

- **Neon Sunset:** Palm trees with a neon rim light now frame the road, a faint nebula and thin constellations fill the sky, and the sun reflects on the road.

## 0.6.0 – 2026-12-23

- **New scene:** Neon Sunset, a striped sun over a starry sky with sparkles, two glowing wireframe mountain ranges and a neon grid road. The sun pulses with the bass and the road speeds up with the music. It is now the scene you see first.
- **Seeds:** The mountains, sparkles and stars of Neon Sunset follow the seed too, so \`?seed=\` brings back the same sunset.

## 0.5.1 – 2026-12-23

- **Performance:** Fixed the picture shrinking into a corner when the resolution was lowered on a slow device.

## 0.5.0 – 2026-12-23

- **Seeds:** Every load now builds its scenes from a seed, so the buildings, palms and stars are laid out differently each time. Add \`?seed=anything\` to the address to get the same scene again, for example to share it.

## 0.4.0 – 2026-12-23

- **Performance:** The animation pauses while the tab is hidden or the page is scrolled out of view. The resolution now adapts to how fast your device is. Add \`?quality=low\` for a low-power mode (30 fps, lower resolution, no retro effects) or \`?quality=high\` to keep full resolution.

## 0.3.0 – 2026-12-23

- **Looks:** New "Look" dropdown with Clean, Subtle and Retro: tone mapping, glow, colour fringing at the edges, scanlines, film grain and a vignette. Subtle is the default. Open the page with \`?post=clean\` for the previous look, or \`?post=retro\` for the strongest one.

## 0.2.0 – 2026-12-23

- **Rendering:** Uses WebGPU where your browser supports it and falls back to WebGL 2 otherwise. The scenes look the same. Add \`?renderer=webgl\` to the address to force the fallback.

## 0.1.0 – 2026-12-23

- **Version:** The version now shows in the bottom-right corner. Click it to open this changelog.

## 2026-11-27

- **Scenes:** First prototype with three scenes: City Skyline Night, Neon Beach and City Drive.
- **Audio:** Microphone input drives the visuals; YouTube and SoundCloud embeds play in the panel.
`,g=/^## (?:(\d+\.\d+\.\d+) [–-] )?(\d{4}-\d{2}-\d{2})$/;function _(e){let t=[];for(let n of e.replace(/<!--[\s\S]*?-->/g,``).split(`
`)){let e=n.trim();if(!e||e.startsWith(`# `))continue;let r=t.at(-1),i=g.exec(e);if(i){let[,e,n=``]=i;t.push({...e?{version:e}:{},date:n,changes:[]})}else if(r&&e.startsWith(`- `))r.changes.push(e.slice(2));else throw Error(`CHANGELOG.md: unexpected line "${e}"`)}return t}function v(e){let[,t,n=``]=/^\*\*(.+?)\*\* ?(.*)$/.exec(e)??[];return t?{topic:t,rest:n}:{rest:e}}function y(){e(s(`What's new`),_(h).flatMap(e=>[n(e.version?`${e.version} · ${e.date}`:e.date),i(e.changes.map(v))]))}function b(e,t){let n=document.createElement(`a`);return n.href=t,n.target=`_blank`,n.rel=`noopener noreferrer`,n.textContent=e,n.addEventListener(`click`,n=>{d()&&(n.preventDefault(),u(()=>import(`./PhoneDialog-Btf6Z_ho.js`).then(n=>n.openLinkOnPhone(e,t)),__vite__mapDeps([0,1,2]),import.meta.url))}),n}var x=({heading:e,entries:t})=>[n(e),i(t.map(({topic:e,rest:t})=>({topic:e,rest:t.map(e=>typeof e==`string`?e:b(e.text,e.href))})))];function S(d,h){let g=document.createElement(`div`);g.className=`app-dialog__action off-tv`,g.append(o(s(`Take looks and settings along`),()=>{u(()=>import(`./BackupDialog-B4WTLh6d.js`).then(e=>e.openBackup()),__vite__mapDeps([3,4,5,2,6]),import.meta.url)}));let _=document.createElement(`div`);_.className=`app-dialog__action off-car`,_.append(o(s(`Report a problem`),()=>{u(()=>import(`./ProblemDialog-DR4SiDkX.js`).then(e=>e.openProblem(h())),__vite__mapDeps([7,2,1,8]),import.meta.url)}));let v=document.createElement(`span`);v.className=`ui-hint app-dialog__status`,v.setAttribute(`role`,`status`);let S=document.createElement(`div`);S.className=`app-dialog__action`,S.append(o(s(`Delete saved settings and looks`),()=>{v.textContent=l(localStorage)>0?s(`Deleted.`):s(`Nothing was saved.`),window.dispatchEvent(new Event(c))}),v);let C=p([`Language (Sprache)`,f([[``,s(`Like the device`)],[`en`,`English`],[`de`,`Deutsch`]],localStorage.getItem(`synthwave-bg:language`)??``,e=>{localStorage.setItem(a,e);let t=new URL(window.location.href);t.searchParams.delete(r),window.location.replace(t)})]),[w=[],T=[],E=[]]=m().map(x),D=e(`Synthwave Background Studio`,[t(s`Version ${`0.130.0`}. Animated synthwave, outrun and vaporwave backgrounds that react to music. Everything is drawn live on your device.`),C,_,...w,...T,g,S,...E,n(s(`Made with`)),i([{rest:[b(`three.js`,`https://threejs.org`),`, `,b(`uqr`,`https://github.com/unjs/uqr`),s(` (both MIT license) and the fonts Orbitron, Audiowide, Monoton and VT323 (SIL Open Font License), all served from here.`)]}])],[o(s(`Set up again`),()=>{D.close(),d()}),o(s(`What's new`),()=>{D.close(),y()})])}export{S as openAbout};