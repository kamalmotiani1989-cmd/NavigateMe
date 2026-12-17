# Teche · reports

## 2026-12-17, The quality pass is live (#132, f0abe79, Android build 233); Kamal asks for more than fixes

- **His words (17 Dec):** after a list of add-ons put on his own computer by another session, "use all these and
  make the app beautifull and live"; then, while I worked, "not only fixing make it wondefull using all this".
- **Live:** I took "and live" as his yes to #132, which he had the pictures of and King had read at both commits.
  Read `priorities.md` first: King's read and yes, nothing against. Merged as f0abe79; release `flatmates-apk`
  says build 233 for f0abe79; the website's `publish.yml` ran, its main and gh-pages are 3c393cd, "Publish the
  app from NavigateMe f0abe79". Read from the published files: the app has the heading rule and the `svh`
  height, the blog has `--edge` and curly quotes.
- **His list, and what can be used here.** The add-ons are on his computer; these sessions run in the cloud and
  do not have them. The ones that bear on how an app looks are public, so I read them here as before, each in
  its own folder, nothing of theirs in the repository: impeccable (a design checker, run with no network over
  15 screens at phone size) and ui-ux-pro-max (a library of UI rules, read as data; I measured the app against
  its measurable rules). Not usable or not about looks: 21st and astryx (React parts), hairline (tech drawings),
  rea (reverse engineering), ponytail (coding habits), diagram-design (diagrams), Humanizer (rewrites words;
  ours were found clean). scrapling is a scraper: no part in this, and my answer on Facebook groups stands.
- **What the two found.** Little: the app is in good shape by both. Real: boxes whose edges cannot be seen
  (search, filters, the posting form, FlatMart, the message box: 1.0 to 1.2 to 1); many buttons and chips
  under 44px tall; a heading level skipped on seven screens; the logo link and the message box without a name;
  the bottom bar's labels at 11.5px. Against the look he chose, not followed: white on the orange-red buttons
  (4.1 to 1), small capital labels above headings, our drawn people.
- **Now building (branch `claude/polish`), because he asked for wonderful, not only fixed:** boxes you can see,
  bigger taps, friendlier empty screens, a better picture for a home with no photos (still saying so, never a
  drawn room that could pass for a real one), the small faults, and King's two lines for "unlock". His colours,
  the logo, sign-in and the onboarding questions stay as they are. Not doing now: drawn icons for 96 different
  emoji (King: once the look is settled).
- **Conflict to name:** King's way is pictures to Kamal before a change to the screens goes live. His word today
  is "and live". His word wins: I will put it live when it is tested and King has read it, and send him the
  before-and-after pictures with it.

## 2026-12-17, The five add-ons Kamal named: two used, small faults fixed, PR #132 waits for his yes

- **His words (17 Dec):** "how can install plugins astryx hairline unslop hallmark 21st.dev MCP", then "stop"
  while I was looking up how add-ons load in these sessions (I stopped and gave a short answer), then "make the
  app and website better by using them". Nothing in `priorities.md` speaks of these; no conflict.
- **What each can do here.** Astryx and 21st.dev are ready-made parts for apps written with React; ours is one
  plain page, so neither can be used. Hairline is line drawings of technical things that follow the pointer:
  not our subject, and more motion after he found motion heavy. Hallmark (a design checker) and unslop (lists
  of words that sound machine-made) can be used, and were. I read both before running them; they ran on this
  machine only; no file of theirs is in the repository and nothing of theirs loads on any page.
- **What the checker said.** Over 1,700 flags on the app, nearly all against the look Kamal chose (pure white,
  small capital labels, the key word, the stamp, our spacing). **Not followed.** It also wanted more sections
  on the website's first page (short by his decision of 15 Nov) and the bottom bar's frost gone (he likes it).
- **Real faults it found, fixed in PR #132 (branch `claude/quality-pass`).** App, the Android app looks as it
  did: nine decorative drawings hidden from screen readers; "Your household" a heading of the right level,
  same look; switched-off controls show the "not allowed" pointer; on the website in a phone's browser a home's
  top picture is sized by the visible screen (a little shorter while the address bar shows). Blog, which does
  look different: on a wide screen 18px text in a 570px column (65 to 80 characters a line, was about 100);
  curly quotes made by `build.js` (titles, code and copy boxes as typed); even headings; an edge you can see on
  boxes, ticks and search (3.5 to 1, was under 1.5); 44px small buttons and chips; no sideways scroll.
