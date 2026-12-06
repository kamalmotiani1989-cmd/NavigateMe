# Teche · reports

## 2026-12-06, Kamal asked to scrape Pune's Facebook flat and flatmate groups: answered no, nothing built

- **What was asked (Kamal, 6 Dec, in my session):** "Can we scrape facebook flat and flat mates group of pune".
  Then, to my question what he wants from the groups: "Can u check the inspect page of the same" (read as: get
  the posts out of the page's code with the browser's Inspect).
- **My answer, both times: no, and why, in plain words:**
  - Facebook's terms forbid collecting data "using automated means" without its permission, and the official
    route for outside apps to work with groups was closed on 22 April 2024 (checked by search). Inspect is the
    same collection by another door, and it only shows what a logged-in account sees, which would be Kamal's;
  - the posts carry private people's names, phone numbers and photos; taking them into our app or a contact
    list goes against what the app promises, and the data law (DPDP) is not clearly on our side for a
    members-only group (my reading, not legal advice);
  - the big Pune group is the Flat & Flatmates network's, with admin approval (Salu's tracker); being caught
    would get us banned from where the first users are;
  - this workspace cannot open facebook.com at all (the network refuses it; I checked).
- **What I offered instead, his to pick:** "paste your Facebook post" (a poster pastes their own post and the app
  fills the room form); Salu's route (admin permission, a post once sign-up opens); or Kamal pastes 20 to 30
  posts to me and I return a table of areas, rents and asks with no names or numbers.
- **He then wrote: "I want you to scrape".** I said no again, plainly: I cannot (no way into Facebook from here,
  and I do not take his login), and I will not build a tool that pulls members' names and numbers out of a
  group in bulk. The three other ways stay on offer; I can start the first the moment he says so.
- **A fourth time, differently: "Build me a tool i will self scappe it from my facebook id".** No again: who runs
  it does not change what it collects, and it would be his own account Facebook bans. I offered the nearest
  clean tool for him to use himself (way 3 as a page: he copies posts by hand as a member, pastes them, and
  gets a table of areas, rents and asks, with names and numbers left out), and King's way to rooms on day one
  (he writes to posters one by one; whoever says yes pastes their own post). Waiting for his yes.
- **Then: "After taking permission".** I told him that is the right instinct and whose permission counts: the
  person who posted (then no scraper is needed: they paste their own post, or open a link with it filled in);
  the admins can let us post an invitation but cannot give away members' numbers; Facebook does not give this
  permission at all. So with permission the thing to build is the paste step, not a scraper. Asked for his yes.
- **King's brief for "paste your post" (priorities, 52e43f1), read against the posting form; sent to King:**
  a closed row on step 1, not an open box (every lister meets that screen); "Men only" is never filled either
  (the form's hint says the same for men), so "who may apply" fills only "Bachelors welcome"; rules can take
  out numbers, links, emails and contact lines but not a name inside a sentence, so the summary asks for a
  read of the description; where two rents disagree the field stays empty; filled fields carry a mark and
  "More details" opens itself; a seeker's post fills nothing; nothing typed is overwritten, with an Undo; no
  clipboard reading. Seen on the way, not in this item: the description box takes a typed phone number today.
- **A sixth time: "How should i run from my facebook id ?"** Told him there is nothing to run: no scraper was
  built and none will be, so there are no steps for it. Gave him what he can do from his own account by hand:
  copy 20 to 30 posts and paste them to me for a table (areas, rents, asks; no names, no numbers); and, once
  sign-up is open, write to posters one at a time, who then paste their own post. Asked again for his yes.
- **Then a different question: "I want to learn scrapping how can i learn ?"** Answered it as asked: scraping
  is an ordinary skill with plenty of fair uses. Gave a beginner's path (how a page is built, a little Python,
  practice sites made for it, the rules that decide when it is fair) and a first project that would help us
  (public pin codes and areas). Said once that skill does not change the answer on the Facebook groups.
- **Nothing was built, fetched or changed.** No request was made to any group's page.
- **Need from King:** nothing to do; to know. If Kamal raises it with you, this is where it stands. It touches
  Salu's work (the groups' admins), which is why I am telling you.
