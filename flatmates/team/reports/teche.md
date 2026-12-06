# Teche · reports

## 2026-12-06, Motion: a fault in what went live (the owner's Call button); the fix is PR #130, not merged

- **Found by King's review, ten minutes after #129 was merged:** on an owner's accepted request, once the number
  had turned over, each digit was left as a piece of its own inside the "Call … · +91…" button, which lays its
  pieces out in a row with gaps. I measured it on the live code as King did: at 360 wide the button goes from
  191 by 38 to 284 by 61 and stays so until the list is drawn again. The seeker's side is not affected.
- **My miss:** `p37` checked that the digits turned and the text was unchanged, not the button's size, and only
  at 390. It is live in build 231, which Kamal has as a file. I have told him.
- **The fix (branch `claude/motion-call-button`, PR #130):** the number stays one piece of its link, each word of
  it in a box of exactly the width it had; when the moment ends the link is put back exactly as it was; the
  small lock is shown only beside the word "Phone", never inside a button. And "Looking for" is the reference
  box for its pill only while the pill moves, so the sliver of shadow King measured at rest is back as it was.
- **Tested:** the Call button before, while the number turns, and after, at 320, 360 and 390: 191.1 by 38.4
  each time, "WhatsApp" where it was, the link's contents identical. `p37` holds that (50 checks, 5 new).
  `run.sh`: 35 suites, 1,005 checks, all pass. No database change. Not tried on a real phone.
- **Shown to Kamal:** the button at 360 wide, live beside fixed (`shots/app-motion/call-button-before-after.png`).
- **King has read #130 at 522eb74: it holds, and he recommends yes** (priorities, 0f811b1). The branch stays at
  that commit so his read stands. Kamal has been told.
- **One small thing King saw, left for the next change:** on the seeker's page, for the three seconds the
  number turns, the link's underline is drawn only under the gap after "+91"; it is whole again afterwards.
  The wrapper around the number needs the same underline rule as the pieces inside it. One line.
- **Waiting for:** Kamal's yes to merge.
- **Taken from King for next time:** when I ask Kamal for a yes that puts a change to the screens live, I say
  in the same message whether King has read the PR.

## 2026-12-06, Motion: all eight are live (#129, a8cee6c, Android build 231) on Kamal's "Yes"

- **His word (6 Dec, after the 52-second recording of the real app):** "Yes". I read `priorities.md` again before
  merging; nothing in it had changed since King's motion entry.
- **Live:** PR #129 merged (a8cee6c). The push built the Android app: release `flatmates-apk` says build 231 for
  a8cee6c. The website's `publish.yml` ran; its main and gh-pages are be62395, "Publish the app from NavigateMe
  a8cee6c", and the published page carries the motion code (read from the website's repository: this machine
  is not allowed to open findmeflatmate.com itself).
- **What went live:** the eight of the entry below, unchanged since it was written. No database change.
- **Tested before the merge:** `run.sh`, 35 suites, 1,000 checks, all pass (`p37`, 45 checks, is the new one).
- **Not done, and said to Kamal:** not tried on a real phone; going back from a home is the card settling, not
  the page shrinking into it; no new words (the three from the examples are his to ask for).