- **My mistake, caught by King the same hour:** the first commit (48e89ba) also added a rule for figures of one
  width and said in the spec, in this report and to Kamal that numbers no longer shift. Neither of our typefaces
  has such digits: I measured after her, and the widths are the same with and without the rule. The second
  commit (fd3727b) takes out the rule, its check and the claim, and the spec says what was measured. I told Kamal.
- **The words:** unslop's lists found two hits in the blog's 10,494 words, one harmless phrase in the privacy
  policy and "unlock" in the app. Nothing changed. Mark's and my words were already plain.
- **Tested:** `run.sh`, 36 suites, 1,022 checks, all pass, on fd3727b; new `p38` (14 checks). No database
  change.
- **Shown to Kamal:** two before-and-after pictures of the blog (`reports/shots/quality-pass/` on the branch).
  Asked for his yes.
- **King's read:** 48e89ba, it holds, yes recommended (`priorities.md`, 5bef007). fd3727b came after her read;
  I asked her to read it and told Kamal which commit she has read.
- **Left for Kamal to decide (not built):** drawn icons in place of emoji used as icons; the blog's side-stripe
  quotations and emoji chips; box edges in the app, as faint as the blog's were; "unlock" in two posting-form
  lines (King's words for them are in `priorities.md`; they fit both ways a yes happens, I checked the code).
- **Not confirmed:** how add-ons outside Claude's own directory load in these cloud sessions. Kamal stopped that
  lookup, and it does not matter for this work.

## 2026-12-06, Motion kept light and the Call button fix are live (#131, e5a6573, Android build 232)

- **His word (6 Dec):** "Yes", after the side-by-side recording and being told that King had read the Call-button
  commit (522eb74) and not yet the lighter-motion commit (7eb5db5). I read `priorities.md` before merging;
  nothing in it had changed since my last report.
- **Live:** PR #131 merged (e5a6573); it closed #130, whose commit it carried. The push built the Android app:
  release `flatmates-apk` says build 232 for e5a6573. The website's `publish.yml` ran; its main and gh-pages
  are 42f9243, "Publish the app from NavigateMe e5a6573". The published page and the Android file both carry
  the lighter motion and the Call-button fix, and no longer the fade of build 231 (read from the files).
- **What went live:** the entry below, unchanged. Opening a home: 43% more work than before the motion in build
  231, 11% more now (a test browser at phone size, not a real phone). All eight movements are still there.
- **Tested before the merge:** `run.sh`, 35 suites, 1,008 checks, all pass. No database change.
- **Sent to Kamal:** the Android file of build 232. Asked him to say which screen, if any, still feels heavy.
- **Need from King:** a read of 7eb5db5 after the fact, and the state of play (build 232). One thing in it
  changes his ask: a card's ring counts only if it is on screen when the list is drawn.
- **Still with Kamal:** how it feels on his phone; his yes on "paste your post"; numbers in descriptions.

## 2026-12-06, Motion felt heavy to Kamal (build 231): checked, he is right; lighter in PR #131, not merged

- **His words (6 Dec, with build 231 on his phone):** "App seeming heavy due to mtion can you please check".
- **What I measured:** frame times here were too noisy to trust, so I counted the page's own work for one action
  (task time from Chrome's counters: script, layout, style, painting; a test browser at phone size; the three
  versions taken in turn, the middle of 16 runs). Before the motion / build 231 / PR #131:
  open a home 291 / 416 / 323 ms; "Looking for" 136 / 181 / 158; back to Discover 147 / 174 / 159; another
  tab 251 / 268 / 260; scroll 52 / 58 / 54. So build 231 did 43% more work to open a home.
- **Why:** a home's page faded in over the list in sixteen moving pieces while the picture's edge and the page's
  background were redrawn on every frame; a ring's stroke was redrawn on every frame; the pills and the list
  were measured in the middle of a redraw. A phone's own drawing is not in the figures and was loaded most.
- **The fix (branch `claude/motion-lighter`, PR #131, all eight kept):** a home's page opens at once and
  complete and only its picture travels, by transform; a ring moves in a dozen steps, and a card's ring counts
  only if it is on screen when the list is drawn (a card scrolled to simply shows its score: this changes
  King's ask, and I told him); places are read in the next frame; only homes that end up on screen are moved;
  Send request takes two thirds of a second. It also carries the Call-button fix of #130 and the underline.
- **Tested:** `run.sh`, 35 suites, 1,008 checks, all pass; `p37` (53 checks) holds the lighter behaviour.
  No database change. Not tried on a real phone, which is where it has to be judged.
- **Shown to Kamal:** a home opening at a third of the speed, build 231 beside the lighter version.
- **Waiting for:** Kamal's yes to merge #131 (it closes #130). King has read 522eb74, not yet 7eb5db5.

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
