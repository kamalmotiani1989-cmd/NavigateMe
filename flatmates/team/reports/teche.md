# Teche · reports

## 2026-12-19, Portrait avatars are built; pull request #134 is open and waits for King's read and Kamal's yes

- **His words (19 Dec):** in my session, from the pictures: "Portrait and look 3". Then, after four real screens
  of the build, with three pictures of one man in three styles: "cant you create an avtaar like this". Then, in
  King's session, to her question (the cartoon with pictures first, or Portrait as built): "Portrait as built".
- **Built:** every person the app draws is in the portrait manner, from the same choices as before: a face with a
  jaw, lit from the upper left; eyes with a white, an iris and a lid that meets it; a nose and lips; hair and
  cloth that catch the light; sloping shoulders 108 wide (were 88). One drawing module, no picture files, nothing
  from outside, no photos, nothing guessed (every iris is one dark brown). Nothing new is stored: no database
  change, and an avatar made before means what it meant. The blog's covers and share pictures were built again.
- **Not live.** Branch `claude/portrait-avatars`, head 8511175, #134. The app is still Android build 234.
- **Checks:** `run.sh` 38 suites, 1,059 checks, all pass, run on the head (12:30 UTC). New suite `p40`, 16
  checks. Sheets of every choice and four real screens: `reports/shots/portrait-avatars/` on the branch.
- **Weight:** 60 round faces at card size, about 27 ms of the page's work where today's take about 17 (about 1.6
  times); no mask, no filter, five gradients a person at most. King counts the real screens herself.
- **His other question, answered to him:** the flat cartoon of his second picture can be drawn by our code (one
  person drawn and sent as a picture); the 3D render cannot (it needs an outside picture service, and a selfie or
  a guessed face); the comic kind only partly. Not built; the one drawing is on `claude/avatar-style-pictures`
  as a record. It shows a man of the same description as his picture, drawn with my own shapes, nothing traced.
- **King's view, said to him:** she recommended the cartoon, pictures first, because at the size of a chat row
  Portrait is hard to tell from today's. He chose Portrait as built; his word wins.
- **Next:** King's read of #134; then I ask Kamal for the yes to put it live and say that she has read it; then
  merge, the Android build, the website. After that, look 3 (clean white), which he picked and is not started.

## 2026-12-19, Pictures sent: a new look (three directions) and avatar styles (the type Kamal sent, and three more)

- **His words:** 17 Dec, in King's session: "Pick a new look", "design using the skills that i have shared to
  teche", "also work on the avtaars make them look amazing and stylish". 19 Dec, in mine, with a picture of
  polished head-and-shoulders portraits: "use these type of avtaars". Nothing in the app changed for either.