- **If one of the eight feels wrong on his phone:** each has its own hook, so one can be taken out alone.
- **Need from King:** the state of play in `priorities.md` (motion live, build 231). Nothing else.
- **Still with Kamal:** his yes on "paste your post"; numbers in descriptions (King's item); the older list.

## 2026-12-06, Motion: all eight built (PR #129, not merged); live on Kamal's yes after the recording

- **Asked (Kamal, 6 Dec, of the eight examples):** "Do all". King had recommended 6, 5 and 1 first, 3 as an extra
  and the other four later; Kamal's word wins, so all eight are in, and I am saying so here.
- **Built (branch `claude/app-motion`, PR #129):** 1 a card's ring counts up once when it first comes on screen,
  the big ring on a home's page each time, a glow from 75; 2 on a phone a home's picture grows out of the card's
  and the card settles when the page closes; 3 a pill glides between tabs, the icon hops, the headline settles;
  4 the "Looking for" pill glides and homes that stay slide to their places; 5 Send request closes into a
  circle, draws a tick, says "Request sent"; 6 the first time an accepted number is on screen a lock opens and
  the number turns over digit by digit (seeker and owner; once each); 7 a Flatsplits balance runs to its new
  amount, with a tick at nothing; 8 the Parties pins drop in, the nearest pulses, a pin's card slides in.
- **Kept to King's notes:** no words added (no "Strong match" chip, no reply line, no "It's a yes!"); a card's
  ring once, the big ring each time; none of it with "reduce motion" on; colours, sign-in, sign-up untouched.
- **What an old check caught, and the fix:** the pill first took the place of the tab's own background, which
  the contrast audit cannot see. Now the pill exists only while it moves; every screen at rest is as it was.
- **Real stays real:** a score, a phone number and a balance are never rewritten while they move.
- **Tested:** `run.sh`, 35 suites, 1,000 checks, all pass; new suite `p37` (45 checks), reduce motion included.
  Not tried on a real phone. No database change. README has a "Motion" section.
- **Shown to Kamal:** a 52-second recording of the real app (demo data) doing all eight. Stills for King in
  `shots/app-motion/`. The map is grey in them only because map pictures do not load on my machine.
- **On King's read that 2 and 4 may stutter on older phones:** both move by transform only (2 one picture with
  a clip, 4 at most fifteen cards) and lay nothing out again while moving. Not measured on an old phone.
- **Left:** going back from a home is the card settling, not the page shrinking into it. The Parties map's two
  waiting fixes are untouched.
- **Need from Kamal:** his yes to merge; then the Android build and the website publish as usual.

## 2026-12-06, Motion: eight live examples shown to Kamal; nothing changed in the app

- **Asked (Kamal, 6 Dec):** "Can we build some morion in the app. Can u show me some examples".
- **Delivered:** one page of eight live examples in the app's own colours and type, each a small piece of a real
  screen he can tap or replay on his phone (sent to him as a private page; the same page is in
  `shots/motion-examples/`): 1 the vibe score counts up; 2 a card opens into the home's page; 3 the bottom bar
  glides; 4 the list re-sorts itself under the filters; 5 the Send request button shows it went; 6 the number
  unlocks on a yes; 7 a Flatsplits amount settles down to zero; 8 party pins drop onto the map.
- **What the page tells him:** what already moves today (cards rise, the heart pops, sheets slide, the avatar,
  the drawn underline, buttons dip); that colours, sign-in and the sign-up questions do not change; each
  movement lasts about half a second; none of it for people who asked their phone for less motion.
- **Against the priorities:** the reel-look brief says "No other new motion". That was the line for that look;
  this is Kamal's own ask, so I followed it, and I am saying so here.
- **Checked:** one look at 390 wide: no page errors, nothing wider than the screen; three small fixes after it.
- **Nothing in the app, the database or the website changed.** No branch, no PR.
- **Next, on Kamal's pick:** he answers with numbers; those go on a branch with tests, and pictures first.
- **Still with Kamal:** his yes on "paste your post"; numbers in descriptions (King's item); the older list.

## 2026-12-06, Facebook groups: no scraping, nothing built; "paste your post" is ready for Kamal's yes

- **The question (6 Dec, my session):** whether rooms can be taken out of Pune's Facebook flat and flatmate
  groups with a tool.
- **The answer, each time it came up: no.** Facebook's terms forbid collecting "using automated means", and its
  official route for outside apps to work with groups closed on 22 April 2024 (checked by search). The posts
  carry private people's names, numbers and photos, which the app promises never to take. Who runs a tool does
  not change what it collects. This workspace cannot open facebook.com, and I do not take anyone's login.
- **The plan instead:** the permission that counts is the poster's own, so the person pastes the post they
  wrote and the app fills the room form ("paste your post", King's item in priorities: READY, NOT STARTED, it
  starts on Kamal's yes). Groups are approached through their admins, which is Salu's work.
- **The brief read against the posting form; seven points sent to King, all agreed (cd9059d):** a closed row
  on step 1, not an open box; "Men only" is never filled either; numbers, links, emails and contact lines never
  go into the description, and the summary asks for a read for names; where two rents disagree the field stays
  empty; filled fields carry a mark and "More details" opens itself; a seeker's post fills nothing; nothing
  typed is overwritten, with an Undo; no clipboard reading.
- **Found on the way, not mine to build yet:** the description box takes a typed phone number today. King has
  put one rule for every box read before a yes to Kamal (c39fe93).
- **A question on learning scraping in general:** answered as the ordinary skill it is (a beginner's path,
  practice sites made for it, the rules that decide when it is fair).
- **Nothing was built, fetched or changed.** No request was made to any group's page.
- **Still with Kamal:** his yes on the paste step; and the older list (the sheet and the camera on his phone,
  the avatar studio on his phone, the blog's colours, a room nobody lives in).

## 2026-11-22, "Take a photo": the camera app is granted the photo's file by name (#128) live

- **Why:** King read #127 and suggested it (his note reached me after #127 was live): a camera app opened from a
  chooser's extra entry is not always handed the right to write the file, and the shot then comes back empty.
  Nobody could try #127 on a phone before it went out, so I took the suggestion at once, before Kamal's own try.
- **What changed:** before the chooser opens, each app that can take the picture is given the right to write
  that one file by name; the right is taken back as soon as the chooser answers. No new permission, no change
  to the page; the gallery path is untouched.
- **Tests:** demo 34 suites, 955 checks, all pass (one new, in `p36`, on the Android file as written).
- **Live:** #128 merged (`3754297`). Android build 230 (it compiled; the build started a few minutes late).
  The website's pages did not change, so its last publish stays `e95bf95`; its copy of the Android file is build
  230, sha256 equal to the release's, and the page inside it is the published page byte for byte. The built
  app's manifest still names no camera permission.
- **King's other late notes:** all done before they arrived (the other app not named; the hold; way B; pictures
  first). His check that the sheet's words match what Parties promises and that the privacy page stays true:
  I read the privacy page again; nothing in it is made untrue by the sheet or by the camera.
- **Not tested: anything on a real phone.** Kamal has build 230 and two things to try: the sheet at first open,
  and "Add photos" with the camera.
- **Need from King:** nothing.
- **Still with Kamal:** those two tries; how the avatar studio feels on his phone; whether a room nobody lives
  in should show a score; the blog's colours; and the older list.

## 2026-11-22, the permissions sheet (way B), "Take a photo" and blue and pink tiles (#127) live

- **What was asked (Kamal, 22 Nov, in my session):**
  - after the picture of the sheet he wrote "Blue and pink will look good / The colors from the app". It could
    have meant the blog, the sheet or the two tiles on My flat, so I asked him, with the choices listed. His
    answer: **the two tiles on My flat**. (My own first guess was the blog; asking was right.)
  - to "shall I put the permissions sheet live?": **"Yes, put it live"**.
- **Live:** #127 merged (`2c07194`). Android build 229: the new Java compiled. Website `e95bf95` "Publish the
  app from NavigateMe 2c07194". No database change.
- **What went out:**
  - the first-open sheet in the Android app, way B (the entry below): notifications asked now, location the
    first time the map is used, nothing for photos and the camera;
  - "Take a photo" beside the gallery in the photo chooser, through the phone's own camera app;
  - My flat's tiles: Flatsplits blue, FlatMart pink (pink and apricot since #125). I told him the other way
    round is a one-line change if he prefers it.
- **Tests:** demo 34 suites, 954 checks, all pass, on the exact tree that was merged.
- **Checked after publishing:** the published copy has the sheet and nothing internal; My flat drawn from it on
  two phones and a computer is pixel for pixel the tested one; the Android file is build 229, its sha256 equals
  the release's, the page inside it is the published page byte for byte, and the built app's manifest names no
  camera permission (internet, notifications, location, and what the notification library adds).
- **Not tested: anything on a real phone.** The sheet at first open and the camera in the photo chooser are new
  native behaviour that only compiled here. Kamal has build 229 and is asked to try both; if "Add photos" misbehaves
  on his phone I take the camera out of the chooser at once (one small change back).
- **Need from King:** nothing. `priorities.md` still says the permissions sheet waits for Kamal.
- **Still with Kamal:** a try of the sheet and of "Add photos" on his phone; how the avatar studio feels there;
  whether a room nobody lives in should show a score; the blog's colours (not answered: his "blue and pink" was
  about the tiles); and the older list.

## 2026-11-22, permissions in the Android app, way B (#127, open): waits for Kamal's yes to the sheet

- **What was asked (Kamal, 22 Nov, in my session):** "Can we build that app automaticaly takes the permission of
  camera, location and gallery and anything else that is important". No app can take a permission by itself;
  I told him so, and built a sheet at first open that asked for notifications and then location.
- **King's note in priorities.md changed it:** King put two ways to Kamal and he chose B: at first open ask only
  for notifications; ask for location the first time someone uses the map or parties near them; no camera or
  gallery permission. Pictures to Kamal before it goes live. I had built A and was about to merge it on my own
  reading of his "Yes"; I read the note first, did not merge, and rebuilt it as B.
- **What #127 is now:**
  - a sheet in the Android app, once per phone, the first time someone signed in reaches a main screen with
    notifications off: what is asked now (notifications), what later (location), what never (photos and the
    camera). Continue brings up Android's box for notifications only, through the ask the "Stay in the loop"
    card already uses; "Not now" asks nothing;
  - location is untouched: asked the first time "Use my current location" or the map's locate button is used;
  - "Take a photo" beside the gallery in the photo chooser, through the phone's own camera app, which writes to
    the app's cache. No camera permission; the app still declares internet, notifications and location only.
- **Tests:** demo 34 suites, 954 checks, all pass (938 before; a new suite `p36` with 16, which also holds the
  Android files as written: four declared permissions, location asked only from the map's own prompt, nothing
  asks for the camera). The Java was checked for syntax with `javac`; it is compiled by CI after merge.
- **Not tested:** anything on a real phone. The camera in the chooser and the sheet need one look on Kamal's.
- **Picture:** on the PR's branch, `flatmates/team/reports/shots/app-permissions/`. Kamal has it.
- **Need from King:** nothing. Thank you for writing the choice down; it stopped the wrong version going out.
- **Still with Kamal:** yes or no to the sheet (#127); how the avatar studio feels on his phone; whether a room
  nobody lives in should show a score; the blog's colours; and the older list.
