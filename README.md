# Sentinel Spotter

**A hands-free rep counter and workout log for phones, tablets and webcams.** Formerly GymOS · v5.2

[Open Spotter](https://jameskeithharwood.com/gymos/) · [Watch the 40-second demo](https://jameskeithharwood.com/gymos/?demo) · [Print all 16 station labels](https://jameskeithharwood.com/gymos/docs/Spotter-Station-Labels.pdf) · [Developer guide](#developer-guide)

Spotter began with a friend who wanted to concentrate on lifting. Counting reps, watching a rest clock and trying to remember the last set kept getting in the way. The idea was simple. Put the phone somewhere stable, move into view and let it do the counting out loud.

Use the camera for a single exercise, follow a saved routine, or log sets by hand. You can switch between camera and manual entry from one exercise to the next. No account or wearable is required.

<p>
  <img src="docs/home.png" width="195" alt="Home with routine builder and searchable exercises">
  <img src="docs/setup.png" width="195" alt="Squat setup with camera check, targets and manual logging">
  <img src="docs/live.png" width="195" alt="Simulated curl set showing the rep count and slowing lift speed">
  <img src="docs/routine.png" width="195" alt="A saved routine with three exercises and adjustable targets">
</p>

**Spotter cannot catch a weight or determine whether a lift is safe.** Use appropriate human spotting and safety equipment. Camera readings can be wrong. You decide when to stop, regardless of the count or voice cue.

## Start here

| What you want to do | Where to go |
| --- | --- |
| See what the app does | Open the [demo](https://jameskeithharwood.com/gymos/?demo). A simulated lifter curls, one side falls short and the lifting phase slows. The demo needs no camera and saves no workout. |
| Try it on your own device | Open [Dumbbell curl](https://jameskeithharwood.com/gymos/?ex=curl) and tap **Check camera position**. Try the movement with empty hands first. |
| Record a workout without filming | Choose a lift and tap **Log without camera**. |
| Follow a list of exercises | Tap **Create routine** or open **My routines**. |
| See past results | Use the bar chart at the top of Home. The sliders beside it open Settings. |

### Your first set

1. **Pick an exercise.** Search by lift or muscle group. On the first visit, choose **Skip** to go straight to the library.
2. **Check the numbers.** Tap a number to type or use the plus and minus buttons. Weight starts at zero on a new lift. Enter the load you actually use. Set units in Settings. Past workouts can supply a starting value, which you can change.
3. **Set the camera.** Tap **Check camera position** and allow camera access. The first load needs internet for the tracking software and model. In preview, try the whole movement without counting. Read the prompts or listen for a framing adjustment.
4. **Start when ready.** Tap **Arm countdown** and get in position. The three-second countdown starts when the required joints are visible inside the guide. Moving out of frame resets it. Once you know your camera position, **Start with camera** goes directly to this automatic check.
5. **Teach Spotter your range.** For a new exercise, two slow practice repetitions establish your movement range. These do not count toward the set. **Skip** uses the standard range. Choose **Re-learn** after changing your position or equipment.
6. **Listen for the set to start.** Complete a movement and return to the starting position. Spotter counts out loud. It keeps counting past the target if you continue. Tap **End set** when ready or leave auto-end enabled to let the app detect rest.
7. **Rest and review.** Add 30 seconds or skip the rest period. At the end of the exercise, review each set, share a result image if you choose and continue to the next lift or return home.

### Get the camera in the right place

Use a stable support outside the movement area. Check the facility’s rules before opening a camera and keep other people out of view. Start about 6–8 feet away, then follow the setup tip for the particular lift. Make sure you can see the joints at **both ends** of the motion.

| Exercise | Camera placement | Keep in view |
| --- | --- | --- |
| Dumbbell curl, hammer curl, shoulder press, lat pulldown | Face the camera. Allow extra space overhead for presses and pulldowns. | Both shoulders, elbows and wrists |
| Lateral raise | Face the camera and leave room to each side. | Both hips, shoulders and elbows |
| Pec deck fly | Face the camera at chest height. | Both shoulders and wrists, including when spread apart |
| Bench press, incline press, push-up, seated cable row, tricep pushdown | Side view near the height of the movement. Lower the camera for push-ups. | Near shoulder, elbow and wrist |
| Squat, leg extension, seated leg curl | Side view at hip or seat height. | Near hip, knee and ankle |
| Deadlift, Romanian deadlift | Side view around hip height. | Near shoulder, hip and knee |

**Using a laptop or USB webcam?** Plug it in before opening preview. After permission is granted, choose a camera from the list above the feed or beside it on a wide screen. **Mirror** flips the preview and skeleton together. The entire feed fits on screen, so black space around a wide image is normal. Switching cameras returns to preview and stops the countdown.

**What the guide means.** The dots next to joint names indicate visibility. Yellow framing indicates a missing joint or one too close to an edge. A green guide means the tracked points fit in the current frame. It cannot confirm that your technique or the camera angle is correct. Check the full motion in preview.

### Use your voice or the buttons

Spoken coaching and voice commands are separate. Spotter can speak with the microphone off. **Voice commands** are opt-in for new installations. Existing preferences carry forward. Enable them in setup or Settings if your browser supports speech recognition.

| Say | When |
| --- | --- |
| “Pause” or “resume” | During a set or while paused |
| “End set” | During a set |
| “More time” or “skip” | During rest, to add 30 seconds or start the next set |
| “End workout” | During a set, pause or rest, to finish this exercise |

Spotter ignores commands while its own voice is playing. Wait for a gap before speaking. Browser support, connectivity and background noise affect recognition. Use the buttons if commands are unreliable.

### Log without a camera

Set the weight and number of sets first. Tap **Log without camera**, enter the completed reps for each set and leave unattempted sets blank. Tap **Save sets**. The log keeps the reps and weight, marks the entry as manual and advances the routine. Speed, symmetry and progression suggestions require camera data. Manual entry does not start the camera, microphone or automatic rest timer.

## Routines, coaches and gyms

A routine is an ordered list of up to 16 exercises. For example, put dumbbell curls, push-ups and lat pulldowns in a routine called *Upper body*. The same routine can work at home or in a facility that allows it.

1. Choose **Create routine**, enter a name and optionally add a gym or coach name.
2. Choose **Add exercise** for each station. Set the sets, target reps and rest in seconds. Use the arrows to change the order.
3. Save and open the first exercise. Choose your own weight at each station. The next exercise appears after you save the current one.
4. To stop between stations, choose **Home**. Resume from the home card or **My routines**. Progress is saved after each exercise. Refreshing mid-set loses the unfinished exercise.
5. Review the total sets and reps after the last station. **Start again** begins a fresh run. Editing a routine resets its progress after confirmation. Previously saved exercise history stays intact.

### Three ways to share

| Choice | What the recipient gets |
| --- | --- |
| **Machine sticker** | An exercise link only. The lifter uses their own settings and history. Choose a lift, then **Make a QR code**. |
| **Exact plan** | An exercise with sets, reps, rest and, for weighted exercises, the weight and units. Opening this link can set the recipient’s preferred units. Review the numbers before sharing. |
| **Share link or print QR** inside a routine | The routine name, optional gym or coach name, order and targets. The recipient previews the routine before saving a separate local copy. Personal weights, results and calibration stay out of the link. |

A link can be sent by text. A facility can also display one routine code at the front desk. Equipment labels from other apps open their own destinations. Spotter needs its own link.

[**Download the two-page station label sheet**](docs/Spotter-Station-Labels.pdf) for all 16 lifts. Print at actual size on US Letter, cut along the dotted lines and test the scan. Get permission before posting anything. Keep equipment instructions, existing codes and warnings visible. Commercial deployment requires a license.

## Read your results

- **Count.** A rep starts at one end of the calibrated range, reaches the far end and returns. On a squat this means returning to standing. Partial attempts are flagged separately. A missed count can also mean a joint was hidden.
- **Speed bars.** Taller bars mean faster lifting within that set. Spotter estimates relative speed by timing the middle 60% of the lifting motion. It does not measure a barbell’s physical speed in meters per second.
- **Slowdown.** Standard alerts start at 30% and 45% below the fastest rep. Early alerts use 20% and 35%. These are coaching thresholds. They cannot tell you exactly how many reps you have left.
- **Side gap.** Where both sides are measured separately, differences in range can produce a cue. Check camera alignment and obstructions before interpreting a gap. A pec fly uses hand spacing and cannot isolate a lagging arm.
- **Next time.** A weighted camera session can suggest an increase when all planned sets hit target without a recorded grind, stall or failure. Stopping early holds the load. Two difficult sessions at the same weight may suggest a reduction. Suggestions are optional.
- **History.** Select a lift to see recent sessions. After two entries the chart shows up to 20 sessions in the selected unit, or total reps for push-ups. The download button exports one CSV row per set. Volume is logged weight × total reps, rounded. Use a consistent convention for dumbbells.

## Privacy, installation and troubleshooting

Camera frames are processed in the browser by MediaPipe. Spotter does not record or upload them. It downloads fonts, the tracking library and model, and a QR generator when needed. Your browser’s speech service may send microphone audio online. Leave voice commands off if you prefer to avoid that. Links and shared result images can be forwarded by whoever receives them.

History, settings, learned ranges and routines live in this browser on this device. There is no cloud account or automatic transfer between phone and laptop. The newest 600 exercise sessions are kept. Export history before clearing browser data. CSV is a readable record, not a full restore file.

Use the browser’s **Install** or **Add to Home Screen** option if available. On HTTPS the app caches its main files. Try the camera and any QR tools online before relying on them offline. Each tracking model needs its own download. Browsers can evict cached assets. Manual logging works with the cached app shell.

| Problem | Try this |
| --- | --- |
| Camera unavailable | Open the HTTPS link in a full browser. Check camera permission, close other apps using it and reconnect the webcam. Use manual logging if necessary. |
| A joint stays gray | Improve lighting, remove an obstruction or move the camera back. Check the exercise’s front or side view. |
| The count looks wrong | Use **Re-learn**, then try two slow movements with all required joints visible. Try **Accurate** in Settings if the device can sustain it. |
| No sound | Check device volume and **Spoken coaching**. The microphone toggle only controls listening. |
| Different history on another device | Check the browser, profile and site address. Data is local to each origin and browser profile. |
| Old interface after an update | Reopen the app online and refresh. Avoid clearing site data if you want to keep local history. |

## Purpose, funding and vision

The goal is to give lifters more attention for the movement itself. Someone with a phone at home should be able to start for free. Someone in a busy gym should still have a useful workout log when a camera is impractical.

We welcome feedback from individual lifters, coaches and facility operators. A useful pilot would compare a trainer sending a routine link with a gym offering printed station labels. We want to learn how long setup takes, how often counts need correcting and whether lifters come back for the next workout. That feedback can guide future investment in equipment support and coaching tools.

For development support, commercial licensing or a pilot, [contact James Keith Harwood II](https://www.jameskeithharwood.com). No subscription or payment system is built into this release. See [license.md](license.md) for the terms.

---

## Developer guide

This is a static browser app with no build step or application server. The GitHub repository and older URLs keep the name `gymos` so existing links and saved data continue to work.

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Screens, permissions, camera lifecycle, frame processing, speech, rest timer, summaries, history, QR rendering and boot links |
| [engine.js](engine.js) | Exercise definitions, landmark measurements, filtering, calibration, rep state, coaching thresholds, progression and synthetic lifters. Runs in Node without the DOM. |
| [routines.js](routines.js) | Routine editor, validated link format, local progress, next exercise and totals |
| [training.css](training.css), [plates.svg](plates.svg) | Training screens, camera layouts and print rules layered on the original page styles |
| [sw.js](sw.js), [manifest.json](manifest.json) | Installable shell, update strategy and separate dependency cache |
| [tests](tests/) | Engine tests and browser workflows with a simulated camera |

### How a frame becomes a rep

1. A camera action requests video. The browser loads the selected MediaPipe model, trying GPU first and CPU as a fallback. Only one pose is tracked.
2. The positioning screen checks visibility and a 4.5% frame margin around required landmarks. The canvas and video use the same scale, centering and mirror state. Preview can run indefinitely. Armed mode needs three seconds of good framing.
3. The engine prefers world landmarks, falling back to aspect-corrected image coordinates. It measures a joint angle or hand span relative to shoulder width. A One Euro filter smooths the signal. Side views follow the better visible side.
4. Calibration maps the movement to progress from 0 to 1. Crossing the 80% threshold and returning inside 20% completes a repetition. The exercise schema specifies whether the lifting phase occurs on the way out or back.
5. The engine emits events. The page updates the counter, speed strip and speech queue. Finishing an exercise creates one session. The manual path bypasses pose estimation and saves entered counts without inventing measurements.

### Data and links

- The existing local storage key is `gymos.v5`. Settings, per-lift plans, calibration and sessions remain in place. The `routines` list is initialized when missing. Each routine has a name, optional byline, ordered steps and per-run results in `done`.
- Exercise IDs are durable public identifiers. A sticker uses `?ex=curl`. An exact plan can use `?ex=curl&s=2&r=8&w=20&u=lb&rest=60`. Older long parameters and `exercise=dumbbell-curl` still work.
- A routine uses `#r1=` followed by URL-safe base64 of UTF-8 JSON. The payload is an array containing the name, byline and rows of `[exerciseId, sets, reps, restSeconds]`. The fragment is readable and editable by the recipient. Treat names as unverified. Changing a saved template does not update copies already sent.
- Keep the app cache version in [sw.js](sw.js) in step with release changes. Add new runtime files to the shell. Preserve the library cache when pinned dependencies have not changed. Test a returning visitor as well as a fresh install.

### Run locally

From the repository root, start the static server in one terminal.

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8765/). Camera access needs a secure context. A phone reaching a laptop over an ordinary HTTP LAN address may not offer camera access. Test phones over HTTPS.

In another terminal, run the engine suite and browser workflows.

```bash
node tests/engine.test.js
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node tests/ui-flow.mjs
node tests/ui-training.mjs
node tests/ui-walkthrough.mjs
node tests/ui-offline.mjs
```

The browser tests accept `CHROME_BIN` for an installed Chromium executable. Use the local server for the offline test. The camera tests need the model and libraries to be reachable. Screenshots go in the ignored `shots/` directory.

| Test | What it checks |
| --- | --- |
| Engine | 30 cases covering all 16 movements, partials, calibration, progression and tracking loss |
| Flow | Legacy link, real model initialization, injected pose frames, calibration, two sets, rest, history and reload |
| Training | Routine editor, three sharing modes, manual logging, resume, link preview, framing hints, countdown reset and camera release |
| Walkthrough | Intro, simulated demo, summary, setup, QR, camera, settings and history |
| Offline | Isolated archive storage, preservation of unrelated caches, old settings and calibration, offline exercise links and manual saves |

### Real-device release check

Use an unloaded movement. Try the front and rear phone cameras, then a laptop or external webcam. Confirm you can see the full movement. Raise a wrist beyond the guide to interrupt the countdown, then return to view. Compare five deliberate reps with the spoken count. Check that leaving preview releases the camera. Test speech separately, then scan a physical label on another phone. Record device, browser, camera, exercise and expected versus observed behavior in the test notes. Simulated poses cannot establish real-world accuracy.

### Version archive

| Version | Change |
| --- | --- |
| [v5.2](https://jameskeithharwood.com/gymos/) · December 2026 | Camera preview and framing, webcam choice, routines, manual logging, search and printable labels |
| [v5.1](https://jameskeithharwood.com/gymos/legacy/v5.1/) · October 2026 | Sentinel Spotter rename. The runnable archive uses separate storage and skips service worker registration. [Original revision](https://github.com/jkh2/gymos/tree/4cb4c2608533f727b8754c7ea1a9e100c4f16a5b) |
| [v5](https://github.com/jkh2/gymos/tree/1dc737773c483fac2b5204fbff8506e40b894f79) | Hands-free rebuild with 16 lifts, calibration, voice, speed cues and history |
| [v4](https://jameskeithharwood.com/gymos/legacy/v4.html) | Seven exercises and a schema-based picker |
| [v3](https://jameskeithharwood.com/gymos/legacy/v3.html) | Curl counter, voice commands and rest timer |

## Credits

Created by **James Keith Harwood II · Sentinel AI Systems · Antonito, Colorado**
Built in partnership with Claude (Anthropic), with Astra (OpenAI) collaborating on v5.2. Pose estimation by Google MediaPipe. QR generation by Kazuhiko Arase’s qrcode-generator.

Copyright © 2026 James Keith Harwood II, Sentinel AI Systems. All rights reserved. Personal, noncommercial evaluation is permitted under the [project license](license.md). Commercial use and redistribution require permission.