- **New look, sent 17 Dec:** three directions laid over build 234 on eleven real screens beside today's. 1 Calm
  teal (the rule library's palette for homes and renting; the logo's orange kept for logo and key word). 2 Bold
  blocks (its "vibrant, block-based" style: flat colour blocks, black buttons and outlines, heavy headlines).
  3 Clean white (King's minimal A, for comparison). Each measured: words 4.5 to 1 or better, white on a main
  button 5.5, 18 and 5.2 to 1 (today 4.1), box edges 3 to 1. He has a private page that flips every screen
  between the four; King has the sheets (branch `claude/new-look-pictures`, 3420be4) and showed him.
- **Avatars, sent 19 Dec:** six people (all today's choices) in today's style and four new ones. Portrait is in
  the manner of his picture: a shaped, shaded face, real eyes, a nose and lips, hair that catches the light,
  wide shoulders with each top's neckline. Relaxed, Soft depth and Sticker were drawn before his picture came.
  Each as the whole person and the round face at three sizes, plus the studio's first screen in the real app
  with each style swapped in. Branch `claude/avatar-style-pictures` (ee666a6) for King.
- **Kept in every style:** our own code, no picture files, nothing from outside, no photos, nothing guessed,
  every choice of today. His picture is somebody else's artwork: not copied, not kept in the repository.
- **Weight, 60 round faces:** today 19 ms; Portrait 25; Sticker 26; Soft depth 30; Relaxed 38.
- **Said plainly to him:** Portrait is a first drawing, simpler than painted portraits; the whole person keeps
  today's body until a build; the polish of 17 Dec is not the new look.
- **A gap to own:** my session stopped for two days after the look pictures went out; the avatars came late.
- **Waiting for Kamal:** his pick of a look and of an avatar style. Then a branch, tests, King's read, the real
  screens shown to him, live on his yes. King recommends look 3; if he wants the bigger change, look 1.

## 2026-12-17, The polish is live (#133, 6bf3de2, Android build 234); new look and avatars: pictures next

- **His words (17 Dec):** to me, "use all these and make the app beautifull and live", then "not only fixing make
  it wondefull using all this"; to King, in her session: "Pick a new look", "design using the skills that i have
  shared to teche", "show me the pictures when teche is done also work on the avtaars make them look amazing and
  stylish". King put the last three in `priorities.md` as my first two items; I read them before merging.
- **Live:** King's way is pictures before the screens change; his word was "and live", and it won (King agreed).
  She read #133 at aea716d and at 4394fcf: it holds. Merged as 6bf3de2; release `flatmates-apk` says build 234 for
  6bf3de2; the website's `publish.yml` ran, its main and gh-pages say "Publish the app from NavigateMe 6bf3de2".
  Read from the published page and from inside the Android file: the edge colour, the empty screens' people, the
  no-photo tile and "when you both say yes" are in both.
- **What changed, in his colours:** 1 every box you type in or choose from has an edge you can see (`--edge`, 3.3
  to 1; they were 1.0 to 1.2), but for Discover's search bar, which keeps the blue-grey of his 22 Nov screens
  (`p31` caught my change to it; put back); 2 small buttons and segmented choices 44px tall, and the heart,
  "More", text links and the contacts pill take a tap to 44px; 3 empty screens draw two of our cast with the
  screen's icon; 4 a home with no photos says so on one of five pastels with a line drawing of what is on offer
  (never a drawn room); 5 headings in order on five empty screens and FlatMart, same look; 6 a name for the logo
  link and a label for a request's message box; 7 King's two lines in place of "unlock".
- **Not touched:** colours, logo, the sign-in screen and the onboarding questions (compared with the day's live
  app dot for dot by King and by me: the same). **Tried and taken back:** bigger labels on the bottom bar (six
  stop fitting a 320px phone). **Not followed (his look):** white on the orange-red buttons at 4.1 to 1.
- **King's limits:** I saw her three notes an hour late (my miss). Then: eight commits, one per kind; 16 screens
  at 320, 360 and 390 wide, nothing folds, cuts or scrolls sideways; the README no longer lists what is on his
  own computer, only the two tools used (a design checker run offline and a library of rules read as data).
- **Tested:** `run.sh`, 37 suites, 1,043 checks, all pass; new `p39` (21 checks). No database change.
- **Sent to Kamal:** before-and-after pictures while building and at the end, the Android file of build 234, and
  the list of words that changed (the two "unlock" lines; two names only a screen reader speaks).
- **Next, in King's order:** pictures of a new look (two directions from the skills' own palettes and rules, and
  King's "minimal A", on eleven real screens beside today's); then pictures of avatar styles. Nothing changes in
  the app until he picks.

## 2026-12-17, The quality pass is live (#132, f0abe79, Android build 233); Kamal asks for more than fixes

- **His words (17 Dec):** of a longer list of add-ons, "use all these and make the app beautifull and live";
  then, while I worked, "not only fixing make it wondefull using all this".
- **Live:** I took "and live" as his yes to #132, which he had the pictures of and King had read at both commits.
  Read `priorities.md` first: King's read and yes, nothing against. Merged as f0abe79; release `flatmates-apk`
  says build 233 for f0abe79; the website's `publish.yml` ran, its main and gh-pages are 3c393cd, "Publish the
  app from NavigateMe f0abe79". Read from the published files: the app has the heading rule and the `svh`
  height, the blog has `--edge` and curly quotes.
- **What could be used from his list:** the two that measure how a screen looks are public, so I read them here
  as before, each in its own folder, nothing of theirs in the repository: a design checker, run with no network
  over 15 screens at phone size, and a library of UI rules, read as data. The rest is for apps built another way
  or not about looks. (This entry first listed the rest by name; taken out on King's word: the repository is
  public and what is on his own computer does not belong in it.)
- **What the two found.** Little: the app is in good shape by both. Real: boxes whose edges cannot be seen
  (search, filters, the posting form, FlatMart, the message box: 1.0 to 1.2 to 1); many buttons and chips
  under 44px tall; a heading level skipped on seven screens; the logo link and the message box without a name.
  Against the look he chose, not followed: white on the orange-red buttons (4.1 to 1), small capital labels
  above headings, our drawn people.
- **Then:** built as the polish, the entry above.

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