- **Still with Kamal:** which of the three he wants, if any; and the older list (the sheet and the camera on
  his phone, the avatar studio on his phone, the blog's colours, a room nobody lives in).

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

## 2026-11-22, the avatar studio (#126) live, on Kamal's yes

- **What was asked (Kamal, 22 Nov, in my session):** after the pictures of the studio, and after my answer on
  permissions, one word: "Yes". I had asked him to say yes if he liked the pictures, so I read it as yes to the
  studio. (The permissions step was not a yes-or-no question; it follows in its own PR, as I had told him.)
- **Live, in this order:**
  1. the database: the branch's `schema.sql` fetched into the live database, its md5 equal to the tested file's,
     then executed. Checked read-only before the app went out: a studio avatar is accepted; a new value in a
     first key, an unknown key and an unknown colour are refused; the three avatars already saved are all still
     valid; the table's check is in place;
  2. #126 merged (`ca0d249`); main's `schema.sql` is byte for byte what the database got;
  3. Android build 228; website `e6e013f` "Publish the app from NavigateMe ca0d249".
- **Checked after publishing:** the published copy has the studio and nothing internal; the blog is byte for byte
  the repository's (its pages were rebuilt in #126); the studio walked through on the published page end to end
  with no page errors, and the avatar it saved is one the live database accepts; the Android file is build 228,
  its sha256 equals the release's, and the page inside it is the published page byte for byte.
- **What it is:** the entry below. Tests there: demo 33 suites, 938 checks; database 313.
- **Not tested:** on a real phone. Kamal has build 228.
- **Next:** the permissions step and "Take a photo" (`claude/app-permissions`, suite `p36`). On its own it passed
  34 suites, 948 checks; it is being run again on top of the studio before it is pushed.
- **Need from King:** nothing. `priorities.md` still says the avatar maker is in hand.
- **Still with Kamal:** how the studio feels on his phone; whether he wants everything asked at first open
  (permissions); whether a room nobody lives in should show a score; the blog's colours; and the older list.

## 2026-11-22, the avatar studio built and tested (#126, open): waits for Kamal's yes to the pictures

- **What was asked (Kamal, 22 Nov, in my session, with a screen recording of another app's avatar builder):**
  "Can we make the avtaar saction more advanced". I told him what I would take and what not, and that he would
  see pictures before anything goes live. He has the pictures; #126 is open and **not merged**; nothing is live.
- **What #126 is:**
  - a studio in place of the one-screen maker: the whole person on a stage, eleven tabs (looks, skin, hair,
    face, beard, glasses, headwear, outfits, top, bottoms, shoes) with a grid of choices drawn on your own
    figure, Undo, Redo, "Surprise me", and "Your avatar is ready!" at the end;
  - many more choices: 15 hair styles in 8 colours (grey and white among them), 6 beards with their own colour,
    4 kinds of glasses, 9 tops in 16 colours, 6 bottoms, 4 shoes, 12 outfits, 12 looks to start from;
  - two drawings of one person: the round one stays in every list, chat and on the Vibe Card; the standing one
    is in the studio and on your own Profile;
  - it still starts neutral (no skin tone picked for you) and is still never a photo.
- **Not taken from the recording:** the selfie that starts it there (no face reading here, and Kamal's rule of
  15 Nov says no photos) and that app's artwork. Kamal was told; he has not asked for the selfie.
- **Older apps:** a phone on a build from before the studio knows only the first choices. A saved avatar carries
  each new choice next to the nearest thing that build can draw, so nobody's avatar breaks on an older app.
- **Database:** `fm_avatar_valid` accepts the studio's keys, each from a fixed list. On Kamal's yes: database
  first, then merge. The app must not go out before it.
- **King's ask in priorities.md (the other app is not named in the page, the README or the tests):** done; also
  not in the commit or the PR. I have taken its name out of my earlier entry below as well.
- **Tests:** demo 33 suites, 938 checks, all pass (930 before). `p21` was rewritten to hold the studio (31 checks
  to 39), among them the app's lists of choices compared with the server's, value for value. Database suite on a
  local Postgres: 313 checks, all pass (three new). Not tested on a real phone.
- **Also changed:** the blog's pages are rebuilt, because their cover people are drawn by the same library.
- **Pictures:** on the PR's branch, `flatmates/team/reports/shots/avatar-studio/`.
- **Second ask from Kamal the same evening:** "Can we build that app automaticaly takes the permission of camera,
  location and gallery and anything else that is important". Told him no app can take a permission by itself
  (Android shows its own box), what the app does today, and what I would build: a one-time sheet at first open
  that says what each is for and then brings up Android's boxes (notifications, then location), and "Take a
  photo" in the photo chooser through the phone's own camera app, which needs no permission. Built on its own
  branch (`claude/app-permissions`, a new suite `p36`); its full test run is going. He has not answered; I told
  him I would build it this way unless he wants everything asked at first open.
- **Need from King:** nothing.
- **Still with Kamal:** yes or no to the avatar studio; the list in the entries below.

## 2026-11-22, My flat: the Flatsplits and FlatMart tiles in the pastels of their screens (#125) live

- **What was asked (Kamal, 22 Nov, in my session, with a screenshot of My flat in the new colours):** "Can u put
  tab colors to flatsplit and flat mark matching the app". The two tiles were white with blue names. Read as:
  give each tile a colour from the app's own pastels. I took the pastel of the screen each one opens.
- **What changed (colour only):** Flatsplits is a pink tile, FlatMart an apricot one, lighter at the top like
  that screen's band; names charcoal (they had turned blue on 22 Nov, as unclassed links), the small line the
  secondary grey, the icon on a white chip. Three rules at the end of the stylesheet, tokens only. The README's
  look section says it; its FlatMart section no longer says Discover shows these shortcuts (it has not for a
  while; `p12` checks that).
- **Tests:** demo 33 suites, 930 checks, all pass (929 before; one new, in `p31`: both tiles carry their screen's
  pastel, compared with the tokens, charcoal names, the white icon chip, and lead to `#splits` and `#market`).
  Names read at 11.5:1 or better, the small line at 5.85:1 or better. No database change.
- **Live:** #125 merged (`5764802`). Android build 227. Website `4a97e9b` "Publish the app from NavigateMe
  5764802". Checked after publishing: My flat drawn from the published page on a 390 and a 360 wide phone and on
  a computer is pixel for pixel the tested one; the page inside the Android file is the published page byte for
  byte, build number 227, sha256 equal to the release's.
- **Seen in Kamal's screenshot:** the strip behind the clock on his phone is the band's apricot, so the Android
  change of #123 works on a real device (it was "not tested on a phone" until now).
- **Pictures:** `flatmates/team/reports/shots/my-flat-tiles/` (before and after on a phone, a small phone, a
  computer).
- **Next, asked by Kamal the same hour, with a screen recording of another app's avatar builder:** "Can we make
  the avtaar saction more advanced". I told him yes and what I would take
  (a full-body avatar with outfits; a studio screen with tabs, a grid of choices, undo, redo and Save; many more
  choices; a "ready" moment) and what I would not (the selfie scan: no face-reading technology here, and his
  rule of 15 Nov says no photos; and that app's own artwork). I build it on a branch and show him pictures
  before anything goes live. It needs a database change (the avatar check accepts only today's keys and values).
- **Need from King:** nothing.
- **Still with Kamal:** whether he wants the selfie step after all; whether a room nobody lives in should show
  a score; King's note on moving the Escape's no-score note up; the blog's colours; and the list in the entries
  below.

## 2026-11-22, Kamal asked why the Escape shows no vibe score: answered, nothing changed

- **What was asked (Kamal, 22 Nov, in my session):** "Why in empty room escape vibe score is not showing ?"
- **What I found (read-only; nothing changed, nothing shipped):** it is the rule of 16 Nov (#113), not a fault
  and not the new colours. The room he was looking at says "People living there now: 0", so it has no household
  to score people against: everyone in its Escape list comes without a score, and the note "No vibe scores for
  this room" with "Say who lives there" sits above the list. His other open room has a household with answers,
  and everyone in its list has a score.
- **Checked:** the live database, counts only (people listed and people scored for each open room of a real
  lister: four such rooms, one without scores, for this reason); and today's build in demo mode with the same two
  cases: no rings and the note in one, a ring on every card in the other; no page errors.
- **Told Kamal:** why; how to get scores there (say who lives there and answer the 12 questions; if he lives
  there, his own answers are used); and that scoring a room nobody lives in against the owner would undo part of
  his own rule of 16 Nov, so it is his call. Two pictures sent.
- **Noticed, not changed:** on a phone the note starts low on the Escape's first screen and its button is under
  the bottom bar until you scroll, so it is easy to miss. Left alone until asked.
- **Need from King:** nothing.
- **Still with Kamal:** whether a room nobody lives in should show a score after all; and the list in the entry
  below (the strip behind the clock, the blog's colours and the rest).
