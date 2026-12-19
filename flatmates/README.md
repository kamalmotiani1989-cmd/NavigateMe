# FindMeFlatMate

A flatmate app built around **vibe**: people who live the same way find each other first, and
the room comes second.

## How it flows

1. **Welcome page = sign-in.** A short write-up and the sign-in card, which comes up first (the rest of the page is
   described under "Website").
   - **The number comes last** (Kamal, 15 Nov). The card asks one thing at a time, with "x of 4", a bar and a back
     arrow:
     1. what you came for: *looking for a room*, *posting a flat or a room* or *just Flatsplits & FlatMart*;
     2. "What should we call you?" (first name);
     3. "A little about you" (Woman or Man);
     4. "Verify your number": the mobile number plus the required **"I am 18 or older"** tick (Kamal, 8 Nov).
   - The small line above each heading uses the name: "Nice to meet you, Kamal", then "Almost in, Kamal".
   - The name and gender are saved when the code is verified, so onboarding doesn't ask them again. They're still
     asked only once per number, because the server keeps an existing name.
   - **"I already have an account"** goes straight to the number with "Welcome back". The account keeps its role and
     name. A new number that comes that way starts as looking for a room.
   - The one-time code comes **on WhatsApp**, or by SMS when they tap "Send it by SMS instead". After a minute, the
     code screen can send it again, or by SMS.
   See "Sign-in codes" below.
   **Just Flatsplits & FlatMart** (third choice, Kamal, 8 Nov 2026): for people who only want to split bills and
   buy or sell. The code steps are the same; set-up asks only name, gender and generation (Gen Z, Millennial,
   Gen X), then they land on Splits. Tabs: Splits, Market, Discover, Account. Discover shows a lock card ("Answer
   12 quick questions about how you live") with **I need a room** / **I'm posting a flat or a room**, which switches
   them to that role and asks the usual questions (not name, gender or generation again). Until then rooms,
   requests, Tribe, Escape, posting and **parties nearby** stay locked; Flatsplits, FlatMart and party invites for
   friends work. On the server the role is `'splits'`: room requests need a seeker with the vibe answers
   (`need-vibe`), posting and inviting were already owner-only, and parties nearby need `fm_party_vibe_ok` (an
   owner, or a seeker with the answers). Picking it again at sign-in never turns a seeker or owner into `'splits'`.
2. **Questions at sign-in, one per screen, short.** All 12 living-style questions (bedtime,
   cleanliness, food, cooking, smoking, drinks, guests, noise, time together, groceries and chores,
   weekday routine, pets; smoking, food and pets count double), so every new profile has a complete vibe.
   Answers from the flatmate-type quiz aren't asked again.
   - Room seekers: what they do (working / student / self-employed / between jobs) and a line about it,
     generation, city, the areas they like (pick several), monthly rent budget, the 12 questions, and
     **music and hobbies** (shown as "you both like", never part of the score).
   - Flat owners: how many live there, the household's generation and the 12 questions. The posting form
     that follows has the flatmates and music/hobbies, prefilled.
   - **Complete your profile** (accounts from when sign-up asked only 6): the rest on the same screens.
     A card on Discover shows how complete the profile is, Account shows it under "How you live", and a
     reminder comes now and then (at most once a day, 3 in all). "Finish later" saves what's answered.
   - **Gender.** Saved on the profile (`fm_set_gender`). Accounts from before are asked once, in a small
     box ("One quick question"); it can be changed in Account → Gender.
   - **Who can see you** (seekers, Account → Who can find you): in Build your tribe and in The Empty Room
     Escape, separately, **Everyone / Women only / Men only** (`fm_set_show_to`). In a tribe both people's
     choices count, so a match only appears if each shows themselves to the other (`fm_tribe_refresh`,
     `fm_tribe_list`); in Escape an owner only finds and invites seekers who show themselves to the owner's
     gender (`fm_find_seekers`, `fm_invite`). Someone with no gender set only sees people set to Everyone.
3. **Every home, best vibe match first** (Kamal, 15 Nov: "whether the vibe matches or not all properties should be
   shown. Starting with highest vibescore to lowest"). Discover is one list of every home in the city, from the
   highest vibe score to the lowest; the line above it says so ("Highest vibe score first"). The score orders the
   homes and never hides one:
   - there is no separate "Your vibe matches" row any more (it showed only homes at 80%+), and Filters has no
     "Minimum match" (one saved by an older version is ignored);
   - a home with no household's answers has no score and comes after the ones that have. A room, a bed or a
     flatmate listing in that state says "Vibe score after the household answers" on its card and its page (a
     whole flat has no household and says nothing). See "Only where the lister lives there" under the Escape;
   - homes that your filters, or the kind of home you picked, leave out are still on the page, in a second block
     under the list ("More homes in Pune", highest score first, with a line saying why they're there). Only Women
     only / Men only takes a home off the page;
   - the first row of homes comes first (one home on a phone), then the reminder cards (finish your profile, your
     type, a pass, Flatsplits and FlatMart), then the rest, so homes start on the first screen;
   - the Sort menu still offers nearest, lowest rent and newest.
   **Compatibility analysis:** tap the score (or "See the full compatibility analysis") on any home: the
   score with a plain verdict ("A strong fit", "Could work, with a chat"), the four areas of life (daily
   rhythm, home and chores, lifestyle choices, social life) as bars, **Where you click** (answers that are
   the same) and **Talk about these** (the biggest differences, both answers shown), then every answer,
   "You" vs "This home", with a Same / Close / Different verdict, and shared interests. On a home's page the
   household's habits are marked ✓ (same as you) or ! (very different). Owners get the same view for every
   request.
4. **Welcome gift, on the first request.** Nothing about money on the sign-in page or during
   onboarding. The first time a seeker asks to meet an owner, a gift opens: **5 free contacts**.
5. **Ask to meet, owner approves.** A seeker opens a flat and sends a request: their name, what
   they do, their answers and match %, plus an optional note. The owner gets an in-app
   notification (badge on Requests) and sees the profile with each trait marked as matching or
   clashing. Only when the owner **accepts** do both get each other's number, and the seeker
   gets the address. Declined requests cost nothing.
6. **Contacts are used only on acceptance**, so there are no refunds to manage. A pending request
   holds a contact until the owner replies. After the 5 free ones: **10 contacts for ₹500**.

7. **The Empty Room Escape (owners).** Owners don't have to wait. A tab lists everyone already
   looking for a room in the listing's area (or anywhere in the city), with their first name, what
   they do, budget (and whether it fits the rent) and vibe match, best match first. Filters: budget
   fits, 80%+ vibe, not invited yet. **Invite** sends them the home: the seeker gets a notification,
   sees the photos and details and answers **Yes, let's meet** or **Not for me** in one tap. Yes shares
   numbers and the address both ways and is free for the seeker (no contact used). **Numbers are
   shared only when the seeker accepts.** Seekers can hide themselves in Account
   ("Show me to owners in my areas"). Up to 30 invites per owner per day.
   - **The invite carries a note** (prefilled with the room, when it's free and the match; editable) and
     **lapses after 3 days** unanswered: the seeker stops seeing it ("Answer by 6 Nov, then the invite lapses"
     on their card), the owner sees "Invite lapsed · Invite again", and a lapsed invite doesn't use up the
     free one (`fm_inbox` / `fm_find_seekers` derive `expired`; `fm_invite` and `fm_decide` follow).
   - **Invite several:** tick people and send one note to all of them (each invite still counts).
   - **Why them:** one line per card from the shared answers, the budget and interests in common ("Same
     bedtime, same tidiness, budget fits"), plus **Moving in within 2 weeks** (the seeker's move-in answer,
     asked at sign-up and in Discover's filters) and **Replied to 3 of 4 invites** (how they treat invites).
   - **Your invites:** sent, said yes, passed, lapsed and waiting, at the top of the Escape.
   - **The vibe score is on every person** (Kamal, 15 Nov: "in escape the room vibe score should be visible"): the
     ring, with "vibe match" under it, best match first whatever the filter; tapping it opens the compatibility
     analysis.
   - **A room nobody could be scored against.** The score compares a person's answers with the home's, so a
     listing without the home's living-style answers showed no score for anyone. That happened to rooms posted
     from another phone or after a reinstall: the household answers given at sign-up are kept on the phone
     (`state.homeDraft`), and the posting form filled them in from there. Now:
     - the server puts them on the listing itself: `fm_listing_vibe` (the listing's own answers when it has at
       least 4, else the lister's own from their profile, with whatever the listing does say on top) runs on every
       post and edit (trigger `fm_listings_vibe_fill`), and once over the rooms posted before; demo mode does the
       same (`listingVibe`). A listing that has its own answers is never touched;
     - the posting form fills the questions from this phone's copy, else from your own answers, else from your
       newest listing;
     - when nobody can be scored (the listing has no answers and neither has the lister), the Escape says so
       ("No vibe scores for this room yet") with **Add them now**, which opens the listing on those questions.
   - **Only where the lister lives there** (Kamal, 16 Nov: "Fix the vibe fill-in when the lister doesn't live in
     the flat"). A vibe score says how well you'd get on with the people in a home. The lister's own answers can
     stand in for the household only when the lister is one of them. Two things decide it:
     - **does anyone live there?** A room, a bed or a flatmate listing whose "People living there now" is 1 or
       more (`fm_home_lived_in`, `livedIn`). Any other home (a whole flat, or a room in a flat nobody lives in
       yet) carries no living-style answers and no household generation, so it has no score: the server drops
       them on every post and edit, whichever version of the app sends them (older builds pre-fill the form
       with the lister's own), and cleared once the homes that had them;
     - **is the lister one of them?** The posting form asks **"Do you live in this flat?"** (Kamal, 16 Nov: "Go
       and yes to all"), for a room, a bed or a flatmate listing, with no answer picked for you, and stores it
       as `household.lister_lives_here` (`fm_lister_lives`, `listerLives`). The count alone could not tell a
       flatmate from a landlord who entered their tenants. A whole flat isn't asked;
       - **Yes:** as it always was. The count includes you, the first person listed is "You", and a listing
         with fewer than 4 answers takes your own;
       - **No:** the count is the people who do live there, and none of them is "You" (each has a Woman / Man
         of their own). Your own answers are never copied: the living-style questions start empty, for you to
         answer for the household, and until you do the home has no score. A copy of your own that the listing
         carried is taken out when you say No. The home says "Owner-listed", and your own gender no longer
         counts in the women-only check;
       - **no answer** (posted before the question, or from an older build): read as before, the lister lives
         there when anyone does. The editor asks on the next save;
     - **someone looking** sees "Vibe score after the household answers" on a room or bed without a score, on
       the card and on its page, and can still ask to meet. In Discover it comes after the homes with a score;
     - **the lister** is told why in My flat and in the Escape, with the button that leads to a score: "Say who
       lives there" (nobody is listed as living there), "Add them now" (the lister lives there and the answers
       are missing) or "Answer for the household" (people live there and the lister doesn't). Each opens the
       listing on "Your household". A whole flat is asked nothing;
     - **the posting form** shows the living-style questions only while someone lives there. For a whole flat,
       or with "Nobody yet" picked, they are put away, a line says why, and nothing is sent.
   - **My flat** shows the top 3 people looking in the listing's area with an Invite button each.
   - **New seekers in your area:** a seeker who sets or changes their city or areas (or whose answers become
     enough to match) brings owners with a fitting listing there (70%+ vibe, not yet in touch) a notification
     ("Riya just started looking in HSR Layout · 84% match"): in the app via `fm_seeker_alerts`, as a push
     via the `fm_profiles_seeker_notify` trigger → fm-notify → `fm_seeker_audience`, at most once a day per seeker.

8. **Build your tribe (seekers).** Two people looking in the same city and areas whose vibes
   match **30% or more** are suggested to each other (Kamal, 16 Nov: "In tribe show the match upto 30%"; it was
   70%).
   - **Two groups on the page.** "Vibe matches near you · 70%+" first, in the order it always had (the same kind of
     home as you, then best vibe). Under it, "More people looking near you · 30% to 69%", in the same order. The
     people who showed before are where they were; the others are added below them. (Someone completing your
     tribe of 3 stays in the first group whatever the score, and a person who has said yes to you is above both,
     under "They want to team up with you".)
   - **Only the strong matches are announced.** A new 70%+ match still brings both people a notification ("Riya
     could be your flatmate · 82% vibe"), counts on the Tribe badge and shows in the card on Discover. Someone
     between 30% and 69% shows on the Tribe page without any of that, so a newcomer in a city doesn't ping everyone
     in it. A yes, a bond, someone leaving and "complete your tribe" are announced whatever the score.
   - The rule is `fm_tribe_refresh` (30) and `fm_tribe_notify` (pushes a new match at 70 and up) in schema.sql, and
     `TRIBE_MIN` / `TRIBE_STRONG` in index.html. One call of `fm_tribe_refresh` adds at most the best 60 new people;
     `fm_tribe_list` shows the best 100.

   The Tribe tab is the build-up page: a live constellation of your matches
   around you (lines light up as people say yes), a 4-step journey (Match → Team up → Bond → Hunt),
   each of the two on a white card (see "Look and feel"), what a tribe could save in your city, and a card per match with budget, areas, the habits you
   share, interests in common and the compatibility analysis. **Team up** is a yes; the other
   person sees "Riya wants to build a tribe with you". **Numbers are shared only when both say
   yes**, with a celebration screen. A bonded tribe sees its joint budget and **Hunt together**:
   whole flats that welcome bachelors, in any of the tribe's areas, with the rent per person. Asking
   to meet a whole flat pre-fills a note saying you're a tribe. A "no" closes the match quietly for
   both. Seekers can hide from tribe matches in Account.

   **Homes for tribes.** Discover shows every home to everyone. A bonded tribe's Tribe tab shows only the
   homes that match its size: **whole flats with one bedroom per person** (a 2BHK for 2, a 3BHK for 3) and,
   for a tribe of 2, **twin-sharing rooms** the two of them can share, each card showing the rent per person
   ("₹9,500 each") or per bed. A whole flat's
   page shows your tribe's share when it matches, or how a tribe could split it ("Rent it with a tribe:
   ₹9,500 each"). With a tribe, the budget filter checks your share of a whole flat.

   **Leaving a tribe.** The tribe card has **Leave tribe** (with a confirmation). The others get a push
   and a notice on their Tribe tab ("Riya left your tribe", kept 3 days or until closed); the shared
   shortlist stops being shared. In a tribe of 3, the two who stay remain a tribe if they're bonded to
   each other; half-agreed "complete your tribe" links are removed. People who left aren't suggested to
   each other again (`fm_tribe_leave`, status `left`).
9. **Bachelors welcome.** Owners mark each listing (on by default). Cards show "Bachelors welcome"
   (unless you share interests with the household, which shows instead), the listing shows it, and Filters has a "Bachelors welcome" option.

10. **Gen Z, millennials and Gen X.** Seekers say which generation they are; owners say which
    generation their household mostly is (both editable later; "none of these" / "mixed" are options).
    The match score is nudged: **the same generation (Gen Z, millennial or Gen X on both sides) gets
    +10 when the score is under 80**, and **two different generations get −10**. It applies
    everywhere a match is shown (homes, requests, invites, tribes) and the compatibility analysis says
    so ("Gen Z + Gen Z: +10 on the score").
    Ages are still captured as brackets (18–24, 25–30, 31–40, 41–45, 46+) but shown as generations
    everywhere: an electric "⚡ GEN Z" badge, a warm "🥑 Millennial" one, or a retro "📻 Gen X", on each
    flatmate, as "⚡ Gen Z household" on home cards, and next to people in requests, Escape and Tribe.
11. **Several numbers on one phone.** Each mobile number keeps its own answers, drafts and shortlist on
    the device, so signing in with a new number always starts from the beginning. In live mode the
    server's copy of a seeker's answers wins; a seeker with no answers on the server is sent through
    the questions (otherwise the server would refuse their requests).

12. **Compromise.** When an owner declines, the seeker can tap **Compromise and ask again**. They see
    only the answers that clash with that household, can switch any of them for **this home only**
    (their profile and every other match stay the same), and watch the score go up live. Sending is
    allowed once per home and only if the score rises. The owner gets "🤝 Ready to compromise ·
    43% → 80%" with each change listed (was → now), and decides again.
13. **Tribes of up to 3.** Each person can bond with at most two others. When a third person bonds
    with one member, the other two get a "complete your tribe" match and must say yes to each other
    before their numbers are shared. A tribe can never go above 3; full tribes are marked.
    **Tribe rules.** People looking for the same kind of home as you (private room, shared room, whole flat;
    `search.kind` from `fm_set_search`, shown on each card) come first, best vibe first (inside each of the two
    groups on the page: the 70%+ matches, then the people between 30% and 69%). Once bonded, the
    tribe's homes follow what you're looking for: **shared room** tribes see twin-sharing rooms for the two of
    them, then private rooms they can share as twins; **private room / whole flat** tribes see whole flats with
    a bedroom each (a 2BHK for 2, a 3BHK for 3), then flats with exactly that many private rooms free, then
    bigger ones. Best vibe first, then the nearest, within the joint budget. Owners say how many private rooms
    are free when they post (`household.rooms_free`, guessed as bedrooms minus people living there). The Tribe
    page explains the rules. On the website **Tribe** sits next to Discover; on phones it's a named button in
    the top bar.
14. **No brokers.** An owner can list at most **two different addresses** (several rooms in the same
    flat count once), and a contact number can't front for more than two addresses from any account.
    A seeker whose request the owner accepted can **report a broker** from the contact section; the
    listing is delisted straight away and the owner sees why.

15. **Flatsplits (everyone).** Split rent, bills and groceries with the people you live with, like
    Splitwise but built for a flat. Make a group, add flatmates by mobile number (or in one tap from
    your tribe and the people you've connected with), and add an expense: amount, a category (rent,
    groceries, electricity, Wi-Fi, maid, cook…), who paid, and how to split it: **equally** (tick who's in),
    **exact amounts**, or **by shares** (the bigger room pays 2 shares). Amounts are kept to the paisa, so
    ₹100 three ways is ₹33.34 + ₹33.33 + ₹33.33. Every group shows your balance, "Riya owes you ₹1,240",
    and **who pays whom** in the fewest payments. **Settle up** records a payment; if the other person has
    added their UPI ID, **Pay by UPI** opens your UPI app with the amount filled in, and the person you're
    owed can **remind on WhatsApp**. **Monthly bills** (rent, Wi-Fi, the maid) are set once and added
    automatically on that day every month ("Repeats monthly" on any expense does the same). **This month**
    shows spending by category and who paid, against last month. Anyone in the group can delete an
    expense; people can only be removed once they're settled up. New expenses from others show as a badge
    on Splits and a notification. People who aren't on the app yet get a WhatsApp invite, and they see
    the group as soon as they sign in with that number.
    - **Edit, history and undo.** Any expense or payment can be edited (the row says "edited", the detail
      says who and when). Deleting keeps the row for a day, and anyone in the group can **Undo** it from the
      Activity tab. **History** lists every add, payment, change ("amount ₹900 → ₹1,200, paid by Riya →
      Kabir"), delete and undo, with who did it (`fm_split_edit`, `fm_split_restore`, `fm_split_log`).
    - **The invite shows the balance.** The WhatsApp invite for someone not on the app says what they owe
      or are owed right now and links to `findmeflatmate.com/#split/<code>` (a code per member,
      `fm_split_members.invite_code`): a page with their first name, the group, their balance and who it's
      with, first names and amounts only, never a number (`fm_split_invite`, counted so codes can't be
      guessed). "Sign in with the number ending in 42" takes them through sign-in and straight to the group.
    - **Export.** A CSV of the group (this month, a year, or everything): a row per expense and payment, a
      column per person's share, who added it and whether it was edited. Shared through the share sheet
      (the Android app's `shareFile` bridge), or downloaded.
    **Trips and house parties are kept apart from the flat.** A group is a *flat*, a *trip* (out of the
    house: travel, stay, food) or a *house party* (at home, with flatmates and friends), in
    `fm_split_groups.kind`. Start one from Splits (✈️ New trip / 🎉 New house party) or from inside the
    flat's group ("Having people over or going on a trip? Start a separate group"), which ticks your
    flatmates for you; anyone else is added by mobile number. Trips and parties have their own categories
    (cab, stay, drinks, tickets, food), up to 20 people, no monthly bills (`fm_split_bill_save` refuses them)
    and a **Summary** tab: total spent, your share, the average, who paid against their share, and spend by
    category. The Splits home shows **Your share this month** in two lines, 🏠 Household and ✈️🎉 Trips &
    parties (`month_share` from `fm_split_groups()`), so the flat's household spending is never mixed with outings.
    **✓ Pays on time (opt-in).** A seeker who settles up in their *flat* group by the 10th of the next month,
    3 months in a row, earns a badge; trips and parties don't count. A month counts if you had a share of
    that month's flat expenses; it's on time if, counting that month's expenses and payments made up to the
    10th, you owe no more than ₹1 in any flat group (only groups with at least one other member on the app count, so a group of made-up numbers earns nothing; `fm_on_time_months`, India time, last 12 months; the
    current month waits until its 10th has passed). It's off until you switch on **Show my badge** in
    Account, then owners see it on requests and in the Escape, and tribe matches see it on their cards. The
    count is kept on `fm_profiles` (refreshed daily by `fm_me` and straight away by `fm_on_time_status` on
    the Account page); a badge not refreshed for 40 days isn't shown.
    **🎉 Party invites.** A house party's group can have an **invite card**, drawn like the Vibe Card (1080 × 1920,
    ready for a WhatsApp status or chat). The host picks what it is (house party, movie night, game night,
    potluck, birthday, housewarming, match screening, festival night, karaoke, brunch, chai & chill, terrace
    night, jam session, farewell or a welcome party for a new flatmate), the day and time, and where: just
    **"at my home"** (no address on the card, friends ask the way) or **the address with directions** (and a
    Google Maps link). Extras: what to bring, a chip-in amount (split on Flatsplits after), plus-ones, a note.
    **Share the card** sends the image and the link; **Message my flatmates on WhatsApp** sends a heads-up.
    The link opens the invite page (`#party/<code>`), which works without signing in: when and where, add to
    Google Calendar, directions, and **I'm in / Maybe / Can't make it** with a first name and plus-ones (the
    browser remembers the answer, so it can be changed). The guest list shows first names only, never numbers.
    **Flatmates are told automatically:** if the host ticks "Tell my flatmates", everyone in that flat group sees
    "Coming up at your flat" on Splits and gets a notification (in the app, and a push once push is set up).
    The host can edit it or call it off; the page then says so. Tables `fm_parties` / `fm_party_rsvps`;
    `fm_party_save`, `fm_party_for_group`, `fm_party_cancel`, `fm_party_feed` (signed in) and `fm_party_get`,
    `fm_party_rsvp` (anyone, up to 200 replies a party); the `fm_parties_notify` trigger calls fm-notify.

    **Nearby parties (Phase 1, approved by Kamal on 8 Nov 2026).** A host can mark a party **"Open to people
    nearby"** (off by default): a guest limit (required), entry **Free** or a **chip-in** in ₹ with what it covers
    (food, soft drinks, snacks, music, games, decor, plus an other line), **who can come** (everyone, women only,
    men only), a radius of **1 to 5 km** (3 km to start), a private address with its map pin, the area people see,
    and house rules. Next to the chip-in: "Paid to the host at the door or by UPI. FindMeFlatMate does not collect
    money. Alcohol: bring your own; it can't be part of the chip-in." Alcohol is refused in the chip-in. No money
    goes through the app.
    Guests switch on **"Show me parties nearby"** (off by default) and pick a place once (not live location), on
    the **Parties** screen or in Account. Parties then lists what's **near you**: open, coming up, not full, not
    their own, matching who can come, within the host's radius of their place. Before acceptance: what, when, the area and distance ("Baner,
    2.3 km"), the chip-in and what it covers, spots left, the host's first name and vibe type, the house rules;
    never the address, the pin or a number. For the map (17 Nov) they also get a `zone`: the pin rounded to two
    decimals, the rule a home's public pin follows, so the party can be drawn as a circle about a kilometre across;
    nothing finer. **Request to join** takes a one-line note (no numbers or links) and
    plus-ones, who count towards the limit. The host sees first name, age group, gender, vibe match, parties
    attended and thumbs-up count, and accepts or declines. **On accept** both get each other's number and the guest
    gets the address and pin, as on a yes for rooms; accepts stop at the limit and a full party leaves the list.
    Guests can withdraw; if the host calls the party off, everyone who asked or was accepted is told.
    **Safety:** 18+ and signed in only; each accepted guest gets a **check-in code** the host types at the door;
    **Report** on the party and on each person; a **thumbs up or down** after the party (a party you went to stays
    in your list for three days after it ends, under "How was it?"). Two reports from different
    people, or three thumbs down, block that person from asking to join or hosting until Kamal reviews them.
    Rate limits through `fm_throttle`. **Notifications** (fm-notify): a new request to the host; accept, decline
    and a call-off to the guest; never an address or number in them.
    Tables `fm_party_requests`, `fm_party_reports`, `fm_party_ratings`, `fm_party_reviews` and new columns on
    `fm_parties` / `fm_profiles`; functions `fm_party_open_save`, `fm_party_open_for_group`, `fm_party_nearby_set`,
    `fm_party_nearby_me`, `fm_party_nearby`, `fm_party_nearby_get`, `fm_party_request`, `fm_party_withdraw`,
    `fm_party_host_requests`, `fm_party_decide`, `fm_party_checkin`, `fm_party_report`, `fm_party_rate`; triggers
    `fm_party_requests_notify` and `fm_parties_notify`. Demo mode has six sample parties in Pune and Bengaluru.
    On the live database, sample parties are put near a tester on request (`fm_sample_parties`, see "Sample data for
    testing"): the app tags them **Sample**, and a sample host says yes straight away.
    **Party rules (Kamal, 10 Nov).** FindMeFlatMate's own ten rules (`PARTY_RULES` in index.html): **21 and over only** (Kamal, 10 Nov), no
    drugs, bring your own and drink responsibly (no alcohol for anyone under the state's drinking age; hosts may ask
    for ID), respect everyone, respect the home, stay on the app until accepted (check-in code at the door), money
    only to the host after acceptance, what hosts promise, leave and report if unsafe (112 in an emergency), and what
    happens when they're broken (asked to leave; two reports or three thumbs down pause someone; serious breaks can
    mean no parties nearby for good). Shown on every nearby party's page and in the host's "Open to people nearby"
    form. A guest ticks "I'm 21 or older, I've read the party rules and I'll follow them" before the first request to join; a host
    before opening a party to people nearby; once per account (`fm_profiles.party_rules_at`, `party_rules_v`). The
    server refuses without it (`fm_party_rules_ok` in `fm_party_request` and `fm_party_open_save`: `rules-required`).
    To make everyone agree again after a real change, raise the version in `fm_party_rules_ok` and
    `fm_party_rules_accept` (now 2: 21+). The app itself is 18+; for parties nearby, 21+ is the person's own confirmation
    in that tick (the app doesn't ask for a date of birth), and hosts may ask for ID at the door.
    **For Kamal, who is blocked and why** (Supabase → SQL editor):
    `select * from fm_party_review_list();` lists everyone with reports or thumbs down (reasons, counts, blocked or
    not). To lift a block after looking: `select fm_party_clear('<user_id>', 'what you decided');` (reports and thumbs
    from before then stop counting). Signed-in users can't call either.
    Tests: `flatmates/tests/db/run.sh` (schema applied twice, then every function and refusal) and demo suite p9.

    **Parties is a section of its own** (Kamal, 15 Nov: "Make parties near by a seperate section all together and
    an amazing one"): a **Parties** tab in the bottom bar (top bar on a computer) for everyone, on a yellow band (`data-band="sun"`)
    since 22 Nov (the cream every screen had from 17 Nov, and its own pale orange tint, `--butter`, before that). Nearby parties no longer show inside Splits; Account keeps the switch as a setting.
    - **Before it's switched on:** what it is in three lines (what, when and how far, never the address; ask to
      join and the host decides; once in, the address, the host's number and a check-in code), the switch, and
      "Off until you switch it on. 21 and over. You pick a place once; we don't follow your location."
    - **Once on:** "Near Baner · Change" and **Host a party** on the band. **Your parties** first (asked to join,
      or in), then **You're hosting** (your own coming parties, with how many asked to join; each opens its group
      in Splits, where the invite card, the requests and the door list are), then **Near you**.
    - The party rules, and "Stop showing me parties".
    - A Flatsplits-only account sees it locked until the 12 questions, like Discover.
    Demo suite `p27`.

    **The Parties feed, a party's page, hosting in one screen and the map (Kamal, 17 Nov,** with four recordings of
    a hangouts app: "Take the idea for parties nearby dont copy but make it awesome", "Also check how the party is
    created", "Check how the search happens on parties own discover page through maps. Can we build this also").
    The ideas are taken; the look, the words and the rules are ours. No photo is asked for anywhere.
    - **A party is a card with a cover.** The cover is drawn: a pastel panel (blue, apricot, pink or mint since 22 Nov), a string of lights and the kind's
      emoji (`pnCoverHtml`; the same party always gets the same cover). On it: **when, the way people say it**
      ("Tonight · 8 pm", "Tomorrow · 7:30 pm", "Saturday · 8 pm", from a week out "Sat, 28 Nov · 8 pm";
      `nearWhenChip`) and a **heart** that keeps the party on this phone (`state.partySaved`; nothing about it
      reaches the host or the server). Under it: the kind in small capitals (unless the title already says it), the
      title in the serif, the area and distance, how long it runs, the entry and who it's for, **how full it is**
      (a bar, "4 going", "2 spots left"; "going" is the guests from nearby the host has accepted, with their
      plus-ones), and the host. The title is the card's button and reaches over the whole card; the heart is a
      button of its own on top of it.
    - **Finding one:** a **search** over what, where and who; one row of **lenses** (All, Today, This weekend, Free
      entry, then each kind of party that is on near you, then Saved once you've kept one); and an **order**
      (Soonest first, Nearest first, Filling up).
    - **How was it?** A party you went to (the host accepted you) stays in your list for three days after it ends,
      with the thumbs up or down for the host (`fm_party_nearby` keeps it, marked `ended`). Before this it left the
      list the moment it ended, and the thumbs could only be reached from an old link.
    - **A party's page** (`dlgNear`) opens on its cover, then what to expect (the kind's line), how full it is, the
      host, the facts (when and how long, the area, the entry, who it's for and 21+, the house rules) and **how
      joining works in three steps** (ask; the host says yes; you get the address and a door code), then the
      request form as before. A bar at the foot ("Ask to join", with the entry and the spots) leads to the form
      until the form is in view. Once you've asked, where you stand (waiting; or in, with the address, the host's
      number and your check-in code) moves up to right under the cover.
    - **Host a party** (on the band, in the panel at the foot, in the empty list) opens **one sheet**
      (`openHostParty`): at its top **the card people nearby will see**, drawn again as you fill it in; then the
      kind (15, a tap each) and the title, the day (Today, Tomorrow, the week ahead, or another day), the start and
      how long (2 to 5 hours, or an open end), guests from nearby (2 to 50), who it's for, plus-ones, how far away
      guests can be (1 to 5 km), Free or a chip-in and what it covers, the private address (searched, so the pin
      is set), the area people see, house rules, and the party rules with the 21+ tick. What is missing is said in
      words, one thing at a time. Saving makes the party's group in Splits, saves the party and opens it to people
      nearby, in that order (`splitCreate`, `partySave`, `partyRulesAccept`, `partyOpenSave`; the server's checks
      are the ones it had), and the party shows under "You're hosting". A party for friends and flatmates only is
      still made from Splits ("New house party"; the sheet links to it), and a party made here is edited there.
    - **List or Map.** By "Near you": the same parties on a map (`drawPnMap`; Google Maps with the key, otherwise
      the bundled OpenStreetMap map, as everywhere in the app). Each party is a mark with its kind's emoji **in the
      middle of a circle about a kilometre across: the flat is somewhere in the circle, and the mark is never on
      it.** The server sends only that rounded spot (`zone` in `fm_party_near_json`: the pin to two decimals) and
      the app draws an 800 m circle round it; parties in the same square share one mark with a count. "You" is the
      place you measure from. Tap a mark: its parties on a card over the map; tap one for its page. The lenses and
      the search work on the map as on the list, and List or Map is remembered on the phone (`state.pnView`). The
      map shows the parties in reach of your place (hosts choose 1 to 5 km), not the whole city. If the map can't
      load it says so and the List still works; a party from a server that sends no zone stays off the map, and
      the line under the map says so.
    - What people nearby see is said where a host opens a party, in the help chat and on the privacy page: the
      area, how far it is and, on the map, a circle about a kilometre wide; never the address or a number until the
      host accepts.
    Database: `zone` in `fm_party_near_json`, and `fm_party_nearby` keeps a party you went to for three days after
    it ends. Checks: demo suites `p34` (the feed, the page, the host's sheet, the map), `p27`, `p9` and `p17`;
    `tests/db/parties-18-map-zone.sql`.
16. **FlatMart (everyone).** An OLX for flatmates: buy and sell furniture, beds, appliances, kitchen
    things, electronics, bikes and books with people nearby, so nobody pays full price to furnish a room
    and nobody dumps a fridge when they move out. Post in a minute: up to 4 photos, category, condition,
    price (or **give it away free**), "open to offers", area, and an optional **moving out by** date.
    Browse by city, category, free stuff or saved (♥) items, search, and sort by newest, price or your areas.
    Buyers **make an offer** (full price, −10% or −20% in one tap, plus a note). Same privacy rule as rooms:
    **numbers are shared only when the seller accepts**, then both get Call and WhatsApp; the item is marked
    reserved, then sold. Sellers can **drop the price**, which moves the item back to the top. Offers have
    their own tab and badge, with a notification for every new offer, acceptance or decline.
    My flat shows a shortcut to both ("You get back ₹1,240", "8 new things for sale near you this week").
    **Boost** (₹49): an item shows first in FlatMart for 3 days with a "⚡ Boosted" tag (boosting again adds 3 days).
    **Boost pack** (5 for ₹199): boosts to use on any item, any time. **Moving-out sale** (₹149): everything the seller
    has for sale, and anything they add until the date they pick (up to 30 days), on one page with one link
    (`findmeflatmate.com/#sale/<code>`) to share on WhatsApp, all shown first with a "📦 Moving-out sale" tag; the
    page works for people who aren't signed in (no numbers on it), and tapping an item asks them to sign in and
    brings them back. Changing a running sale's name or date is free.
    - **Pick-up and collected.** Once an offer is accepted, either side sets a pick-up time under the offer (the
      other side is told, and both get a reminder two hours before); **Collected** closes the deal and marks the
      item sold (`fm_market_pickup`, `fm_market_collected`).
    - **Take the lot.** A moving-out sale can carry one price for everything; the sale page offers it, one offer
      covers all the items (`bundle` on the offer), accepting reserves everything, collected sells everything.
    - **Price guide.** The sell form says what things like this went for: the middle half of accepted offers in
      the category over 6 months, in the city when it has 3 or more sales (`fm_market_price_guide`), and how many
      people nearby want one. An item unsold for a week gets "Drop to ₹2,600?" with one tap (the guide's lower
      quarter, else 15% off).
    - **Wanted.** A Wanted tab: "Riya wants: single bed under ₹3,000 · Baner". Anyone can post what they're after
      (up to 10 open), sellers get "I have one to sell", and the moment a fitting item is posted the person is told
      (in the app via `fm_market_want_matches`, push via the `fm_market_items_notify` trigger → `fm_market_want_audience`).
      Switched off "Show it on the Wanted list" it's a private **saved search** (also offered from an empty search).
    - **Trust.** Items show the seller's record (on FindMeFlatMate since, things sold here, the Pays-on-time
      badge); offers show the other side's deals done and since when.
    - **Share.** Items and sales have a share card like a home's (photo or category art, price, where, the link;
      `?i=<id>` opens an item), through the share sheet or download + WhatsApp + copy link. Bought boosts and sales are credits
    (`fm_profiles.boost_credits` / `sale_credits`, added by `fm_credit_order`) used by `fm_market_boost` and
    `fm_market_sale_start`; while charges are off (`fm_settings.charges_enabled`), both are free.
    **Requests**, **Messages** and **Saved** (the shortlist, a heart) sit as round buttons in the phone's top bar
    (Requests and Messages with their badges), next to the avatar for Account, so the bottom bar keeps the main
    places: Discover, Tribe, Parties, Splits and Market for seekers; My flat, Escape, Post, Parties, Splits and
    Market for owners. (Passes left the bar on 15 Nov: see "Where people see passes" under Pricing.) Tribe and Saved
    changed places on 15 Nov (Kamal: "Interchange the
    position of tribe and saved or shortlisted buttons on the app"): until then Tribe was a named button in the
    top bar and Saved a tab in the bottom bar. On a computer both are tabs in the top row, as before.

17. **Search together as a tribe.** The ♥ shortlist is saved to the server and shared inside a tribe (up to 3
    people). When anyone in the tribe taps ♥, the others see it in Saved under "Shortlisted by Riya", on the
    home's card ("♥ Riya shortlisted this") and in "Your tribe's shortlist" on the Tribe tab, and get a
    notification. **Search together** sets Discover to every tribe member's areas at once.
18. **PAN India.** City pickers list the 10 big cities first, then 45 more under "Other cities", and "Another
    city…" takes any name. Onboarding has an "Other city" option: a box to type in with the other cities as chips
    under it. The chips follow what you type (names that start with your letters first; names that only contain
    them once you've typed three), and any name can be typed and continued with. The box has no pop-up list of its
    own: the phone's list used to open over the chips, the keyboard and Continue (Kamal, 16 Nov), and on a phone the
    keyboard waits until you tap the box. `p31` checks it. Areas aren't limited to the built-in lists:
    "+ Add area" (Discover and onboarding) and the area boxes on the post and FlatMart forms search any
    neighbourhood through OpenStreetMap.
19. **Search by place, on a real map.** Discover opens with a search bar like the property sites: the city,
    then **"Search locality, landmark, society or metro"** with suggestions as you type (and "Use my current
    location"). Pick a place and you see homes **within 1, 3, 5, 10 or 20 km**, nearest first, each card saying
    how far it is ("1.2 km from Hinjewadi Phase 1"), as a **List or a Map** with price pins (green for 80%+
    vibe matches; tap one for the home). Picking a place in another city switches the city. The search runs on
    the server (`fm_search_near`): homes with a pin within the distance, plus unpinned homes in that area.
    Posting a room starts with **"Where's the flat?"**: one search fills in the city, area, PIN and building
    and drops the pin. **Google Maps:** with `FM_CONFIG.googleMapsKey` set, every map and place search in the
    app is Google's (Maps JavaScript API + Places API (New), suggestions limited to India and biased to your
    city); without a key, the same search uses OpenStreetMap (Photon search, Leaflet maps). The two are never
    mixed. See "Google Maps" under Go live.
20. **Maps with a precise pin.** Owners pin their building by moving the map under the pin (or search, or
    "I'm there now"). The exact pin is private: people the owner accepts get it with directions in Google Maps.
    Everyone else sees a circle about a kilometre wide around a rounded location.
21. **Back button.** The phone's back button closes an open listing or panel first, and on phones the close
    button is a back arrow at the top left.
21. **Vibe Card (flatmate type).** The 12 living-style answers become a type to share: a rhythm from the
    bedtime answer (Early Bird, Midnight or Night Owl) plus the most distinctive habit (Pet Parent, Chef, Host,
    Neat Freak, Bookworm, Social Butterfly, Homebody, Foodie, Introvert, Free Spirit, Go-Getter or All-Rounder),
    e.g. **🦉🍳 The Night Owl Chef**. The card is a story-sized image (1080 × 1920) with the type, a line about
    how they live, six habits and, for a seeker with a city, how many homes there match 80%+.
    - **Share:** Android's share sheet in the app (WhatsApp, Instagram...), the phone's share sheet on the
      website, or download + WhatsApp + copy link on a computer. The link is the website with
      `?vibe=<answers>&n=<first name>`: the 12 answers and the generation, nothing else.
    - **The quiz and the friend's side:** the website shows the quiz under the headline (and "Neha is The
      Night Owl Chef" when they came from a friend's link): the 6 core questions, the generation and an
      optional first name. Then **their number and a code**, so the answers are kept: the card shows right
      after sign-in, the answers and name are saved to the new profile, and sign-up skips them. The card
      shows "You and Neha: 87% match", the answers they share and the full compatibility view.
    - **In the app:** the end of a seeker's sign-up reveals their type, Discover shows it once (until they
      share or hide it), "How you live" on Account shows it, and **My Vibe Card** in Account settings opens
      it (owners take the quiz for themselves). A signed-in seeker who opens a friend's link sees the match
      straight away.
21a. **Photos are beautified on the phone before upload.** Light, colour and sharpness only: the photo's own
    orientation data, levels, a lift for dark rooms, a light sharpening, then 1600 px. Every pixel gets the same
    treatment, so nothing in the room is removed, added or moved, and an already bright photo keeps its brightness.
    The original is kept until posting: each thumbnail has "Use original" / "Use enhanced", per photo. (FlatMart
    photos are not touched.)
21c. **Room details.** For a private room, a shared room or a flatmate listing, three one-tap questions sit under the
    room type in the posting form: Washroom (attached / shared), Balcony (yes / no), Master bedroom (yes / no). All
    optional; a whole flat skips them. The answers show on the home's page next to the type as short labels
    ("Attached washroom" or "Shared washroom", "Balcony", "Master bedroom"; a "no" says nothing), and the Filters
    panel has three optional ticks under "The room" (off by default; a whole flat always passes them). Saved on the
    listing as `room` ({washroom, balcony, master}, checked by `fm_clean_room`); listings from before have nothing set
    and show nothing. In India these three move the rent as much as the area, so seekers ask them first.
21d. **Easy posting.** Step 1 of the posting form keeps only what a seeker decides on: what is offered, the three
    room questions, where the flat is, rent, deposit, flat size and photos (about one and a half phone screens; only
    the area and the rent have to be filled). The rest waits behind one **More details** row that says what is
    assumed while it is closed ("Semi furnished · Anyone · Available now · Bachelors welcome"): move-in date, who it
    is for, furnishing, bachelors, amenities, the monthly costs (folded on their own) and the title. The title is
    optional: left empty, it is written from the answers ("Private room with attached washroom in a 2BHK in HSR
    Layout"), and the title box shows the one that will be used. A gap inside the closed row opens it; editing a
    listing opens it so the owner sees everything that is set.
22. **Listing strength and editing.** My flat scores each listing out of 100 (3+ photos 30, a description of
    80+ letters 20, 3+ amenities 10, who lives there 15, the household's living-style answers 15, a map pin 10;
    whole flats skip the household parts, and a room nobody lives in skips the living-style answers) and lists what's missing as buttons ("+ Add photos of the room,
    kitchen and building") that open the **editor** at the right step. **Edit listing** is the Post form
    filled in: the room, the photos (kept ones can be removed, new ones added, 6 in all), the household
    and the description change; the name, number and address stay as posted (shown locked), and the map pin
    can move (`fm_update_listing`: own listings only, own photos only, a delisted listing can't be edited).
22b. **Listing cards.** The card says what decides a tap: the rent and the match ring on the photo; under it the
    title, area and expenses, the people living there, one highlight (shared interests or bachelors welcome),
    "New this week" for a home posted in the last 7 days and a fast reply line. The last line says who listed it
    and the promise: "Listed by a flatmate who lives here" for a room in a flat with people living in it,
    "Owner-listed" for a whole flat, a room nobody lives in yet, or a lister who said they don't live there
    ("Do you live in this flat?"), then "your number is shared only if you
    both say yes". Furnishing, move-in date, deposit and when it was posted are on the home's page, not the card.

23. **Reply speed.** From the owner's median time to answer seekers' requests over the last four months
    (`fm_reply_hours`, returned as `reply_hours` by the search and listing functions): **⚡ Replies within
    hours** (6 h or less), **Usually replies within a day** (30 h) or **Usually replies in a few days** (80 h),
    in the listing header and in the compare table; slower owners get no line. Cards show only the fastest
    ("Replies within hours"), never a slow one. Owners see their
    own line on My flat, and requests waiting more than a day bring a banner on My flat and Requests plus one
    notification a day ("Arjun is waiting for your reply").
24. **Compare saved homes.** With two or more saved homes, **⇄ Compare side by side** on Saved turns the
    shortlist (first 5) into a table: rent, monthly expenses, deposit, to move in, vibe match, distance
    from your areas, the owner's reply speed, type, furnishing, who it's for, available from, bachelors,
    posted. The best of each number is marked ✓; a column heading opens the home.
25. **Share a home.** The share button on a listing (and **Share** on My flat) draws a 1080 × 1350 picture:
    the cover photo or the illustration, type and size, the title, area, rent with expenses and deposit, the
    details as chips and, for a seeker, "87% vibe match with me". Shared like the Vibe Card (Android's share
    sheet in the app, the phone's on the website, download + WhatsApp + copy link on a computer). The link
    is `findmeflatmate.com/?l=<listing id>`: it opens that home once the person is signed in.
26. **Invite friends after the first yes.** When an owner first accepts a seeker's request, Discover and
    Requests show a one-time card ("Your first yes. Know someone else hunting for a room?") with **Share my
    link** (the referral link, every 2 friends who join = 1 free contact) and **Not now**.

Demo mode has **100 sample homes**: 12–13 in each of the 8 cities, one per neighbourhood, with
realistic rents, flatmates, interests and per-room expenses (addresses are made up). The other side is simulated: sample owners reply about 6 seconds after a request
(they accept a match of 60% or more), and a sample seeker asks to meet a flat about 8 seconds
after you post it. Sample seekers (24 per city) answer an owner's invite after a few seconds: yes to a
strong match, no to a weak one, and no reply in between. Build your tribe: up to 6 sample seekers who
match your vibe 70%+, and up to 4 between 30% and 69%, appear about 5 seconds after onboarding; a third of the
strong ones say yes first, and the rest answer your yes within seconds (yes to a 74%+ match). Two sample owners also invite a new seeker about 12 seconds after onboarding. Flatsplits has a "try it with a sample
flat" button (two flatmates and a month of expenses; one of them adds another expense 15 seconds later), and FlatMart has
80 sample things for sale across the cities. Sample sellers accept an offer of 80% of the price or more after about
6 seconds, and a sample buyer makes an offer about 8 seconds after you post something.

## Messages (after a yes)

Kamal, 10 Nov: people chat inside the app once they're connected, never before. A conversation opens from
**Message** on an accepted room request or invite (Requests, and the home's page), the tribe card once bonded,
an accepted FlatMart offer (Offers), and a Flatsplits group (**Group chat**, everyone in it with an account).
All chats are under the chat icon in the top bar (Messages), with the unread count; a push goes to the others
when the app is closed (`fm-notify`, `thread_message_id`; open = `messages`).

Database: `fm_threads` (one per connection: `request_id`, `tribe_id`, `offer_id` or `group_id`, each deleted with
it), `fm_thread_messages` (1 to 1,000 characters, HTML stripped), `fm_thread_reads`. Who's in a conversation is
worked out from the connection each time (`fm_thread_people`): an approved request (seeker and lister), a bonded
tribe link, an accepted offer (buyer and seller), the group's members by phone. So someone who leaves a tribe or a
group can't read it any more, and nobody can before the yes (`fm_thread_open` says `not-yet`). Functions:
`fm_thread_open`, `fm_thread_get` (last 200, marks read), `fm_thread_send` (30 an hour, 60 a day; a first message
to someone new, 5 an hour, 10 a day), `fm_thread_list`. Messages go when the account goes. Demo mode: the other
person answers once, a moment later.

**Quick messaging** (Kamal, 15 Nov: "make the messaging quicker"). On a normal mobile connection a chat used to
take two answers from the server before it showed anything, sending locked the box for two more, and the other
person's message could take 5 seconds to show. Now:
- **A chat opens the moment it's tapped.** It shows what was read last time (`msgSeen`), or its name and "Opening
  the chat…", and fills in when the server answers. The phone remembers which chat goes with which connection
  (`state.msgIds`, also learnt from the list of chats), so a Message button needs one call, not two.
- **A message shows the moment it's sent**, marked "Sending…", and the box is free for the next one. Messages go
  to the server behind the scenes, one at a time and in order (`msgOut`, `msgPump`).
  - Each message carries its own id (`fm_thread_send(p_thread, p_body, p_id)`), so one that did arrive is never
    saved, counted or notified twice when it's tried again.
  - When the connection dropped, the app tries again by itself (after 1.5 seconds, then 4). A message that still
    can't go, or that the server refused (too many, paused, blocked), says **Not sent** with **Try again** and
    **Remove**; the ones typed after it wait behind it, so they never arrive out of order.
- **While a chat is open it asks every 2 seconds** (it was 5), and only for what's new:
  `fm_thread_get(p_thread, p_after)` returns the messages from that moment on, and the app adds them as new bubbles
  without redrawing the rest (so a screen reader hears the new message, not the whole chat). It asks from 15
  seconds before the newest message it has, because two messages sent in the same moment can be saved in the other
  order. After 2 quiet minutes it asks every 5 seconds; a closed chat asks nothing. Opening a chat always reads
  the whole of it once (the last 200).
- **"Read" is written only when there is something new to mark** (`fm_thread_get`), so asking every 2 seconds
  doesn't write to the database every 2 seconds.
- **The count on the chat button** is checked every 20 seconds (it was 60) while the app is open, with a short
  notice ("New message · Room in Baner"); on the Messages screen the list itself is brought up to date.
- **The chat fills the screen** (Kamal, 15 Nov: "why is it showing so much blank space down"): the messages take
  all the room and scroll, the newest at the bottom, and the box to write in stays at the bottom, above the
  keyboard. It used to sit right under the last message with the rest of the screen empty.
- An app from before this keeps working: it calls `fm_thread_get` and `fm_thread_send` without the new arguments
  and gets what it always got. Should the app ever be ahead of the database, it falls back to those plain calls.
- Nothing of one account's chats stays in memory for the next number on the same phone, or after a block
  (`msgForget`).
Not used: a live connection to the server (Supabase Realtime); asking every 2 seconds is simpler and can be tested
here. The limit of 30 messages an hour and 60 a day is unchanged; it may be low for people who chat a lot.
Checks: `tests/demo/p29.test.js` (against the stand-in server) and `tests/db/parties-16-quick-messages.sql`.

## Match reasons and scam flags (Kamal, 15 Nov)

- **Match reasons:** next to the match %, home cards and tribe cards say "N things in common · No smoking · Tidy most
  days · Quiet home" (`matchReasons`). The most important answers come first: food, smoking, sleep, cleanliness,
  pets, then guests.
- **Scam flags** (`scamFlag`, rules that run on the phone): a message from the other person, or a listing's
  description, that asks for money up front gets a calm warning. Examples are a "token", an "advance", a "booking
  amount", paying by UPI, GPay or Paytm, a QR code, or sharing an OTP.
  - The warning: never pay before you've visited and met them, and FindMeFlatMate never asks you to pay anyone.
  - Your own messages are never flagged, and ordinary chat ("transferred to Pune", "deposit at move-in") isn't
    either.

## The Move-in kit (Kamal, 15 Nov)

After a yes, the accepted room request (on both sides) and a bonded tribe get **🔑 Move-in kit** (`dlgKit`). It has
three parts:
1. **A flatmate agreement**, filled in from the home and the answers: names, rent and deposit each, the day rent is
   due, the move-in date, how bills are split, notice, and house rules taken from the household's answers (smoking,
   guests, cleaning, food, pets, quiet hours, groceries).
   - Everything can be edited, and the agreement updates as you type.
   - "Share the agreement" uses Android's share sheet in the app, the phone's share sheet on the web, or WhatsApp.
     There's also Copy.
   - It says it's a simple understanding between flatmates, not a rental agreement with the owner.
2. **A move-in checklist** of 10 things: visit together, meet everyone, see the owner's ID and agreement, get a
   receipt for the deposit, photos on move-in day, meter readings, keys, Flatsplits, emergency contacts, a cleaning
   rota.
3. **Rent and bills:** straight to Flatsplits.

It all stays on the phone (`state.kits`). There's no database change.

## Report and block

Kamal, 10 Nov. **Report or block** is on a chat (and **Report** on each of the other person's messages), people's
cards (Requests, Escape, Tribe, FlatMart offers), a home's page and a FlatMart item. One step: pick a reason
(harassment or threats, scam or asking for money, fake listing or profile, inappropriate content, I feel unsafe,
something else), an optional note, and "Also block" (on by default); or **Block** on its own. The app sends what
was tapped and its id (`fm_report(p_kind, p_ref, …)`, `fm_block(p_kind, p_ref)`); the server works out who that is
(`fm_block_target`), so no account ids reach the page.

**Blocking** (`fm_blocks`, checked by `fm_blocked` both ways, silently): no messages (a one-to-one chat closes for
both; the other side reads "You can't message this person", never "blocked"; in a Flatsplits group their messages
are hidden from each other), no requests (`fm_request` says `listing-not-found`), invites (`fm_invite`:
`seeker-not-found`), FlatMart offers or tribe yeses; their listings, items and nearby parties disappear for each
other (`fm_search`, `fm_search_near`, `fm_listing_get`, `fm_market_search`, `fm_party_cant_see`), and they leave each
other's Escape, seeker alerts and Tribe lists. A tribe already bonded stays until someone leaves it. No message
pushes between them. **Account → Blocked people** lists them, with Unblock (`fm_my_blocks`, `fm_unblock`).

**Reports** (`fm_user_reports`) keep the reason, the note, and a copy of what was reported (a message's text, a
listing's or item's title, a request's or offer's note), so they survive it being deleted; kept two years, and
kept (without the link) if either account is deleted. **Reports from two different people pause someone's
messages, requests and invites** (`fm_user_restricted`; the app says "paused while we look at a report") until
Kamal has looked, the same as for parties nearby.

**For Kamal** (Supabase → SQL editor): `select * from fm_safety_review_list();` lists everyone with reports from
chats, profiles, listings, FlatMart and parties, with the reasons, the latest copy and whether they're paused.
`select fm_safety_clear('<user_id>', 'what you decided');` lifts the pause (and the parties block). Signed-in
people can't call either. **Messages** are limited to 30 an hour and 60 a day, and first messages to someone new to
5 an hour and 10 a day.

## Notifications and urgency

- **Owner:** a notification the moment someone asks to meet ("Riya wants to meet you · 92% match"), and
  once a day while requests have waited more than a day ("2 people are waiting for your reply"), so they
  keep their reply-speed line. Also when a seeker who fits starts looking in the listing's area
  ("Riya just started looking in HSR Layout · 84% match").
- **FlatMart:** a fitting item for one of your wants ("₹2,800: Single bed in Baner"), the other side setting a
  pick-up time, and a reminder two hours before a pick-up.
- **Seeker, when accepted:** "Asha said yes! Call now", with how many others asked about the home.
  A **Call now, before it's rented out** card with a red dot stays at the top of Discover and Requests
  until they tap Call, WhatsApp or "I've called". If they haven't called after 2 hours (1 minute
  in demo mode) they get a "Don't lose this room" reminder.
- **Seeker, when declined:** a gentle "Not this time", pointing back to their other matches.

- **Seekers, new homes:** a new listing that fits what you're looking for (city, areas, kind, 70%+ vibe,
  or a whole flat sized for your tribe): "New whole flat in Baner", or "A 2BHK for your tribe in Baner"
  (`fm_listing_alerts` in the app; `fm_listing_audience` + the `fm_listings_notify` trigger for push).
- **Tribes:** new 70%+ matches, someone saying yes, someone joining your tribe ("Riya is joining your
  tribe", and "Riya joined your tribe" for the others), and anyone leaving.
- **Help tickets:** when the team changes a ticket's status or replies.

**Help & support.** A Help button (bottom right) opens a built-in assistant. It uses no AI service: everything
runs on the phone, and nothing typed there leaves it until a ticket is sent. It answers questions about the app
with buttons to the right page, and files **reports** (a broker, a fake listing, a scam, harassment, spam) and
**grievances** (payment, account, listing, privacy, a bug) step by step as tickets with a code (`FMF-XXXXXX`), up
to 10 a day per person.

Rebuilt on 15 Nov (Kamal: "fix the chat bot, make it much better"). It used to count any keyword it saw, so "how
do I message the owner" got the answer about listing a room, and most everyday questions (the sign-in code,
passes, blocking, saved homes, visits) got "I'm not sure". How it works now (`HB_TOPICS`, `hbRank`, `hbReply`):
- **About 60 topics**, written from the app as it is: sending a request, no reply yet, a no and "Compromise and
  ask again", what to do after a yes, messages, visits, the Move-in kit, saved homes and compare, tribes, the
  Escape, listing and editing a room, "my room is rented", getting more requests, the vibe score and changing
  answers, passes and free contacts, payments and refunds, signing in, changing a number or a name, the account,
  avatars, hiding, privacy, safety, brokers, blocking, Flatsplits, the Pays-on-time badge, party invites, parties
  nearby, FlatMart, the map, cities, notifications, inviting friends, the Android app, and more.
- **Words have weights.** What's typed is first made plain (small letters; "log in", "sign-in" and "login" as one
  word; "didn't", "isn't", "nahi" as "not"). Each topic has its own words: a phrase that settles it counts 3, a
  word 2, and a word half the app shares ("room", "owner", "pay") only 1, so it can break a tie but never decide
  alone. A tie goes to the longer phrase ("leave my tribe" over "tribe"). A topic that belongs to people looking,
  or to people with a room, counts a little more for them. A long word one letter off still finds its topic
  ("notifcations").
- **Answers are personal where it helps:** your free contacts or your pass, looking for a room or filling one,
  signed in or not, in the Android app or on the website, charges on or off. They use the app's own button names.
- **Never a dead end.** When two topics are close it answers the likelier one and offers the other ("Or: …").
  When it isn't sure it says so and offers its best guesses and a person.
- **A search is a search:** "room in Pune under 15k" is offered as a search on Discover (`parseTalk`).
- **"It's not working"** on any topic offers "Tell the team", which starts a grievance with the right kind filled in.
- It says nothing about how sign-in codes are made or checked; while sign-up is open to a few people at a time
  (`FM_CONFIG.testLogin`), the sign-in answer says a code may not reach you yet.
- **Adding a topic:** one entry in `HB_TOPICS` (`t` its name on a button, `k` its words with `!` for 3 points and
  `?` for 1, `say`, `acts`). Add a question for it to the list in `tests/demo/p29.test.js`. "My tickets"
shows the status and the team's reply. **The team** works tickets in Supabase → Table Editor → `fm_tickets`:
set `status` (`open`, `in_review`, `resolved`, `closed`) and write `reply`; the person is notified. Reply
within 24 hours and resolve within 15 days (India's IT Rules); the grievance officer is named in the privacy policy.

How they're delivered:
- **App open or in the background:** system notifications straight away, in the Android app
  (native, Android 13+ asks for permission) and in browsers that allow notifications.
- **App fully closed:** Firebase Cloud Messaging. This needs a one-time setup, see
  "Push notifications" under Go live. Until then the Android app builds and works without it.

## Search and filters

**Search like you'd talk** (Kamal, 15 Nov): the Discover search box also reads plain sentences, such as "room near
Koramangala under 15k, veg", "women only flat in Pune" or "shared room in HSR Layout below 10000, no smoking".
- `parseTalk` turns the words it knows into the usual filters: budget (under, below, between, 15k), what kind of home,
  women or men only, veg kitchen, no smoking, no alcohol, pets, furnishing, city (including other names such as
  Bangalore and Gurgaon) and area.
- Whatever place is left over goes to the place search ("near HR College").
- A short message says what was understood.
- It all runs on the phone, with no outside service.

**Looking for** (asked at sign-up, changeable on Discover): it decides which homes come first.
**Private room:** private rooms (and "flatmate wanted"), then whole flats. **Shared room:** shared rooms, then
private rooms, then whole flats. **Whole flat:** whole flats, then private rooms. **Any:** everything, as one
list. With a choice, results come in groups with headings, and inside each group the **best vibe match comes
first, then the nearest** (to the searched place, else the nearest chosen area, else the city centre). The kinds a
choice leaves out (shared rooms, for someone after a private room) aren't hidden: they come in the "More homes"
block under the list, like the homes outside your filters (see "Every home, best vibe match first").

A **place search** (locality, landmark, society, metro station) with a distance (1 to 20 km), or the city
and **any number of areas** (set during onboarding, changeable any time in Filters, with "+ Add area"; none
picked means the whole city), plus a **Filters** panel: budget band or exact min/max (all-in), room type, who it's open to,
furnishing, move-in date, must-have amenities and house rules (veg-only kitchen, no smoking, no
alcohol, pet-friendly). There is no filter on the vibe score. It shows a live count ("Show 7 homes"), active
filters appear as removable chips, and everything is remembered. When nothing matches, the app
suggests the single change that brings most homes back ("Remove “No smoking” (6)").
Discover keeps no area or quick-filter chips above the results (Kamal, 10 Nov: the map already shows where homes
are, and it opens the space): areas, Women only, Veg kitchen and the rest live in Filters, and only the ones you
chose show, as removable chips.

**Women only / Men only** (in Filters; Kamal, 10 Nov) means homes where only women
(men) live and only women (men) are welcome, not just "open to women". A home counts when the listing says
"Women only" and it's a whole flat (or nobody lives there yet), or everyone living there is a woman: the lister
by their own profile gender, and each other person by the **Woman / Man** the posting form asks for them
(required; saved with the household as `flatmate_genders`). A lister who answered "Do you live in this flat?"
with No is not one of them: their own gender doesn't count, and every person living there has a Woman / Man. Rule: `fm_home_gender` in schema.sql (used by
`fm_search`, `fm_search_near`, `fm_listing_get` and `fm_my_listings`, which return it as `home_gender`) and
`homeGender` in the app (demo mode). "Open to anyone" homes and mixed homes never show. Older listings that
haven't said who lives there (or whose lister hasn't set their own gender) come in a separate block under the
results, "Open to women; who lives there isn't confirmed"; a lister who lives there alone counts from their
own gender. Once the owner adds who lives there, the home moves up. Qualifying homes say **Women-only home**
(or Men-only home) on the card and the home's page; the chip counts are the homes you then see above the block.
The posting form says, under "Preferred", to pick "Women only" only if everyone living there is a woman.

## Speed

Kamal, 15 Nov: "the app is slow". Measured on a phone-sized browser slowed down four times, against a stand-in
server that takes 250 ms per call (a normal mobile connection): nothing showed for 1.1 seconds and the first homes
came at 1.4 seconds; every tab change asked the server 4 to 8 things, some of them twice, in up to three rounds.
After the changes below: the app's frame shows at about 0.4 seconds and the homes at about 1 second (on a slow
connection, 600 ms per call: 0.4 and 1.75 seconds, where it was 2.2 and 3.4), and going back to a tab asks the
server nothing. What was changed, and what to keep in mind:

- **The first screen doesn't wait for the server.** At start-up the page used to stay blank until the server
  client had loaded and "who am I" (`fm_me`) had been answered, twice in a row. Now `boot` draws the first screen
  straight away from what the phone remembers (the welcome page for a new visitor, the app's own frame with grey
  placeholders for someone signed in), and the screen's own calls go out at the same moment as `fm_me`, which is
  asked once. If the server's answer changes anything the screen was drawn from (`bootSig`: signed out, another
  role, new answers, contacts), the screen is drawn again; otherwise it stays.
  - Until the client is ready, `api` is `waitingApi`: every call simply waits for it. Nothing can reach the demo
    data by being early (live mode never shows demo data).
  - The one-time questions (18 or older, gender) wait until the server has answered (`serverSaid`), because the
    phone's copy may be older than the server's.
  - Whether charges are on is remembered between starts (`state.chargesOn`), so the first screen is right at once.
- **Answers are kept for 20 seconds** (`readKeep` in `makeLiveApi`). The lists the screens read again and again
  (`KEPT_READS`: homes, requests, tribe, messages list, your listings, people looking...) are kept that long, so
  going back to a tab asks nothing, and two screens asking the same thing at the same moment share one call.
  - Any call that changes something empties the lot, so a list read after a change is always new. A call counts
    as a change unless it is named in `KEPT_READS`, `QUIET_READS` (reads that aren't kept) or `NARROW_WRITES`
    (small notes that touch one list). **When you add a server function, add it to the right list**; left out, it
    is treated as a change, which is safe but makes the next screen ask again.
  - The 30-second check for news always asks the server, and so does coming back to the app or tapping a
    notification (`api.fresh()`).
  - Each caller gets its own copy of a kept answer.
- **Lists aren't redrawn when nothing changed** (`setHtml`): no flicker, and the cards don't slide in again.
- **The typefaces are in the app** (`vendor/fonts`: Urbanist, and DM Serif Display for headings; Plus Jakarta Sans,
  the older typeface, is kept only as a stand-in; SIL Open Font License, texts alongside). The two the first screen
  needs are preloaded. It used to be a stylesheet from Google Fonts in the page's
  head, and nothing could show until that had answered.
- **Scrolling does no work unless something changes.** The scroll handler only compares numbers (`bandApply`);
  the measuring happens when a screen shows or the phone turns (`bandSync`). `packText` (the "More" links) reads
  the page, then writes, then measures once, instead of once per paragraph, and ignores changes inside the bars.
- Screens fade in over 0.16 s (it was 0.28 s, which read as a wait).
- Tried and left out because it measured no gain: `content-visibility` on the cards. (Compacting the page, which
  the website and the Android build both already do, makes it smaller but starts no faster.)

The checks are in `tests/demo/p28.test.js`, which runs the real page with the live backend on against the stand-in
(`tests/demo/stub/supabase-stub.js`), so the order and number of calls are checked, not just the look.

## What makes it different

- **Vibe match.** Seekers answer 12 living-style questions. Owners describe their household with the same questions,
  plus who lives there. Every flat shows a match %, what fits and what might clash, and seekers
  can sort by best match.
- **Private room, shared room or whole flat.** Shared rooms (twin sharing) are a listing type of
  their own, and seekers can filter for them.
- **Rent is just rent.** Expenses are listed per room and never added into it: the owner ticks
  what applies (maintenance, electricity, water, Wi-Fi, cooking gas, cook, maid, parking) and
  enters the room's amount, or "as per use" for electricity, water and gas. Cards show the rent
  on the photo ("₹14,000 /month") and "+ ₹1,500 expenses" after the area. Budgets, filters and sorting use rent only.
- **Proper address + Google Maps.** Flat/house no., building, street, area, landmark, city and
  PIN code (checked). Owners can preview the pin on Google Maps before publishing. Seekers see
  the area on a map; the exact address, map and directions appear once the owner accepts.
- **Save before you spend.** A free ♥ shortlist, so seekers decide which owners to ask.
- **Owners choose who they meet.** Numbers are only shared after the owner accepts a request.
- **Photos loop.** Swiping on from the last photo of a listing brings you back to the first, and swiping back from
  the first shows the last (a copy of each end photo sits just past the other end; landing on it jumps to the real
  one). The dots, the counter and the arrows count only the real photos.
- **Illustrated rooms.** Listings without photos get a drawn room in place of a blank tile.

## Pricing

Prices exclude GST: 18% is added at checkout (`fm_settings.gst_percent`), and the Passes pop-up shows
both, e.g. ₹500 + ₹90 GST = ₹590. Plans are one-time passes, not auto-renewing subscriptions.

| Who | What | Price |
|---|---|---|
| Owner | Post listings with photos and flatmates | Free |
| Owner | The Empty Room Escape: the first invite for each listing | Free |
| Owner | **Escape Pass**: invite as many people as you like for 7 days | ₹500 + GST |
| Owner | **Featured listing**: first in its area for 7 days (built, switched off for now) | ₹199 + GST |
| Anyone | **FlatMart Boost**: an item first in FlatMart for 3 days | ₹49 + GST |
| Anyone | **Boost pack**: 5 boosts to use any time | ₹199 + GST |
| Anyone | **Moving-out sale**: all your items on one shareable page, shown first until your moving date (up to 30 days) | ₹149 + GST |
| Seeker | Browse, vibe matches, rent and expenses, Vibe Card, Flatsplits, FlatMart | Free |
| Seeker | Welcome gift: 5 contacts, each used only when an owner accepts | Free |
| Seeker | **Room Pass**: 30 days of unlimited requests; accepted requests don't use contacts. If no owner accepts in those 30 days, 15 more days free (once) | ₹500 + GST |
| Seeker | **Tribe Pass**: 7 days to send tribe requests. Accepting one is always free, so one pass makes the tribe | ₹500 + GST |
| Seeker | **Premium**: 60 days of Room Pass + 14 days of Tribe Pass | ₹1,500 + GST |
| Everyone | **Referrals**: every 2 friends who sign up with your link (`?r=<code>`) and finish signing up (a seeker's 6 core answers, or an owner's first listing) earn 1 contact, up to 5 | Free |

The rules live in the database (`fm_request`, `fm_decide`, `fm_tribe_answer`, `fm_invite`,
`fm_set_referrer`), so the app can't be tricked past them. Prices and what each plan gives are rows in
`fm_plans` (e.g. `update fm_plans set base_paise = 60000 where id = 'room30';`; switch Featured on with
`update fm_plans set enabled = true where id = 'featured7';`). The free invites per listing and the
Room Pass extension are `fm_settings.free_invites` and `fm_settings.guarantee_days`.

**Where people see passes** (Kamal, 15 Nov: "remove the passes from bottom bar and pop up wherever the same is
required. It should be in profile near the account name"). There is no Passes tab and no Passes screen:
- **By your name in Account:** a **Passes** button next to "Make your avatar". With a pass on it says which and for
  how long ("Room Pass · 13 days left"), and the passes you own are listed right under it. A Flatsplits-only
  account has no button (it has nothing to buy a pass for). The Passes row lower down in Account opens the same.
- **A pop-up wherever a pass is needed** (`openPay`, `dlgPay`): asking for a room with no contacts left, teaming up
  without a Tribe Pass, a second invite for a listing, the reminder card and the help bot's "See passes". It opens
  over the screen you're on, says why it opened, and after paying carries on with what you were doing. On a
  computer it is wide enough for the three passes side by side, each with its tag ("Most popular") on its top edge.
- An old link or notification that points at `#plans` lands on your home screen with the pop-up open.

Until a pass is bought, now and then (at most once a day; every minute in demo mode) a gentle nudge arrives as a
notification and a card on Discover / My flat, benefit-first ("7 homes in Pune match your vibe",
"An empty room costs rent every day") and opening the pop-up. Nudges stop for good once a pass is on.

**Everything free for a while:** `update fm_settings set charges_enabled = false;` The app reads it
(through `fm_me`): paywalls and nudges disappear, and the Passes pop-up says "free while we test" with
"Coming soon" buttons.

**Payments (Razorpay):** `supabase/functions/fm-pay` creates the order for a plan (price + GST), checks
the payment signature and grants the plan (`fm_credit_order`; the webhook is a backstop). It needs
three secrets under Supabase → Edge Functions → Secrets: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and
`RAZORPAY_WEBHOOK_SECRET`. For testing, use Razorpay's **Test Mode** keys (Dashboard → Test Mode →
Account & Settings → API Keys) and its test cards or UPI `success@razorpay`; no money moves. Until
the keys are set, buying shows "Payments aren't switched on yet". GST can only be charged once the
business is GST-registered; invoices need the GSTIN.

## Avatars (Kamal, 13 Nov)

**A cartoon of yourself that you build**, shown where your initial used to be. It is never a photo and never guessed
from your name or anything else.

**The studio** (Kamal, 22 Nov, with a screen recording of another app's avatar builder: "Can we make the avtaar
saction more advanced"). It replaces the one-screen maker of 13 Nov.
- **Taken from the recording:** the whole person standing on a stage; tabs with a grid of choices that change the
  figure as you tap; undo and redo; complete outfits; and a "ready" moment at the end.
- **Not taken:** the selfie that starts it there (an avatar here is never a photo, and nothing is guessed; reading
  a face would also mean handling face pictures), and that app's artwork. Ours is our own drawing, made richer.
- **The screen** (`dlgAvatar`, the whole screen on a phone): Skip (or Cancel), the title and **Save** on a pastel
  band; the figure on the stage with **Undo**, **Redo** and **Surprise me**; under it a sheet with eleven tabs.
  The stage moves in on the face for Skin, Hair, Face, Beard, Glasses and Headwear, and shows the whole person
  for the rest. Every choice is drawn on your own figure, with its name under it.
- **The tabs:**
  1. **Looks:** twelve whole people to start from. You pick one, or none;
  2. **Skin:** six tones;
  3. **Hair:** 15 styles (short, buzz cut, quiff, side part, spiky, curly, afro, pixie, bob, wavy, long, ponytail,
     bun, braid, bald) in 8 colours (grey, white and auburn among them);
  4. **Face:** eyes (5), eyebrows (4), mouth (5);
  5. **Beard:** none, stubble, moustache, goatee, short, full, with its own colour (a grey beard under dark hair);
  6. **Glasses:** none, round, square, thin, sunglasses;
  7. **Headwear:** none, cap, beanie, hat, hijab, turban, with its colour; and earrings (none, studs, hoops);
  8. **Outfits:** twelve complete ones (a top, bottoms and shoes in one tap);
  9. **Top:** T-shirt, shirt, hoodie, sweater, jacket, varsity jacket, blazer, kurta, dress, in 16 colours;
  10. **Bottoms:** jeans, trousers, joggers, wide-leg, shorts, skirt, in 10 colours. In a dress the tab says so,
      and picking bottoms changes the top to a T-shirt;
  11. **Shoes:** sneakers, boots, loafers, sandals, in 5 colours.
- **It starts neutral:** a plain figure with no face. No skin tone is picked for you; until you pick a look or a
  skin tone only Looks and Skin are open, and Save waits. "Surprise me" picks everything at once, only when asked.
- **"Your avatar is ready!"** after Save: the whole person waving, the round one beside it (as it shows on your
  cards, with your flatmate type), and **Change outfit**, **Edit avatar**, **Done**.
- **Two drawings of one person:** the round one (head and shoulders, with the flatmate type's scene and prop) is
  what every list, chat and the Vibe Card show, as before; the standing one is in the studio, at the "ready"
  moment and on your own Profile. Other people only see the round one.

**The portrait manner (Kamal, 19 Dec 2026).** On 17 Dec he asked for avatars that look "amazing and stylish"; on
19 Dec he sent a picture of polished head-and-shoulders portraits ("use these type of avtaars") and, from five styles
drawn as pictures, picked **Portrait**. His picture is somebody else's artwork: nothing of it was copied, and it is
not kept here. What the app's own drawing code now does, for every person and every choice:
- **A face, lit:** an outline with a jaw (it was an oval), filled with soft light from the upper left; a nose; lips
  on a closed mouth, in a tint of the person's own skin; a shadow under the chin.
- **Eyes:** a white, an iris, a pupil and a light in it, under an upper lid whose edge just meets the top of the
  iris, so nobody stares (the "Bright" eyes are larger, not wider open). The smiling eyes stay two curves; the
  relaxed ones are half closed. **Every iris is the same dark brown:** eye colour is not a choice, and nothing is
  guessed.
- **Hair and headwear that catch the light:** each colour runs from lighter to darker, and the shine follows the
  kind of hair (a band on straight hair, small lights on each curl, one on a bun, none on a bald head or a buzz
  cut). Long hair falls in two locks in front of the shoulders and ends in a point; a bob ends rounded. The hijab,
  the turban, the cap, the beanie and the hat are lit the same way, and a beard takes the hair's light.
- **A body that carries the head:** sloping shoulders 108 wide (they were 88), arms that hang a little away from
  the body, and tops and bottoms lit from above. The waist is where it was, so all nine tops, six bottoms and four
  shoes are the shapes they were. **The round face is still a crop of the whole person,** now a little closer, so
  the face is larger in the circle and reads better at the size of a chat row.
- **What did not change:** every choice and its name; how an avatar is saved (nothing new is stored, so no database
  change); an avatar somebody made before means what it meant; the flatmate type's scene and prop; the movement
  (breathing, the blink, the wave) and "reduce motion"; no photos; nothing loaded from outside.
- **Weight:** light is a handful of gradients a person (five at most), with no mask and no filter. Sixty round
  faces at card size take about 27 ms of the page's work in a test browser where they took about 17 ms (about 1.6
  times). A person drawn still is drawn without the waving arm.
- **The blog** draws its covers from the same module, so its pages and share pictures were built again.
- Not built: Relaxed (a hand on the hip, things to carry), Soft depth and Sticker, which were drawn as pictures
  beside it. A thing to carry would be a new stored choice.

Code: the module `FMAvatar` in `index.html` (`FACE`, `EYES`, `MOUTH`, `NOSE`, `SHINE`, `SH_L`, `person`, `avatar`,
`figure`). Checks: `p40`, and `p21` as before.

**Where you make it:**
- Seekers see it once, right after the reveal at the end of onboarding ("Show me"), and then go on to Discover. It
  adds no question to onboarding and never holds up sign-up.
- Anyone can make or edit it from Account ("Make your avatar" / "Edit avatar"; "Remove my avatar" is at the foot of
  the studio).
- On the Vibe Card, "Put your avatar on your card".
- Owners can also reach it from their own row in the posting form's "who lives there" step. It's never offered for
  their flatmates.

**Your flatmate type on top:** the rhythm sets the scene, and the habit is what you hold.
- Rhythms: Early Bird is a sunrise on butter, Midnight a moon on lavender, Night Owl stars on mint.
- Habits: a dog (Pet Parent), a kadhai (Chef), a tray of chai glasses (Host), a spray bottle (Neat Freak), a book
  (Bookworm), a phone with hearts (Social Butterfly), a cushion and blanket (Homebody), samosas (Foodie), headphones
  (Introvert), a guitar (Free Spirit), a laptop bag (Go-Getter) and a star badge (All-Rounder).
- It follows your 12 answers. Change them and the type on your avatar changes too (`ty`, kept in step by the app).
- Before the quiz is done, it shows a plain background with nothing in hand.

**Where it shows:**
- the top bar;
- Tribe (the cards, the map with you in the middle, and a bonded tribe);
- the Escape list and My flat's Escape card;
- requests;
- the messages list and the chat header;
- a FlatMart seller;
- a nearby party's guest requests;
- Account, standing whole in the band;
- large on the Vibe Card. There it's live on screen, laid exactly over a still copy in the shared 1080 × 1920
  image. Without an avatar the card keeps the type's emoji.

Home cards don't carry an avatar: their trust line ("✓ Listed by a flatmate who lives here · phone verified") has
to stay on one line at 360 and 390 wide.

**The Vibe Card** (King, 13 Nov; in the look of 16 Nov): the whole card is a pale tint of the logo's orange, a
slightly different one for each rhythm (Early Bird, Midnight, Night Owl), with dark ink text, the type's name in the serif, the logo and
wordmark, and the avatar large. The words are the same as before. Its colours are in `VC_PALETTE`, and p13 checks every text colour on every background
in it.

People without an avatar show a **neutral default**: a plain silhouette in beige.

**Movement:** a blink every few seconds, slight breathing, a wave when the Vibe Card or the maker opens, and the prop
and the sun, moon or stars moving a little.
- It uses transform and opacity only.
- Only the Vibe Card, Account and the studio move (the wave runs once when the studio opens and at the "ready"
  moment). Small avatars in lists stay still.
- With reduced motion turned on, nothing moves.

**How it's built:**
- The parts are our own SVG, bundled in the app with no outside service. The library (`FMAvatar` in `index.html`) is
  the same code as `design/avatars-human/avatar.js`: `avatar()` draws the round one, `figure()` the standing one,
  from the same parts in the same coordinates (the round one is the top of the figure).
- The choices are saved as a small JSON on the profile, `fm_profiles.avatar`. The first keys (13 Nov): `s` skin,
  `f` face, `h` hair, `hc` hair colour, `c` covering, `cc` covering colour, `g` glasses, `b` beard, `t` top, `ty`
  type, `v` version. The studio's keys (22 Nov): `m` mouth, `e` eyes, `br` eyebrows, `h2` hair, `hc2` hair colour,
  `c2` headwear, `gl` glasses, `b2` beard, `bc` beard colour, `ea` earrings, `o` top, `tc` its colour, `p` bottoms,
  `pc` their colour, `sh` shoes, `shc` their colour.
- **An older app still draws everyone.** A phone on a build from before the studio knows only the first keys and
  their first values. So a saved avatar carries both: each new choice in its own key, and in the first key the
  nearest thing the older app can draw (a quiff reads there as short hair, a sky kurta as a lavender top). The
  first keys never take a new value (`avPack`, `avUn`). An avatar from before the studio reads as itself, in a
  T-shirt, jeans and white sneakers.
- They're saved with `fm_set_avatar`. The server accepts only these keys and values (`fm_avatar_valid`, also a check
  on the table); the app's `avValid` is the same rule, so demo mode refuses what live mode would, and `p21` compares
  the app's lists with the server's, value for value.
- Others' avatars come from `fm_avatars(kind, ids)`, using the ids a list already has: profile, listing, item,
  request, offer or thread. For a request or an offer, only the two people in it can see each other's.
- Blocked people's avatars are never returned, and someone with no avatar gets no row.
- A nearby party's guest requests include each guest's `avatar`.

## Look and feel
**The clean pack (Kamal, 15 Nov, after looking at another app; our colours and words):**
- **Opening story:** a first visit to the welcome page shows four short screens (`dlgStory`), drawn with our avatars:
  1. "A spare room is easy."
  2. "Tell us how you live."
  3. "Meet people who live like you."
  4. "Both say yes. Then talk."
  They move on by themselves, with Next and Skip, then lead to sign-up. They're shown once per phone. Automated
  browsers skip them unless the address has `?story`.
- **Welcome:** a new account gets "Welcome, <name> · Your home, your people." (`dlgHello`) before the questions.
- **Home cards:** the rent comes first and large, with the expenses beside it. Then the title, the area, small chips
  (BHK, furnishing), the people, and the trust line under a thin rule.
- **Notifications:** the ask says what you'll get (new matches and invites, messages, safety and account updates),
  with "Not now", which hides it for a week.
- **Filters:** each section sits on its own card with a small label. The rent has a two-thumb slider (₹0 to ₹1L+)
  that stays in step with the Min and Max boxes and the price bands, and the "Show N homes" button is pinned at the
  bottom. The filters themselves are the same as before.
- **Not doing:** no photo is required anywhere, and no question about religion.

**The look of 22 Nov 2026: white, an orange-red and pastels.** Kamal, with two screenshots of another app (a home
screen with pastel tiles, a list with an orange button): "Use these colors and prepare some screens and show me",
and of the eleven screens he was shown: "This looks cool change the colors of the app". It is a third layer at the
end of the stylesheet, colour only: the layouts, the words, both fonts, the type sizes, the login, the questions and
the logo are as they were. **Where the two sections under this one name a colour, this one wins**; what they say
about type, shapes, layout and the logo still holds.
- **White** (`--bg` #FFFFFF) is the page, and the cards are white too. A hairline (`--line` #E6E9ED) and a soft
  grey shadow (`--card-shadow`) tell a card from the page. Inside a white card a panel is the palest pink
  (`--cream` #FFF3EE) or the quiet grey (`--surface-2` #F3F5F8). The cream of 17 Nov is gone.
- **The orange-red** (`--orange` #E2461B) is for the main buttons, badges, whatever is on or shows progress, and
  the one key word of a main headline with its hand-drawn line. It is the screenshots' orange (#F65D34) made a
  little deeper, the brightest that still reads at 3:1 as a key word on every band; white words on a button read at
  4.1:1 (they were 5.2:1 on the logo's orange; Kamal was told before he chose). Small orange words (labels, counts,
  the place you are on in the bottom bar) are a deeper shade, `--orange-text` #BC360F, which reads at 4.5:1 or
  better wherever it is used.
- **His pastels** (`--p-blue-a/b`, `--p-mint-…`, `--p-apricot-…`, `--p-pink-…`, `--p-yellow-…`: each from a
  lighter top to a deeper foot):
  - **the band at the top of each screen.** On a phone it runs from the top of the screen, top bar included, and
    the white page comes up over its foot with round corners (as it did between 15 and 17 Nov). On a computer the
    same pastels fill the rounded panels at the top of Tribe, Flatsplits, FlatMart, the Escape and Profile.
    Blue (`data-band="lav"`): Discover, Profile, Requests. Mint: Tribe, the Escape, Messages. Yellow (`sun`):
    Parties. Pink (`blush`): Flatsplits, Saved. Apricot (`butter`): FlatMart, My flat, Post, an owner's Requests.
    Words on a band are charcoal; what sits on a band is white;
  - the three choices on the sign-up card (blue, apricot, mint) and the four party covers (blue, apricot, pink,
    mint);
  - **My flat's two shortcuts** (Kamal, 22 Nov, of the white tiles with blue names: "Can u put tab colors to
    flatsplit and flat mark matching the app"; and of the pink and apricot they first got: "Blue and pink will
    look good. The colors from the app"): two tiles in the app's pastels, lighter at the top like a band.
    Flatsplits is blue, FlatMart pink. The words are charcoal, as on a band, and the icon sits on white
    (`.extras a`; checked in `p31`).
- **The strip above the page follows the band** (`barMeasure`, `barApply`): on the website it is the browser's bar
  (the `theme-color` tag), in the Android app the strip behind the clock (the page sends a `bars` message and
  `MainActivity.paintBars` paints it). It is the band's pastel while the band runs under the top bar, the first
  page's blue while that is at the top, and white once you scroll and under any sheet. One fixed colour would leave
  a seam above every band.
- **The pale blue-grey of his search bar** (`--search` #E0E9F2) is Discover's search box. **His blue** (`--link`
  #2269C3) is for the words you tap that are not buttons ("I already have an account", "More", "Or try it with a
  sample flat"); on a band they stay charcoal.
- **Charcoal** (`--ink`, `--text` #24272C) is for words, what is picked, the score discs, the dark sheets ("Who
  you'd live with", "Your flatmate type"), a home's header while it has no photo, the pictures people share and
  `og-image.png` (charcoal with soft blue-grey glows inside a thin frame of the orange-red; the warm brown until
  22 Nov). Secondary text is `--text-2` #4F545C; hints are `--text-3` #5F656D. On charcoal, ticks and the key word
  are a light orange (`--orange-lt` #FFB19C).
- **Unchanged:** green still means accepted, verified or "owes you", amber look twice, crimson danger; WhatsApp
  keeps its green; the vibe score's ring keeps the colour that says how strong the match is; the compatibility
  chart, the dots behind initials and the drawn people and rooms keep their own colours.
- **The logo keeps its own orange** (#C2410C; Kamal, 16 Nov), which is deeper than the buttons' orange-red, so
  two oranges meet on the first page and in the top bar. Kamal was told before he chose.
- **Not changed yet:** the blog (website only) is still in the colours of 17 Nov.
Checks: `p31` (the palette on every screen, no colour of 17 Nov left, every word readable, no panel melted into what
it sits on, the first page's pastel choices and blue link, the search box, the pictures, the side pages, the Android
files), `p26` and `p27` (each band's pastel, the white sheet over its foot, the strip above the page), `p8`, `p25`.

**The look of 17 Nov 2026: the reels'.** Kamal, of the ten feature reels King made that day: "The colors are so
amazing of the reels wht dont we use these for our app. Put your best efforts to pull these colors and font size and
font colors and make the app and website awesome". It is a second style layer over the look of 16 Nov (below), at
the end of the stylesheet; the layouts, the words, the login, the questions and the logo are as they were.
- **Cream** (`--bg` #FFF4E8) is the page, everywhere: the app, the welcome page, the privacy and Coming soon pages,
  the browser's bar, the installed app and the Android window, with the strip behind the clock (dark icons). The
  band at the top of each screen is that same cream, flat.
- **White** is for cards, sheets, inputs and the bottom bar, lifted off the cream by a soft warm shadow
  (`--card-shadow`) and the hairline. One rule: **on cream a panel is white; inside a white card a panel is cream**
  (or the quiet off-white, `--surface-2`). The old tint tokens (`--lav`, `--butter`, `--mint`, `--blush`,
  `--orange-soft`, `--hi`) are all the cream now, so nothing peach is left; a panel that used to sit on the page as
  a tint is a white card.
- **The logo's orange** is for the main buttons, the small labels, links, and **one key word in a main headline**
  (`.kw`, made by `kwHtml`): vibe (welcome); easy, live, like you, yes (the story); get along (Discover); people
  (Tribe); Stay friends. (Flatsplits); nearby. (FlatMart); round the corner. (Parties); live (My flat); Escape (the
  Empty Room Escape); meet you (an owner's requests). Other headlines have none. On the welcome page and the four
  story screens the word also has **a line drawn under it by hand** (`.kw-ul`): it draws once in about half a
  second, and is simply there for anyone who asked for less motion.
- **Ink** (`--ink` #1C1917) is for text, what is selected, the score discs, and **dark sheets**: on a home's page
  "Who you'd live with" and the household's answers sit on one ink sheet (`.ink-sheet`: a white serif title, one
  small grey line, dark chips `--ink-chip`, and a light-orange tick `--orange-lt` #FDBA74 on the answers you
  share), with the compatibility card white inside it; "Your flatmate type" on Profile is the other. At most one
  on a screen. **The vibe score's ring is not part of the look:** it keeps the colour that says how strong the
  match is (`ringColor`: green from 80, amber from 60, grey under), on its ink disc. For a few hours on 17 Nov
  every ring was the light orange, and a strong match and a fair one looked the same (King's review, 18 Nov).
- **A deep warm brown** (`--brown` #5C2408 with soft glows, `--dark-hero`) inside a thin orange frame is only for a
  home's header while it has no photo, the pictures people share (`cardBackdrop`) and `og-image.png`. The words on
  it are white, in the serif; on `og-image.png` the key word is light orange with the hand-drawn line.
- **Type, on a phone:** the headline of the story and the Coming soon page is the serif at
  `clamp(40px, 11.5vw, 48px)`, line-height 1.04; the first page's is a step smaller, `clamp(38px, 10.2vw, 48px)`,
  so that it keeps to two lines from 390 wide; the headline on each tab's band `clamp(30px, 8.6vw, 36px)`;
  headings inside sheets 24px. Rent is in the serif: 28px on a home's card, 32px in the bar at the foot of a home's
  page ("/month" stays small and grey). Neither of our fonts has a rupee sign, so a phone borrows it from a font
  of its own; beside those big serif figures the sign is set small (16px) in the body face, where it looks meant
  whichever font draws it (`inrBig`, `.rs`). Names, card titles and buttons are Urbanist 800, chips 700. Body text
  is 16, small 14, captions 12.5, as before.
- **Room:** with no sheet coming up over the band, the space kept for its round top went: the first thing on a
  screen starts 17px higher on a 360 x 640 phone than it did, bigger headline included. No headline runs past
  three lines at 320 wide. On the first page the same space above the sign-up card went, so the card, Continue
  and "I already have an account" sit a little higher than they did at every phone size (19px at 390 wide), and
  the help button is clear of Continue.
- **Tribe's two white cards** (Kamal, 19 Nov, with two places circled on a screenshot of his phone: "This area
  should have white backgroud which matches the app color"): the picture of the people around you (`.orbit`) sits
  on a white card inside the cream band on a phone, and the four steps under the band (`.journey`) on another, at
  every size. Both were straight on the cream, where the people's discs looked washed out and the steps still to
  come could hardly be seen. By the one rule, what sits inside those cards is cream: the match label under each
  person and the disc behind your letter. On a computer the picture was already inside the band's white card. On
  a narrow phone the drawing keeps its shape, so the card has no empty strip above and below it. Until the list
  has come in, neither card is there, as before (an empty one would show as a white pill).
- Green still means accepted, verified or "owes you", amber look twice, crimson danger; WhatsApp keeps its green.
Checks: `p31` (the palette on every screen, the key words, the underline, the ink sheet, the brown header and
pictures, no panel melted into what it sits on, small phones, the Android bars, the rings' colours, Tribe's two
white cards), `p8`, `p26`, `p27`.

Under it is the look of 16 Nov 2026, the logo's own colours, set by Kamal in three steps:
1. after looking at another app, "copy style and colors of dwelo. Change the orange color to light red color", and
   once he had seen five pages of it, "Do it for the entire app and website". That gave the style: serif headings,
   pill buttons, white cards, small labels in spaced capitals;
2. "App and website logo to stay the same as earlier", "logo color to stay same as earlier" (see "Logo");
3. "Also take the app color as the color of logo which was earlier and white. Plus check the font color
   accordingly." So the light red and the deep aubergine of step 1 went, and the colours are the logo's own.

It replaced the pastel look of 9 Nov. Every screen keeps its layout and words; the look lives in two style layers
at the end of the stylesheet ("The look of 16 Nov 2026", then "The look of 17 Nov 2026"). What follows is that look
as it stands today, with 17 Nov's cream where 16 Nov had a white page and peach tints.
- **Cream and white:** the page (`--bg`) is cream and the cards (`--surface`) are white (on 16 Nov both were
  white), told apart by warm hairlines (`--line` #EEE8E2) and soft shadows. Quiet fills inside cards (chips, a
  home with no photo on its card, stat tiles) are a warm off-white (`--surface-2` #F7F3EF) or the cream. Words on
  anything orange are white. The browser's bar, the installed app and the Android window are the cream; on Android
  the strip behind the clock is the same cream with dark icons (the logo's near-black with white icons until
  17 Nov).
- **The logo's orange** (`--orange` #C2410C) is the one accent:
  - the main buttons: orange **pills** with white words (5.2:1), like the logo's own white letters on its orange
    tile. On hover they go a shade deeper (`--orange-2`). Quiet buttons are white with a thin outline;
  - the short line and the words of the small labels, count badges and "new" dots (white numbers), links, the saved
    heart, and the screen you're on in the bottom bar;
  - whatever shows progress or that something is on (`--mark`): progress bars, the rent slider, switches, tick
    boxes, the edge of a box that is picked softly, the edge of the box you're typing in, and focus rings;
  - small orange text is that same orange (`--orange-text`): 5.2:1 on white, 4.8:1 on the cream, 4.7:1 on the
    off-white. A deeper shade, `--orange-deep` #9A3412, came in on 16 Nov for the peach bands, where the logo's
    orange read at only 4.3 to 4.5:1; it is still what the letters on sign-up's discs, the numbers of a party's
    steps and the words picked out on the spare-room page use. `p8` fails if any orange text reads below 4.5:1
    (3:1 for big text).
- **The wordmark's near-black** (`--ink`, `--text` #1C1917) for text and the few dark pieces: what is picked
  (chips, the kind-of-home switch, an answer in sign-up), the vibe-score discs, the help button, your initial,
  the "Your flatmate type" card on Profile (`--dark-card`) and the ink sheet on a home's page. (A home's header
  while it has no photo was the dark card too until 17 Nov; it is the brown now, `--dark-hero`.) Secondary text is
  the wordmark's grey (`--text-2` #57534E); hints are `--text-3` #6B635D, which
  reads at 4.5:1 or better on every surface.
- **Bands and pale panels** were pale tints of the orange on 16 Nov, each with its own token: `--lav` (Discover,
  Flatsplits, Account), `--butter` (FlatMart, parties, My flat), `--mint` (the Empty Room Escape, Tribe), `--blush`
  (Saved), `--orange-soft` (something picked softly: a chosen row, a tag) and `--orange-tint` / `--hi` (a stronger
  highlight). The tokens keep their names and are all the one cream, #FFF4E8, since 17 Nov, always with dark
  text.
- **What colours still mean:** green is a match or a check that passed (`--ok`); amber means look twice (`--warn`,
  `--mid`: compromises, timers, a moving-out sale). **Danger is a crimson** (`--danger` #BE123C: errors, a clash,
  Sign out), a clear step away from the orange. Until 16 Nov it was a red a few degrees from the logo's orange, and
  an error could be taken for the brand. WhatsApp's button keeps WhatsApp's green.
- **People and charts keep their own colours:** the cartoon people and the art for things without a photo, the
  dots behind people's initials (`AV_COLORS`, warm and neutral), and the four areas of the compatibility chart
  (`COMPAT_GROUPS`: slate, gold, the orange, dusty rose), each written in its own colour at 4.5:1 or better.
- **Pictures people share** (a home, a FlatMart thing, a party): the deep warm brown inside a thin orange frame,
  with white words and white panels (an orange card until 17 Nov). The Vibe Card is on the cream with dark words.
  All carry the logo as supplied.
- **Type:** headings (`h1`, `h2`, a home's name on its page, the titles on share pictures) are in DM Serif Display,
  a serif with one weight; they are never bold and never tightened. Everything else is Urbanist. The small labels
  over a section (`.section-h`) are spaced capitals in the orange with a short orange line in front; a label that
  runs to a second line starts it under its words. Every other caption in small capitals is one quiet style (12.5px,
  bold, lightly spaced); the line over a headline ("Good morning, Neha") is in ordinary letters. Text is 12.5, 14,
  16 or 21px, or a heading or a rent. Urbanist's heaviest cut in the app is 800, so bold inside bold doesn't turn black.
  Both typefaces are part of the app (`vendor/fonts`, see "Speed"), not fetched from Google Fonts.
- **Shapes:** cards and panels have 28px corners (`--r-card`), inputs 18px, buttons and chips are pills.
- **Logo** (Kamal's own files of 9 Nov, also kept in `marketing/`): an orange tile (#C2410C) with a white roof
  over "fm" (`icons/logo-icon.svg`), and the wordmark findme (#1C1917) + flatmate (#C2410C) + .com (#57534E)
  (`icons/wordmark.svg`; `wordmark-app.svg` without .com for small phones; `wordmark-light.svg` in white, light
  orange and grey for dark backgrounds). The tile is the logo itself: it never sits on another tile. All app and
  home-screen icons are that tile: `icons/*.png`, the Android launcher icons and the browser tab's icon.
  - **The logo does not follow the look.** The look of 16 Nov recoloured it light red for a few hours; Kamal the
    same day: "App and website logo to stay the same as earlier", "App and website logo color to stay same as
    earlier". So the drawing and its colours stay as supplied, on every page, icon and share picture, whatever
    the rest of the app looks like. Don't recolour, redraw or re-export these files; `p31` checks them against
    the originals, byte for byte, and checks the icons' orange.
  - Since later that day the app's accent is this same orange (see above), taken from the logo. The logo's files
    still never change: if the look changes again, the logo stays.
- **Top bar:** no background or line of its own; it sits on the cream page, and once you scroll it is that cream,
  a little see-through, with a soft shade (on a phone it is part of the band until then, see "The band"). It was
  white once scrolled until 18 Nov: a white strip across a cream page, on which the round white buttons lost
  their edge. Requests (a bell), Messages and, on phones, Saved (a
  heart) are round white buttons with soft shadows, dark while you're on that screen; your initial is a dark
  circle; badges are orange with white numbers.
- **Sign-up:** a serif headline; the three choices are cream tiles in the white card (I need a room and Posting a
  flat or a room side by side; Just Flatsplits & FlatMart across), each with an ↗ corner that turns into a dark check when
  picked. On phones the tiles show their titles and the picked one's explanation shows under them; the number is a
  pill with +91 in front; the trust line stays above the card. In the questions that follow, the back arrow is a
  white disc with a dark arrow, each answer is a white card with its letter on a quiet cream disc, and the answer
  you pick turns dark.
- **The band on every main screen (phones)** (`.home-band`, `bandSync`). It came on 15 Nov as two layers (Kamal,
  from another app's home screen: "The double color shade looks super amazing"): a tinted band filling the top of
  the screen, top bar included, and the page coming up over it as a sheet with round corners. Since 17 Nov the
  band is the page's own cream, flat, with no sheet over it, and its headline is bigger (above). Words on a band
  are dark, but for the one key word.
  - Each screen's band still names its old tint (`data-band`: lav, butter, mint or blush); all four are the cream.
  - On the two home screens the band holds the greeting. On Splits, Market, Tribe, Escape and Account it
    is the panel that was already there, now edge to edge. On Saved, Requests, Post and Messages it holds the title.
  - While you scroll, the top bar is part of the band until the band has gone under it, then it is the cream bar
    with its soft shade. Inside a Splits group and on a home's page there is no band.
  - Computers keep the plain greeting and the rounded panels inside the page.
- **Bottom bar (phones)** (15 Nov, Kamal: "the bottom bar looks cool"): a floating frosted pill above the bottom
  edge; what's behind it shows through softly. Every place keeps its icon and its name. The screen you're on is a
  cream pill (`--orange-soft`) in the white bar, with an orange icon and dark words, the same on every screen.
  (Until 16 Nov the pill took the screen's own pastel; until 15 Nov it was a black button.) With seven places (an owner without a pass) the
  names are a size smaller on small phones. The help button sits just above the bar.
- **A home's page (phones):** the photos run frameless, edge to edge from the top of the screen. Back and share float
  over them as round white buttons, the title and area sit on the photo over a soft shade, and the details start on a
  rounded sheet. A home with no photo yet has the deep warm brown inside a thin orange frame as its header, its
  name in the white serif. Larger screens keep the framed photo.
- **Pictures people share** (a home, a FlatMart thing, a party, the Vibe Card) are drawn in the same look: the
  deep warm brown with soft glows inside a thin orange frame (`cardBackdrop`, `CARD`), white words, white panels
  and the titles in the serif; the Vibe Card sits on the cream, whatever the rhythm (`VC_PALETTE`). `og-image.png`,
  the picture shown with a shared link, is redrawn by `tests/demo/og-image.js` whenever the look changes (last on
  17 Nov: the brown, the frame, the key word "vibe" in light orange with the line under it).
- **Charts and dots:** the compatibility chart's four areas have their own colours (slate, gold, the orange, dusty
  rose); each area's name is written in its colour, so each reads at 4.5:1 on white. The dots for the people in a
  home are warm and neutral tones that carry white initials at 4.5:1 (`AV_COLORS`). `p31` checks both.
- **Four text sizes:** `--fs-xs` 12.5, `--fs-s` 14, `--fs-m` 16 (body), `--fs-l` 21, and the headline `clamp()`.
  Icon circles and badges smaller than 12 px keep their own sizes.
- **Hints and small print** use `--text-3` #6B635D, which reads at 5.9:1 on white, 5.4:1 on the cream and 5.3:1
  on the off-white.
- **The WhatsApp button** on the sign-in card stays `--wa` #178741, so its white text reads at 4.59:1; it is the only
  place WhatsApp green is used.
- **Icons are thin line icons** in navigation, badges, notices and empty states. Emoji stay only where people pick
  them (FlatMart and Flatsplits categories, group emoji, party occasions), in onboarding answers, Vibe types and
  share images. Homes without photos say "No photos yet" (since 17 Dec on one of the app's five pastels, with a line
  drawing of what is on offer; see "The visible pass"); sample homes keep their drawn room and a "Sample" label.
- **The pages beside the app** wear the same look: the privacy policy (`privacy.html`) and Coming soon
  (`hold.html`).
New screens use the tokens in `:root` rather than new colours. Every colour in the stylesheet is a token (`p8`
checks): the main palette first, then the colours single screens use, named by hue and lightness (`--amber-92`).
The cool tints of the older looks (`--teal-95` and the like) are set to warm ones in the last two layers. Drawn
people and rooms keep their own colours; `p31` checks that nothing else still shows the old orange, lavender,
butter, mint or teal, or the peach tints of 16 Nov.

## Motion (Kamal, 6 Dec 2026)
Kamal asked for motion ("Can we build some motion in the app. Can u show me some examples") and, of eight examples he
was shown moving, said "Do all". What all eight keep to:
- **Half a second or less each**, made of transform and opacity (plus a ring's stroke and a button's width).
  Nothing has to finish before the app can be used.
- **No words were added.** The examples carried three ("Strong match", a reply line, "It's a yes!"); none is in the app.
- **With "reduce motion" on, none of it runs**: the script asks first (`calm()`), and the styles that start by
  themselves sit inside `@media (prefers-reduced-motion:no-preference)`.
- **What is real stays real.** A score, a phone number and a balance are never rewritten while they move: the moving
  figure is drawn over them from an attribute (`data-m`), and a number's digits are only turned into place.

The eight:
1. **The vibe score counts up.** The ring's stroke goes round and the number counts from nothing, together, in
   about a dozen steps; a strong fit (75 and over) gets a short glow. A card's ring does it once, and only if the
   card is on the screen when the list is drawn: a card you scroll to simply shows its score, so nothing runs while
   the list moves and no score has to be waited for. The big ring on a home's page does it each time the page opens.
2. **A card opens into the home's page** (phones, where the picture spans the screen). The page opens at once and
   complete, as it did before the motion, and its picture alone travels from where the card's picture was to its
   place at the top, in a third of a second. When the page closes, the card you came from settles, so you see where
   you were. Opened any other way (a link, a notification) the page just opens.
3. **The bottom bar glides.** A pill glides from the tab you were on to the tab you tapped, in that tab's colour,
   its icon hops once, and the new screen's headline settles in. The pill is there only while it moves: at rest
   each tab has its own background, as before. The phone's bar only.
4. **The list re-sorts itself.** On Discover the dark pill of "Looking for" glides to the choice in the same way,
   and when the list is drawn again because you changed something (a choice, a filter, a sort; not because you
   came back to the screen) the homes that end up on the screen slide there from where they were and the new ones
   fade in.
5. **The Send request button shows it went.** It closes into a circle while the request goes, draws a tick and says
   "Request sent" (the page's own words), and then the page shows its usual "Request sent": about two thirds of a
   second in all. If the request cannot be sent the button is put back as it was.
6. **The number unlocks on a yes.** The first time an accepted number is on the screen (a home whose owner accepted
   you; for an owner, an accepted request), a small lock opens beside it and the number turns over one digit at a
   time. On a home's page you and the owner's initial stand side by side above it and come together. Once for each
   home or request, remembered on the device (`state.yesSeen`). While it turns, the number stays one piece of its
   link in a box of the width it had, so a button never changes size (the owner's "Call … · +91…" button is checked
   at 320, 360 and 390 wide); when the moment ends the link is put back exactly as it was. The lock is shown only
   beside the word "Phone", never inside a button.
7. **A Flatsplits balance runs to its new amount.** In the group you have open, when your balance changes (a
   payment, an expense) the amount runs from the old figure to the new; at nothing, a tick is drawn before "All
   settled up".
8. **Party pins drop onto the map.** The first time the Parties map is drawn its pins drop in one after another and
   the one nearest you pulses twice; a pin's card slides in when you tap it. "You" does not move.

**Kept light** (Kamal, 6 Dec, of build 231: "App seeming heavy due to mtion can you please check"). As first built,
a home's page faded in over the list piece by piece while its picture's edge was redrawn on every frame, a ring's
stroke was redrawn on every frame, and the pills and the list were measured in the middle of a redraw. Now:
- what moves is moved by the phone's compositor (transform and opacity), one piece at a time; nothing repaints a
  large area frame by frame;
- nothing is measured in the middle of a redraw: places are read in the next frame, when the page has been laid
  out anyway;
- nothing runs while the list is being scrolled, and nothing delays what you came to read.

The page's own work for one action, in a test browser at phone size (script, layout, style and painting together;
the middle of 16 runs taken in turn; not a real phone, and a phone's own drawing is not counted):

| | before the motion | build 231 | kept light |
|---|---|---|---|
| open a home | 291 ms | 416 ms | 323 ms |
| "Looking for" | 136 ms | 181 ms | 158 ms |
| back to Discover | 147 ms | 174 ms | 159 ms |
| another tab | 251 ms | 268 ms | 260 ms |
| scroll the list | 52 ms | 58 ms | 54 ms |

Already there before 6 Dec, and unchanged: cards rise in when a list loads, the heart pops when you save, sheets
slide up, the avatar's blink and wave, the line drawn under the key word on the first page, buttons dipping under a
thumb.

Code: the `Motion` object in `index.html` (hooks in `renderNav`, `renderDiscover`, `openListing`, `sendRequest`,
`drawSplitGroup` and `drawPnMap`) and the last block of the stylesheet. Checks: `p37`.

## Design checker and writing lists (Kamal, 17 Dec 2026)

Kamal named five add-ons and asked: "make the app and website better by using them". What each can do here:

| Add-on | What it is | Here |
|---|---|---|
| Astryx | a kit of ready-made parts for apps written with React | not usable: our app is one plain page, no React |
| 21st.dev | ready-made React parts, fetched on request | not usable, for the same reason |
| Hairline | line drawings of technical things that follow the pointer | not used: not our subject, more motion |
| Hallmark | a checker for the marks of machine-made design | used: its checker read the app and the blog |
| unslop | lists of words and habits that make writing sound machine-made | used: its lists read all our words |

Both tools were read before they were run, were run on this machine only, and add nothing to the app: no file of
theirs is in the repository and nothing of theirs loads on any page.

**What the checker found and what was done.** It reads the page as written and, for the website, as drawn.
- **Fixed in the app** (the Android app looks exactly as it did): nine drawings that are only decoration are now
  hidden from screen readers; "Your household" on the posting form is a heading of the right level and looks as it
  did; a switched-off box or button shows the "not allowed" pointer on a computer as well as going faint; and on
  the website in a phone's browser the picture at the top of a home is sized by the part of the screen you can
  see, so it is a little shorter while the address bar shows.
- **Asked for, and not possible today: figures of one width.** The checker wants numbers that change in place to
  keep every digit the same width. Neither of our two typefaces, as we carry them, has such digits: measured in the
  app at 26px, Urbanist's "1111" is 34px wide and its "0000" 61px, the serif's 36px and 52px, with or without
  `font-variant-numeric:tabular-nums` (King's measurement, then mine). The rule is already written in sixteen
  places and changes nothing in any of them; none was added.
- **Fixed in the blog:** see "Blog", "Made easier to read".
- **Not followed, on purpose.** Most of what it flags is the look Kamal chose, not a fault: pure white (the look
  of 22 Nov), the small capital labels and the one key word in a headline, the stamp, our spacing. It also asks for
  more sections on the website's first page, which is short by Kamal's decision of 15 Nov, and it counts the
  frosted bottom bar against us, which Kamal liked as it is (15 Nov).
- **Left for Kamal on the morning of 17 Dec, and where each stands.** The edges of boxes in the app and the word
  "unlock" in two lines of the posting form: both done the same day, in "The visible pass" below. One set of drawn
  icons in place of emoji: not done; the app already keeps emoji to the places where people pick them (see "Look and
  feel"), and that is 96 different ones. The blog's quotations (a stripe down the side) and the emoji on its topic
  chips: left as they are.

**What the writing lists found.** Nearly nothing: two hits in the blog's 10,494 words (one inside a source's web
address, one "quietly"), one harmless phrase in the privacy policy, and "unlock" in the app. No words were changed.

Checks: `p38`.

## The visible pass (Kamal, 17 Dec 2026)

Kamal, the same afternoon, of a longer list of add-ons: "use all these and make the app beautifull and live", then
"not only fixing make it wondefull using all this".

**What "all these" came to.** The two of them that measure how a screen looks are public, so they were read here,
each in its own folder, with nothing of theirs put in the repository or on any page: **impeccable**, a design
checker with 63 rules, run with no network over fifteen screens at phone size, and **ui-ux-pro-max**, a library of
rules for screens, forms and touch, against whose measurable rules the app was measured. The morning's two (the
checker and the word lists of the section above) stand as they were. The rest of his list is either for apps built
another way or not about how an app looks, and was not used.

**What the two found.** Little: by both, the app was in good shape. What was real is below. Not followed, because
it is the look Kamal chose: white words on the orange-red buttons (4.1 to 1), the small capital labels above
headings, our drawn people.

**What changed, in his colours and his look.**
1. **A box you type in or choose from has an edge you can see.** `--edge` (#878D96, a grey: 3.3 to 1 on white, 3 to
   1 on the pale grey) round every text box, drop-down and message box, and the address search on the posting form.
   They had been 1.0 to 1.2 to 1: a white box on a white card. Two things on Discover keep what they had: the search
   bar, whose pale blue-grey and slightly deeper edge come from the screens Kamal sent on 22 Nov (`p31` holds them),
   and the sort choice, which keeps the pale edge of the two buttons it sits between.
2. **Easier to tap.** Small buttons, Discover's four choices and the other segmented choices are 44px tall (they
   were 38). The heart on a card, "More", the text links and the free-contacts pill look as they did and take a tap
   a few pixels outside themselves, to 44px. A row of the posting form's monthly costs is 44px tall.
3. **An empty screen has people on it.** Requests, Saved, Messages, Flatsplits, FlatMart and Parties, when there is
   nothing to show, draw two of the app's four cast members with the screen's icon between them (`emptyArt`), where
   an icon stood alone in a disc. They are the cast of the Parties screen: nobody's likeness.
4. **A home with no photos** still says "No photos yet", and never shows a drawn room (that could pass for the real
   one). Its tile is now one of the app's five pastels, the same one every time for the same home (`npTint`), with
   a line drawing of what is on offer: a bed for a room, a house for a whole flat, people for a flatmate wanted. On
   a home's own page the dark header stays.
5. **Headings in order.** Five empty screens and FlatMart went from the page's first heading straight to a third
   level; those are second-level now and look exactly as they did (`h2.eh`, `h2.count`).
6. **Names for a screen reader:** the logo link ("FindMeFlatMate, home") and the message box of a request.
7. **Two lines of the posting form** no longer say "unlock", a word a lister has no way to understand: "Your phone
   number and exact address stay private. People see them only when you both say yes." and "Private: shown only when
   you both say yes". King's words, put to Kamal on 17 Dec; true of both ways a yes happens (a lister accepting a
   request, a seeker accepting an invite).

**Not touched: the sign-in screen and the onboarding questions.** Every rule in the pass that could reach a box, a
small button or a text link leaves `#view-welcome` and `#view-onboard` out; both were compared with the day's live
app dot for dot (six states, 390 and 320 wide) and are the same. Their boxes keep the pale edge. Giving them the
clear one is Kamal's to say.

**Tried and taken back: bigger labels on the bottom bar.** They are 11.5px, under what both tools call small. At 12
or 12.5px a lister's six labels stop fitting a 320px phone ("My fl...", "Mark..."), so they stay as they were.

Code: the block "The visible pass, 17 Dec 2026" at the end of the stylesheet; `emptyArt`, `noPhoto`, `npTint` and
the `bed` icon in the script. Checks: `p39`.

## Files

- `index.html`: the whole app (onboarding, browse, requests, approvals, post, pay, visits). No build step.
- `supabase/schema.sql`: tables, row-level security and RPCs (including `fm_split_*` for Flatsplits and `fm_market_*` for FlatMart). Requests, approvals, contacts and
  the match score are enforced here, so a number or address never reaches someone who wasn't accepted.
- `supabase/functions/fm-pay/index.ts`: Razorpay order creation, payment verification and webhook.
- `supabase/functions/fm-notify/index.ts`: sends push notifications through Firebase when a request
  is made, accepted or declined (called by a database trigger).
- `manifest.webmanifest`, `sw.js`, `icons/`: make it installable as a phone app (PWA) that also opens offline.
- `vendor/`: what the app would otherwise fetch from other sites: supabase-js, the map (Leaflet) and the typefaces
  (`vendor/fonts`). The Android app and the website both carry it.
- `og-image.png`, `robots.txt`, `sitemap.xml`: for shared links and search engines (see "Website").
- `blog/`: the website's blog as it is published (see "Blog"). Made by `marketing/blog/build.js` from the articles
  in `marketing/blog/posts/`: never edited by hand, and never in the Android app.
- `tests/demo/`: the browser suites that run against the app in demo mode (`tests/demo/run.sh`, see `tests/README.md`).
- `marketing/`: the brand voice, audiences and the campaign packs; `team/`: the standing briefs for the AI employees
  (Teche `tech.md`, Mark `marketing.md`, Salu `community.md`, and their manager King `king.md`, who sets
  `team/priorities.md` and reads `team/reports/`) that Kamal runs as long-lived sessions on this repository;
  `marketing/community/` holds the Pune Facebook-group tracker and post bank the community employee keeps.

## Run it locally

```
cd flatmates
python3 -m http.server 8080
```

Open http://localhost:8080. On a phone on the same Wi-Fi, open `http://<your-computer-ip>:8080`.
With no config it runs in **demo mode**: sample listings, OTP shown on screen, no real payment,
data (including photos) stored in that browser.

## Website

The same `index.html` is the website: **https://findmeflatmate.com**. Anything marked `web-only` (the download
links, the iPhone question) is hidden inside the Android app, which loads the page from
`appassets.androidplatform.net`.

**What a visitor sees is kept short on purpose** (Kamal, 15 Nov: "Reduce the information on the login page of
website and app as people might copy the same. Make it more clean"). It is the same page in the app before sign-in:
1. the headline and one line under it, on a pale blue band with the white page coming up under it (since 22 Nov;
   the page was all cream from 17 Nov): dark words, with the key word "vibe" in the orange and a line drawn under
   it by hand;
2. the sign-up card (see "How it flows"), a white card under the headline; on a computer, beside it;
3. a row of our cartoon people around a match ring. No photos, no pictures of the app's screens;
4. one line of small print: "Blog" (on the web only, since 18 Nov; see "Blog"), the privacy policy, "Have a room?
   See who's looking near you" (the host page), and, on the web only, the Android download and the iPhone hint.

What the app does (Flatsplits, FlatMart, the Move-in kit, how the matching works, safety) is **not** described on
this page: people see it after they sign in. The sections added on the morning of 15 Nov (how it works, try a
search, safety, more than a room, the questions, the closing band) came off the same day for this reason. Don't
put feature descriptions back on this page without Kamal saying so; `p25` fails if a feature is named on it.
The login process itself is unchanged. On a computer the opening story is a card in the middle of the screen.

**For search engines and shared links:**
- The page title is "FindMeFlatMate: find flatmates who match your vibe", with a description of 160 characters.
- `og-image.png` (1200 x 630) is the picture WhatsApp, Instagram, LinkedIn and X show with a shared link. It's drawn
  from the page's own logo, colours and cartoon people by `tests/demo/og-image.js`; run that again if the look
  changes.
- `robots.txt` lets search engines in and names `sitemap.xml` (the home page, the privacy policy, then the blog
  and each of its articles; the blog's lines are written by `marketing/blog/build.js`).
- The data search engines read (`#ldSite`, schema.org) says who we are (the organisation and the website) and
  nothing about how the app works.
- These three files go to the website only. The Android app doesn't carry them.

findmeflatmate.com is served by GitHub Pages from its own repo,
[kamalmotiani1989-cmd/findmeflatmate](https://github.com/kamalmotiani1989-cmd/findmeflatmate). Its
workflow copies this folder (without `android/`, `supabase/` and this README) from `main` every 30
minutes, or straight away when run by hand (Actions → Publish FindMeFlatMate → Run workflow), and
publishes it with the domain's `CNAME`. DNS is at GoDaddy: four A records for `@` (185.199.108.153,
.109, .110, .111) and a CNAME `www` → `kamalmotiani1989-cmd.github.io`. Sign-in and payments work
there as is: the Supabase functions allow any origin.

The old address, https://kamalmotiani1989-cmd.github.io/NavigateMe/flatmates/ (this repo's Pages,
from `main`), still serves the app but forwards to findmeflatmate.com, keeping invite and Vibe
links; people signed in there sign in once more on the new domain. Share links, the Vibe Card and
the page's og/canonical tags use `SITE_LINK` (`https://findmeflatmate.com/`).
`.github/workflows/flatmates-site.yml` still keeps a `gh-pages` branch here with just the website.

### Host page (where ads for people with a room land)

**https://findmeflatmate.com/?host=Pune&area=Baner** shows people with a spare room who's looking
near them right now: how many people want a room in that area and across the city, how many searched
this week, what most of them can pay, and their lifestyle mix (working or studying, smoking, veg,
generation, early birds or night owls). Visitors can switch city and area, tap the busiest areas,
and send the page to their flatmates. **List my room free** goes to sign-up as an owner, or straight
to the listing form for someone already signed in, with the city and area filled in. A seeker who
taps it is switched to listing a room. The welcome page links to it ("See who's looking for a room
near you"), and inside the app it's `#host/<city>/<area>`.

The counts come from `fm_area_demand`, which anyone can call. It counts only real people: no sample
accounts, nobody who chose not to be shown to owners, and only people active in the last 60 days who
answered the living-style questions. These are the same people an owner there could invite from the
Escape tab. Budgets and the lifestyle mix only show for 5 or more people, describing the whole city
when the area has fewer, and an area is only listed once 2 or more people picked it. Nobody can be
picked out. In demo mode the demo's sample seekers stand in.

## Blog

**https://findmeflatmate.com/blog/** · Kamal, 18 Nov 2026: "Build the blogs section in website. Only. Make it super
cool. Give your best. Research and then build".

Articles for people who share rented flats in India: finding a place and a flatmate, money, living together,
safety, paperwork. **It is on the website only.** The Android app does not carry it (`copyWeb` packs the app's
page, its icons and vendor files, nothing else), a change to the blog alone starts no Android build, and the one way
in from the app's page, the word "Blog" in the first page's small print, is `web-only`, so the app hides it.

**Where it lives.**
- `marketing/blog/posts/*.md`: the articles. A few lines of facts about the article, then the words.
  `marketing/blog/README.md` says how to write one (it is the guide Mark works from).
- `marketing/blog/build.js` turns them into pages; `src/blog.css` and `src/blog.js` are the look and the extras;
  `pictures.js` draws the share pictures.
- `blog/` is what is published: `index.html`, a folder for each article, `blog.css`, `blog.js`, `feed.xml` and
  `og/<address>.png`. It is committed, so the publish job copies plain files as it always has. Don't edit there:
  `p35` fails when `blog/` is not exactly what the articles say.

The app's "no build step" holds: nothing is built on a server. The script is run by hand before a PR, uses only
Node's own modules, and refuses an article it can't read (a missing title, a mark with no source, a link to an
article that doesn't exist) with the file and the reason.

**Why it is built this way.** Each article needs a page of its own that says everything before any script runs: a
title, a description and a picture for search engines and for WhatsApp previews. Seven pages kept by hand would
drift apart, so one script makes them all from the words.

**What the research said (18 Nov), and what the blog does about it.** Three passes: what other flat-sharing and
rental blogs do, rental paperwork in India, and rental scams. Other blogs are weak in five places: a worked answer
to "who pays what" when rooms differ; facts that are dated, sourced and consistent; paperwork written for people
sharing a flat in India; a comparison of PG, flat-share and co-living that isn't written by a co-living company;
and words to actually send when something is awkward. So every article here has something to use the same day:

| Article (address under /blog/) | Topic | What you can use |
|---|---|---|
| `split-rent-fairly` (leads the page) | Money | **Rent split calculator**; a table for the bills; a message for the flat's group; a list to agree before move-in |
| `pg-flat-or-coliving` | Finding a place | A side-by-side table; five questions; a list for adding up the real monthly cost |
| `what-to-ask-a-flatmate` | Finding a place | The questions, by subject; answers that should make you pause; a list to tick |
| `flat-visit-checklist` | Finding a place | **A 32-point checklist** to tick on the phone, print or send |
| `rental-scams-red-flags` | Safety | Five scripts scammers use; the red flags; checks before paying; what to do, in order, if you paid |
| `rent-agreement-basics` | Paperwork | Why 11 months; deposits; whose name goes on it; a list to tick before signing |
| `house-rules-that-hold` | Living together | **A one-page flat agreement to copy**; "instead of / try" pairs; a message for late rent |

**The first page:** the headline "Sharing a flat, minus the drama." (key word *drama*, with the line drawn under it
by hand); on a computer the topics sit beside it as small stickers; the leading article as a wide card; "Things you
can use" (the calculator, the visit checklist, the house rules); then every article as a card, with topic chips and
a search that work on the page itself and remember the choice in the address (`?topic=money`, `?q=deposit`); one
dark sheet at the foot. With scripts off, every article is still listed.

**An article:** the trail back (Blog › topic), the headline with its key word, a by-line ("The FindMeFlatMate
team": no invented authors), the date and the minutes it takes; a drawn cover; "The short version"; the words on a
white sheet, with "In this article" beside them on a computer (it marks the part you are reading) and as a card on
a phone; a bar across the top that fills as you read; "Where the facts come from"; WhatsApp, copy-link and share
buttons; three next reads; the dark sheet. The pieces an article can use: a line set large, notes (good to know,
worth doing, watch out), numbered steps, "instead of / try" pairs, a table that becomes cards on a phone, lists to
tick (kept on that phone, printable, sendable), words to copy or send on WhatsApp, and the calculator.

**The rent split calculator** (`split-rent-fairly/#split`): the share of the rent that pays for shared space is
split by head, the rest by room; a room a size up or down counts for a fifth more or less, a bathroom of its own
15% more, a balcony 5% more; two people in a room each pay a head's share of the shared space. Every one of those
numbers can be changed by the reader, the amounts are whole tens of rupees that always add up to the rent, and the
result can be copied or sent on WhatsApp. The percentages are ours, said to be ours, and offered as a start.

**The look** is the app's look of 17 Nov (see "Look and feel"; the app itself changed colours on 22 Nov and the blog
has not followed yet): the cream page, white cards, the logo's orange for the main
buttons, the small labels and one key word in a headline, near-black text, one dark sheet with light-orange accents,
the serif for headings, the app's four text sizes, and the rule that a panel on cream is white and a panel inside a
white card is cream. No colour the app doesn't have. **Covers are drawn, never photos:** our cartoon people round a
dark disc, with two or three small words. They are drawn by the app's own avatar module, which the script reads out
of `index.html`, so the blog cannot show a different drawing from the app. Movement is small (the line under the key
word, cards coming up as they come into view, the cartoon people moving when you point at their card, the cover
travelling from the list to the article in browsers that can) and is absent for anyone who asked for less.

**Made easier to read (17 Dec, from the design checker's read; see "Design checker and writing lists").**
- **Quotes are curly.** `build.js` turns the straight quotes and apostrophes an article is typed with into curly
  ones as it writes the page, in the words a reader sees only: never in a page's title or description, in code, or
  in the boxes whose words are copied or sent on WhatsApp, which stay exactly as typed.
- **A line is short enough to read on a wide screen:** from 1041px up an article's text is 18px in a column of 570px
  at most, about 65 to 80 characters a line (it had been about 100). Urbanist is a narrow face, so the limit is set
  in pixels and `p38` counts the letters. Phones are as they were.
- **Headings break evenly** (`text-wrap:balance`) and paragraphs avoid a last line of one word (`text-wrap:pretty`).
- **Anything you type in or tick has an edge you can see:** `--edge` (`#8F8780`, 3.5 to 1 on white, 3.3 to 1 on the
  cream page) round the calculator's boxes and choices, the tick boxes and the search box. The faint line stays
  where it only decorates.
- **Small buttons and the topic chips are 44px tall,** and the page cannot scroll sideways (`overflow-x:clip`).

**What it may say.**
- "Launching soon", never "download now", until Kamal says sign-up is open.
- **Not how the app works.** Kamal, 15 Nov: that is shown after sign-in. The blog says FindMeFlatMate is for finding
  a room and people who live like you, with no brokers, and that numbers stay private until both say yes: what the
  home page already says. No feature is named or described.
- **Facts carry their source.** A number, a law or a reported case has a numbered mark that leads to "Where the
  facts come from". Habits of the market are called habits. The article on agreements says it is general
  information, not legal or tax advice.
- No photos and nothing about religion.

**How the facts of 18 Nov were gathered, and their limit.** Through web search, by three research passes. The
pages themselves could not be opened from the machine this was built on (its network allows package sites only), so
quotations were matched from search results, not read on the page. Statements were kept to what both the search
results and the law as generally known support, and anything unsettled was left out or hedged (which states follow
the Model Tenancy Act, police orders that are renewed, tax limits). **Someone should open each source link once.**
The articles on agreements and on scams name their dates ("in mid-2022", "as of late 2026"); look at them again
when a law changes.

**For search engines and shared links:** each page has its own title, description and address; the data search
engines read (schema.org) names the blog and, for an article, its headline, dates, publisher and breadcrumb;
`sitemap.xml` lists every article with the day it last changed; `blog/feed.xml` is a feed; and each article has a
share picture (`blog/og/<address>.png`, 1200 x 630, drawn like `og-image.png`: the brown, the orange frame, the
title with its key word in light orange, the cartoon people) held under 300 KB so WhatsApp shows it. The old
GitHub Pages address forwards each blog page to findmeflatmate.com.

**Counting what the blog brings.** Links from the blog to the home page carry `utm_source=blog`,
`utm_medium=article` and `utm_campaign=<the article's address>` (`blog-home` from the first page), so
`fm_source_report` (see "Ads and tracking") shows sign-ups that began on the blog, by article.

**Nothing is collected.** The blog loads nothing from any other site and sets no cookies. Ticks and the
calculator's numbers are kept in that browser only (`localStorage`, keys starting `fmb:`).

**Adding or changing an article:** `marketing/blog/README.md`. In short: write or edit the file in `posts/`, run
`node flatmates/marketing/blog/build.js --pictures`, run `tests/demo/run.sh`, and ship it through a PR. The
website's publish job does the rest; there is no Android build to wait for.

Checks: `p35` (the files and that they are website only; the way in; the first page on a phone, a small phone and
a computer; topics and search; every article's head data, links, sizes and contrast; the reading bar and "In this
article"; the calculator's sums; ticks that stay; copying and WhatsApp; print; movement and less of it), `p38`
(the line length, the quotes, the edges and the sizes above) and `p25` for the first page's small print and the
sitemap.

## Ads and tracking

**Where each account came from.** On a visitor's first visit, the app keeps the link's `utm_source`,
`utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid` / `fbclid`, the referring site and the
landing page on that device. When a new account signs in for the first time (accounts made in the
last day only), `fm_set_attribution` saves them in `fm_profiles.attribution`, once. The team reads the
results in the Supabase SQL editor:

```sql
select * from fm_source_report(30);   -- sign-ups in the last 30 days, by source and campaign
```

It gives, per source and campaign: sign-ups, seekers, owners, owners with a room listed, rooms
listed, requests sent, passes bought and money paid (with GST). `unknown` is accounts made before
tracking, and `direct` came without tags. A `gclid` or `fbclid` without utm tags counts as google /
meta. The app itself can't call it.

**Ad links.** Tag every ad so the report can tell campaigns apart:

- Meta (Facebook / Instagram), website URL `https://findmeflatmate.com/?host=Pune&area=Baner`, URL parameters
  `utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{site_source_name}}`
  (`site_source_name` is `ig` for Instagram placements, which is how Instagram ads are told apart from Facebook ads)
- Instagram bio and posts (free): `https://findmeflatmate.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio`
- Google Ads: final URL `https://findmeflatmate.com/?host=Pune&area=Baner`. In the campaign's settings, under
  Campaign URL options, set the final URL suffix to `utm_source=google&utm_medium=cpc&utm_campaign=hosts_pune`.
  Keep auto-tagging on (it adds the gclid).
- Ads for seekers can go to `https://findmeflatmate.com/?utm_source=...`.

**Ads dashboard.** https://claude.ai/artifact/LrZ26dfDV7de4MDye4pFQY (private to its owner until shared)
reads the live database through the Supabase connector: sign-ups, rooms listed by them, requests,
passes and revenue by channel (Google Ads, Facebook ads, Instagram ads, other ads, free Instagram and
Facebook, Google search, WhatsApp, friend invites, other links, direct, and accounts from before
tracking) and by campaign, a chart per day, and cost per sign-up and per room listed from ads. It
leaves sample accounts out. Ad spend isn't connected: enter it in `fm_ad_spend` (Supabase Table
Editor: day, channel, campaign as in utm_campaign, amount in rupees as billed). Clicks and impressions
stay in Meta Ads Manager and Google Ads; a connector such as Windsor.ai or Supermetrics could bring
them in later.

**Meta Pixel and Google tag.** Fill in `FM_CONFIG.ads` in `index.html` and they load, on the website
only (never inside the Android app):

```js
ads: { metaPixel: "123456789012345", googleTag: "G-XXXXXXX, AW-1234567890",
       googleAds: { sign_up: "AW-1234567890/AbCd", list_room: "AW-1234567890/EfGh", purchase: "AW-1234567890/IjKl" } },
```

| App event | Meta Pixel | Google tag | Google Ads conversion |
|---|---|---|---|
| Host page opened | `ViewContent` (content_name host_page) | `host_view` | |
| "List my room" tapped | custom `HostStart` | `host_start` | |
| New account | `CompleteRegistration` (owner / seeker) | `sign_up` | `googleAds.sign_up` |
| Room listed | `Lead` | `generate_lead` | `googleAds.list_room` |
| Request sent | `Contact` | `request_room` | |
| Pass bought | `Purchase` (value in ₹, incl. GST) | `purchase` | `googleAds.purchase` |

Campaigns aimed at hosts should optimise for **Lead** (a room listed). Seeker campaigns should
optimise for **CompleteRegistration**, and for **Purchase** once charges are on. Only the event, a
city, area, role or plan, and a purchase's value are sent: never names, numbers or anything typed in.
The privacy policy, `privacy.html` (https://findmeflatmate.com/privacy.html), says so. Use that link
wherever Meta or Google ask for a privacy policy URL.

## Privacy policy

`privacy.html` is the privacy policy, written to match what the app actually does. It covers what's
collected, who sees what, the services used, cookies and ads measurement, how long data is kept, the
user's rights under the Digital Personal Data Protection Act, 2023, and the grievance officer
(Richa Wadhwani, privacy@findmeflatmate.com). It's linked from the sign-in card, both footers and
Account, and the Android app bundles it (`android/app/build.gradle`). Update it, and its date, when
the app starts collecting something new or uses a new service. (15 Nov: Google Fonts came off the list of
services, because the typeface now ships with the app.)

**Deleting an account.** Account → **Delete my account** (type DELETE to confirm) removes the account's
photos from storage (its own folder; `fm_photos_select_own` lets it list them), then calls
`fm_delete_account`, which deletes the auth user. Everything tied to it goes by `on delete cascade`:
profile, listings and their private details, requests, invites, visits, saves, tribe links, FlatMart
items and offers, passes, push tokens and reports. Two things stay, as the privacy policy says:
payment records (`fm_orders.user_id` becomes null; tax law), and Flatsplits groups shared with others,
as their record of who paid what (the person's UPI ID is removed). The device's own copy is cleared too.
For a deletion request by email, delete the auth user the same way:
`delete from auth.users where id = (select id from fm_profiles where phone = '91XXXXXXXXXX');`
(remove their photos in Storage → fm-photos → the folder named after their user id).

## On hold

The whole app can be put on hold behind a **Coming soon** page. Three switches, all off since 8 November 2026
(the hold was lifted; sign-in uses the shared test code until WhatsApp or SMS codes have keys):

1. **Website.** While `flatmates/ON_HOLD` exists, the website's publish job puts `hold.html` (Coming
   soon) up as the home page instead of the app; the privacy policy and the blog stay up (the blog's links to
   the home page then lead to Coming soon). The hold page also clears the copy of the app that browsers keep
   for offline use.
2. **Database.** `fm_settings.on_hold`: while it's on, every request from the app (website or Android,
   signed in or not) is refused with `on-hold` before it reaches any function (`fm_pre_request`, run by
   PostgREST before each request), and the app shows only its own Coming soon screen. Payments and
   notifications (service role) carry on.
3. **Sign-in.** `fm_settings.test_login` off, so nobody can sign in. To sign everyone out as well,
   delete their sessions: `delete from auth.sessions; delete from auth.refresh_tokens;` (an already-issued
   access token lasts up to an hour, but the database hold refuses it anyway).

**Private preview while on hold.** Numbers in `fm_settings.hold_allow` get in while everyone else sees Coming
soon: `update fm_settings set hold_allow = '{98XXXXXXXX}';` (10-digit numbers; several are fine). The Coming
soon screen in the app (website copy and Android) has a door: 7 quick taps on the logo show the normal
sign-in. A listed number signs in with the test code and uses the live app in full; the server lets its
requests through (`fm_on_hold` reads the number from the sign-in token, `fm_otp_request` stays reachable
and fm-login checks the list). Any other number is refused at sign-in, and would be back on Coming soon
even with a token. The website itself keeps showing `hold.html`, so the preview is the Android app (or
`index.html` opened directly). To end the preview: `update fm_settings set hold_allow = '{}';`

To bring the app back:

1. In the SQL editor: `update fm_settings set on_hold = false, test_login = true;`
2. Delete `flatmates/ON_HOLD` here (merge it to `main`), then run the website's publish job (findmeflatmate →
   Actions → Publish FindMeFlatMate → Run workflow), or wait up to 30 minutes.

Everyone signs in again with the test code. The Android app needs no new build: it comes back by itself.

To put it on hold again: add `flatmates/ON_HOLD` back, publish, and run
`update fm_settings set on_hold = true, test_login = false;`.

## Security

How the app keeps accounts safe and stops people copying the inventory with a script:

- **No direct table access.** Nobody, signed in or not, can read or change a table through the Supabase
  API (REST or GraphQL): every `fm_` table has its rights taken away from `anon` and `authenticated`,
  and new tables start that way (`alter default privileges`). All reads and writes go through the
  `fm_` functions, which check who's asking. That also closes what used to be open: reading every active
  listing in one request, and owners editing their own listing rows (they could have given themselves a
  free "featured" spot or reopened a listing taken down after a broker report). Owners now mark a
  listing rented or reopen it with `fm_set_listing_status`, which leaves a delisted one down, and change
  the public details with `fm_update_listing` (own listings only, own photos only, the private part untouched).
- **Listings need an account.** `fm_search`, `fm_search_near`, `fm_listing_get` and `fm_my_listings`
  answer signed-in callers only. Signed out, only the host page's area counts (`fm_area_demand`), and
  party and sale pages by their link, answer.
- **Rate limits (`fm_throttle`).** Each call that hands out listings, people, or party and sale pages is
  counted per account (signed out: per network address, from Cloudflare's `cf-connecting-ip`, which can't
  be faked) per hour and per day. Past the limit the function says `rate-limited` and the app shows
  "You're going a bit fast". Limits (hour / day): searches 200 / 1000, opening a listing 300 / 2000,
  Empty Room Escape 60 / 300, FlatMart search 200 / 1000, party pages 120 / 600, RSVPs 30 / 100,
  sale pages 120 / 600, host-page counts 60 / 300, room requests 60 / 200, posting a listing 10 / 20,
  FlatMart posts 20 / 60, new Flatsplits groups 20 / 50, adding Flatsplits members 60 / 150. Counts are in
  `fm_rate` (kept two days). To let someone through early: `delete from fm_rate where who = '<user id>';`
- **No lookups by phone number.** Adding a number to a Flatsplits group no longer copies in that
  person's UPI ID from their other groups; their own ID shows up once they open the group.
- **Text can't carry HTML.** A trigger on every table people type into (`fm_clean_row`) turns `<` and `>`
  into `‹` and `›` before saving, so a name, title, message or note can never become a script on someone
  else's screen. The app escapes text as well (tested with script-like text in every field).
- **Sizes.** Listing fields have length limits on the server too (city 60, area 80, description 1500,
  contact name 60, address 300, up to 30 amenities). Room details accept only the three known answers.
- **Names are set once.** The name given at sign-up can't be changed afterwards: `fm_set_profile` only
  fills an empty name, and `fm_name_lock` keeps it whatever else tries. Deleting the account and signing
  up again is the only way to pick a new one. The team can still correct a name, in one transaction in
  the SQL editor:
  `select set_config('fm.name_change', 'allow', true); update fm_profiles set full_name = 'New Name' where phone = '91XXXXXXXXXX';`
- **The API isn't described to visitors.** PostgREST's OpenAPI listing of functions and tables is off
  (`pgrst.openapi_mode = 'disabled'` on the `authenticator` role).
- **Pages.** `index.html` and `privacy.html` won't run inside another site's frame (no clickjacking),
  allow no plugins or `<base>` tricks (a Content Security Policy), and send only the site name to other sites
  (`strict-origin-when-cross-origin`).

Still open, and worth doing next:

- **Test sign-in.** While `fm_settings.test_login` is on, the shared 6-digit test code is the only
  thing protecting every account (wrong codes are limited to 5 an hour per number, 10 per network and
  30 in all). Switch to real WhatsApp/SMS codes before inviting the public (see "Sign-in codes").
- **The source code is public until this repository is made private.** Everything is ready for that:
  the website's publish job reads this repo with a `SOURCE_TOKEN` secret when it has one, the APK is
  downloaded from the website repo's releases, and the published pages (and the ones inside the APK)
  are compacted, without the source's comments. Steps: findmeflatmate's README, "NavigateMe private".
  The website's own code always stays readable in a browser (every website's does), but the database
  design, the Android project and this documentation won't be. Once private, database changes are
  applied straight through the Supabase connection instead of from a public GitHub link.

## Install as an app

Once it's served over HTTPS (GitHub Pages at `/flatmates/` works), open it on the phone:
Android Chrome shows **Install app**; on iPhone use Share → **Add to Home Screen**. It opens
full-screen with its own icon. The service worker loads the newest version whenever there's a
connection, so changes show up on the next open.

## Android app (APK)

The app is called **FindMeFlatMate** (logo: three smiling flatmates in a house; tagline "Find your vibe. Find your flatmate."). The Android app ID is
`com.findmeflatmate.app` (the permanent ID on Google Play and in Firebase; it was `com.navigateme.flatmates`
before, so a phone with that older build installs this one as a new app: uninstall the old one and sign in
again). The folder and download link keep their old names.

Download on the phone: https://github.com/kamalmotiani1989-cmd/findmeflatmate/releases/download/flatmates-apk/flatmates.apk

That's the website repo's copy: each build goes to this repo's `flatmates-apk` release first, and the
website's publish job (every 30 minutes, or run it from its Actions tab) copies it over when the build
changes, so the link keeps working when this repo is private. The pages inside the APK are compacted
(no source comments or spacing), like the website's.

Open the downloaded file and allow "Install unknown apps" for your browser when Android asks.
New versions install over the old one and keep your data.

**New version available** (Kamal, 13 Nov): the app keeps its own copy of the pages, so a change reaches phones only
through a new download. Each time the app opens it tells the page its build number (the CI run number); the page
reads the latest build from the website repo's `flatmates-apk` release notes ("… build 196 …", through GitHub's
public API, at most every 6 hours) and, when there is a newer one, shows a card "A new version of the app is ready"
with **Update** (the download link above; Android asks the person to confirm the install). The × hides it for a day,
for that version only. Offline or a failed read shows nothing. The website never shows it: it always loads the latest
pages. Only apps from this build on can check, so phones on an older build need one manual download first.

**Permissions** (Kamal, 22 Nov: "Can we build that app automaticaly takes the permission of camera, location and
gallery and anything else that is important"). No Android app can take a permission by itself: the phone shows its
own box and the person answers it. Two ways were put to Kamal (22 Nov, by King): A, at first open ask for
notifications and then location; B, at first open ask only for notifications, and ask for location the first time
someone uses the map or parties near them; no camera or gallery permission in either. **Kamal chose B.**
- **The first-open step:** the first time someone signed in reaches a main screen in the Android app with
  notifications off, one sheet, "Set up your app", says what is asked now (notifications), what later (location)
  and what never (photos and the camera). **Continue** brings up Android's box for notifications (the same ask as
  the "Stay in the loop" card). Once per phone (`fm_setup_asked`). It never opens over another sheet, and not at
  all when notifications are already allowed, before sign-in, or on the website.
- **Not now** asks Android nothing; the "Stay in the loop" card still offers notifications where it did before.
- **Location** is asked the first time someone taps "Use my current location" or the map's locate button, as
  before, and read only on those taps. A "no" given before someone knows why can stop Android asking again, which
  is why it is not asked at first open. Nothing follows it in the background (the privacy page says the same).
- **Photos and the camera need no permission.** Choosing photos goes through Android's own picker. **Take a
  photo** is in the same chooser (22 Nov): the phone's own camera app takes it and writes it to the app's cache
  (`cache/camera`, handed over through the FileProvider). Each app that can take the picture is given the right
  to write that one file by name, because a chooser does not always pass it on, and it is taken back as soon as
  the chooser answers. The app does not declare the camera permission, so nothing is asked.
- **What the app declares:** internet, notifications, location (approximate and precise). Nothing else.
- Checks: `p36` (the sheet with a stand-in for the Android side, and the Android files as written: only
  notifications are asked from the sheet, location only from the map's own prompt; the Java is compiled by CI).

How it's built: `android/` is a small native app that shows the web app full-screen. The build
copies `index.html`, `privacy.html`, `manifest.webmanifest`, `icons/` and `vendor/` into the APK, so you only ever
edit the web app. A push to `main` that changes one of those, or `android/` itself, runs
`.github/workflows/flatmates-apk.yml`, which builds the APK and replaces the file at the link above (about 3
minutes). Changes that don't go into the app (reports, marketing files, tests, this README, the database scripts,
the website-only files) don't start a build: each build has a new number, and a new number with nothing new in it
would show people the "new version" card for no reason.

To build on your own computer instead: open `flatmates/android` in Android Studio and press Run,
or run `./gradlew assembleRelease` there (output in `app/build/outputs/apk/release/`).

**Before the Play Store:** the APK is signed with `android/testing.keystore`, which is public in
this repo, so it's only for testing. Create your own key once
(`keytool -genkeypair -keystore upload.keystore -alias upload -keyalg RSA -validity 10000`)
and add these repository secrets: `ANDROID_KEYSTORE_BASE64` (the file, base64-encoded),
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. The workflow uses
them automatically. Keep that keystore safe: Play only accepts updates signed with it.
Phones with the testing build must uninstall it once before installing the properly signed one.

## Live project

The app is connected to the Supabase project **FindMyFlatMate** (`tjgkcuzypstnanpsoogi`, Mumbai; the project kept its first name).
The database runs the current `schema.sql` (Flatsplits, FlatMart, the shared tribe shortlist, map
locations, sample people, plans and passes, and the host page's counts and ad attribution). It's safe
to re-run after any change.

**Sample data for testing:** `supabase/samples.sql` adds 10 sample homes in each of the top 10 cities
(Bengaluru, Mumbai, Pune, Delhi NCR, Hyderabad, Chennai, Kolkata, Ahmedabad, Jaipur, Chandigarh), each
with its own sample owner, and 10 sample people looking for a room per city, who show up in Build your
tribe and The Empty Room Escape. They're accounts marked `fm_profiles.sample`, with no phone or email,
so nobody can sign in as them, and the app tags them **Sample**. They answer straight away: a request to
a sample home or an invite to a sample person is accepted without using a contact, a visit is
confirmed, and a sample person says yes to a tribe match (two of each tester's best matches already
have). There's no real number or address to share, and the app says so. Running the file again
replaces them. Before real users, remove them all:
`delete from auth.users where id in (select id from public.fm_profiles where sample);`

**Sample parties** (Kamal, 18 Nov 2026: "create some samples for parties so that i can check the map and test the
same"). A party shows only to people within its host's 1 to 5 km, so sample parties can't be loaded once for a
whole city: they are put where the tester is. In the SQL editor:
- `select public.fm_sample_parties(18.5204, 73.8567, array['Shivajinagar']);` hosts **15 open parties** around that
  point (latitude, longitude), one of each kind of party, from 15 of the sample people above. Give one area name
  for all of them, or 15 names in the order of `select * from public.fm_sample_party_spots(18.5204, 73.8567);`,
  which lists the 15 spots and how far each is from the point.
- They are spread over about seven kilometres (the nearest 360 m out, the furthest 3.5 km) and over the next three
  weeks, starting tonight: 8 free and 7 with a chip-in (which never covers alcohol), some nearly full with other
  sample people as the guests already in, one with nobody yet, two that take no plus-ones. All are open to
  everyone and each host's reach leaves 1.2 km to spare, so every tester whose place is within about a kilometre
  of the point sees all 15. The first two are about 100 m apart, so the map usually shows them as one mark with a
  "2".
- The app tags them **Sample** in the list and on the party's page (the server says which parties have a sample
  host). Asking to join one is **accepted straight away**, with a door code and no notification; the address the
  guest then sees ends "(a sample address)" and there is no number, because sample people have none. The app says
  what happened: the short message after asking is "Asked! <host> will let you know." while a host hasn't
  answered and "<host> accepted you. The address is below." when the yes came back with the request, as a sample
  host's does; and where there is no number to call, the line under the door code says "A sample host, so no
  numbers are shared." in place of "<host> has your number too." Everything else is the real thing: the places
  left are counted, you can drop out and ask again, the request limit applies.
- A party's time passes: one that has started leaves the list like any other. Run the command again to get a
  fresh 15 (it replaces the old ones, wherever they were put, with whatever was asked of them).
- `select public.fm_sample_parties_clear();` removes them. Run it before removing the sample people: a party
  goes with its host, but its empty group would stay.
None of the three functions can be called from the app. Checks: `tests/db/parties-19-samples.sql`.

**Testing login (no messages):** until real codes are set up (below), you sign in with your mobile number
and a private test code, through the `fm-login` function (`supabase/functions/fm-login`). The code is
stored scrambled (bcrypt) in the database table `fm_secrets`, which only the server can read, and checked
by `fm_test_code_ok`. It is never in this repo or shown in the app, and with no code set, test login is
off. To change it, run in the SQL editor (6 digits):
`insert into public.fm_secrets (name, hash) values ('test_login_code', extensions.crypt('NEWCODE', extensions.gen_salt('bf'))) on conflict (name) do update set hash = excluded.hash, updated_at = now();` Wrong codes are limited (`fm_login_fails`): 5 an hour per number, 10 per network
address and 30 in all, then test login waits an hour. Anyone with the code can still sign in as any
number, so keep it private. The WhatsApp / SMS choice, the limits and the bot checks already work; only
the message isn't sent.

### Sign-in codes: WhatsApp first, SMS on request

**18 or older.** The sign-in card's tick travels with every code request (`p_adult`); `fm_otp_request` refuses a
request without it (`age-required`), so no code is sent: `fm-send-otp` only sends to numbers with a request there, and
`fm-login` (test login) only signs in a number that asked in the last 10 minutes. Once signed in, the confirmation is
kept on the account with its first time (`fm_profiles.adult_at`, `fm_confirm_adult`). Accounts from before the tick
are asked once, in a one-question box that can't be closed without ticking. The privacy policy says the same.

Every code request goes through `fm_otp_request` first: one code a minute and 5 an hour per number, 40
an hour per network address, and the channel the person picked. The sign-in card also has a hidden field
that only bots fill in and a minimum time, and Cloudflare Turnstile once its key is set. Codes are sent by
`fm-send-otp`, Supabase's **Send SMS hook**, through WhatsApp (Meta's WhatsApp Cloud API, about ₹0.12 a
code) or MSG91 SMS (about ₹0.15–0.25), and only to numbers that asked through the app in the last 10
minutes, so calling Supabase's API directly can't run up the bill. WhatsApp doesn't say straight away
whether a number has WhatsApp, so the code screen offers "Get it by SMS instead" after a minute.

To send real codes:
1. **WhatsApp:** in Meta Business Suite, add a WhatsApp Business phone number, create an
   **Authentication** template named `fm_login_code` (English, with a copy-code button) and a permanent
   access token (a system user). Then `supabase secrets set WHATSAPP_TOKEN=... WHATSAPP_PHONE_ID=...`
   (and `WHATSAPP_TEMPLATE` / `WHATSAPP_LANG` if yours differ).
2. **SMS:** register on the DLT portal (business, sender ID and an OTP template), set the template up in
   MSG91, then `supabase secrets set MSG91_AUTHKEY=... MSG91_TEMPLATE_ID=...`.
3. **Supabase:** Authentication → Sign In / Providers → Phone: on. Authentication → Auth Hooks → Send SMS
   hook → HTTPS: `https://tjgkcuzypstnanpsoogi.supabase.co/functions/v1/fm-send-otp`; generate its secret and
   `supabase secrets set SEND_SMS_HOOK_SECRET="v1,whsec_..."`.
4. **Bot check:** in Cloudflare, add a Turnstile widget for findmeflatmate.com,
   kamalmotiani1989-cmd.github.io and appassets.androidplatform.net (the Android app). Put its site key in
   `FM_CONFIG.turnstileSiteKey`, its secret in Supabase (Authentication → Attack Protection → CAPTCHA,
   Turnstile) and, while test login is on, `supabase secrets set TURNSTILE_SECRET=...` for `fm-login`.
5. Switch test login off: `testLogin: false` in `FM_CONFIG`, and `update fm_settings set test_login = false;`. The supabase-js library ships inside the app (`vendor/`), so it never depends on a CDN; if the
server can't be reached the app shows "Can't connect" instead of falling back to demo data.
Set `supabaseUrl` and `supabaseAnonKey` in `FM_CONFIG` back to "" to run the demo again.

## Go live

**Google Maps (optional).** In the Google Cloud console (billing on; India pricing has a large free
monthly allowance): enable **Maps JavaScript API** and **Places API (New)**, create an API key, restrict
it to **Websites** `https://findmeflatmate.com/*` and `https://appassets.androidplatform.net/*` (the
Android app), and to those two APIs. Put it in `FM_CONFIG.googleMapsKey` in `index.html` and publish.
Until then the app uses OpenStreetMap for the same features. **Set up:** the live key is in `FM_CONFIG`
(restricted to those two sites and those two APIs; it's a browser key, so being in the page is expected).
Keep a budget alert on the billing account.

1. Create a Supabase project. Under Authentication → Providers enable **Phone** (needs an SMS
   provider such as Twilio or MSG91).
2. Run `supabase/schema.sql` in the SQL editor. It's safe to re-run, so run it again after
   every update to this file. It also creates the public `fm-photos` storage bucket.
3. Create a Razorpay account and set the function secrets:
   ```
   supabase secrets set RAZORPAY_KEY_ID=... RAZORPAY_KEY_SECRET=... RAZORPAY_WEBHOOK_SECRET=...
   supabase functions deploy fm-pay --no-verify-jwt
   ```
4. In the Razorpay dashboard add a webhook to
   `https://<project>.supabase.co/functions/v1/fm-pay/webhook` for `payment.captured`.
5. Paste the project URL and **anon** key into `FM_CONFIG` at the top of the script in `index.html`.

### Push notifications (when the app is closed)

**Status:** switched on. Firebase project `findmeflatmate` (Android app `com.findmeflatmate.app`); the
service-account key is in `fm_server_keys` (only the push function can read it); `fm_settings.notify_url` and
`notify_secret` are set. The app's `google-services.json` is in `android/app/` (it identifies the app, it
isn't a secret; a GitHub secret `GOOGLE_SERVICES_JSON`, if set, replaces it), so phones register for push.
Steps, for a new project:

1. Create a Firebase project, add an **Android app** with package name `com.findmeflatmate.app`,
   and download `google-services.json`. Add its contents as the GitHub secret
   `GOOGLE_SERVICES_JSON`; the APK workflow picks it up automatically.
2. In Firebase → Project settings → Service accounts, generate a private key (JSON). Store it in the
   database (`insert into fm_server_keys (name, value) values ('fcm_service_account', '<json>')`, readable only
   by the push function), or set it as a function secret, together with a random notify secret:
   ```
   supabase secrets set FCM_SERVICE_ACCOUNT="$(cat service-account.json)" NOTIFY_SECRET=<random>
   supabase functions deploy fm-notify --no-verify-jwt
   ```
3. Tell the database where to send events (the `pg_net` extension must be enabled):
   ```sql
   update fm_settings set notify_url = 'https://<project>.supabase.co/functions/v1/fm-notify',
                          notify_secret = '<same random value>';
   ```
   Never put the service_role key in the page.
