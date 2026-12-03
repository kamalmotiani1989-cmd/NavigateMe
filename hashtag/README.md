# Hashtag

**Share Your World.** A social app built around topic communities: follow what you love, not just who you know.
Every #hashtag is a community with its own feed, members and top voices. Also: Moments, Reels, Explore, a creation
studio and profiles, in the Rustic Riverbed palette, with a ring-and-# app icon.

Open `hashtag/index.html` through any static server (`python3 -m http.server` in this folder) and either sign up or
tap **Look around with a demo account**.

## What's built: Phase 1 (working now)

This version runs entirely in the browser. Accounts, posts and photos are saved on the device (IndexedDB); the
database for the real backend is drafted in `supabase/schema.sql` and isn't connected yet.

| Area | What works |
| --- | --- |
| **Accounts** | Sign up (name, username, password of 8+ characters, the "13 or older" tick), log in, log out. Passwords are stored salted and hashed. |
| **Own your hashtag** | Every hashtag can have one owner. Claim an unclaimed one (up to 3): your name goes on top with a crown, your posts there carry an "Owner" tag, and you can edit its description and rules. Post in it at least every 14 days, or anyone can take it over. Starting a new hashtag makes you its owner. Discover lists hashtags open to claim. |
| **Battles** | The Battle tab shows two posts from one hashtag with names hidden: tap the better one. Ratings move like chess ratings, each hashtag has a **Ladder** (rank, wins, losses), the post on top at midnight is crowned that day's champion and joins the **Hall of fame**. Judging earns titles (Rookie judge to Legend judge). A new post plays a few opening battles against sample opponents so it has a rank at once. Profiles show crowns, hashtags owned and the battle record. |
| **Today** | The home screen is a short daily digest, not an endless feed: a greeting with how many posts are new, then one block per community you joined (cover, "N new", a sideways strip of its latest posts and reels, **Open**), then "From people you follow", and an end card ("That's everything for now"). New accounts see a three-step "How Hashtag works" card. With no communities yet, Today offers some to join in one tap, starter packs and "Popular right now". |
| **Posting** | Post starts with "Where are you posting?": pick a community first, then a photo or a video; the tag is filled in for you. |
| **Photo posts** | Choose up to 10 photos (a carousel), then **Post Studio** filters (Electric, Navy, Glow, Warm, Fade, Mono, Noir), a caption, and suggested hashtags. Photos are cropped to between 4:5 and 1.91:1 and saved at 1080 px. |
| **Stars** | Posts are starred, not liked: a **Star** button with the count in words, or double-tap the photo. Buttons on a post carry words (Stars, comment count, Save). The post title is its community, with the author underneath. |
| **Comments** | Comment, reply (pre-fills `@name`), like a comment, delete your own (or any comment on your post), report. |
| **Sharing & saving** | Share uses the phone's share sheet (or copies the link). Saved posts go to a private tab on your profile. |
| **Profiles** | Username, photo, bio, posts, followers and following (lists), posts grid, saved posts, creator badges, edit profile, share profile. |
| **Explore** | Search people and #hashtags, Daily Spotlight, trending hashtags, popular creators, trending posts. |
| **Communities** | The centre of the app. Every #tag is a community with a cover, a one-line description, members, a **Latest** feed, **Top** posts, **Reels**, a **Members** list, **Top voices** (ranked by likes in that community) and related communities. **Join** or leave, **Post here** (starts a post with the tag filled in), share the link. A directory (`#/communities`) lists yours with "new" counts, lets you search and discover, and **Start one** creates a new community with a name and a description. Sample communities start with a sample member count, the same way sample posts start with sample likes. |
| **Notifications** | Likes, comments, @mentions, follows, follow requests (confirm or delete), with an unread count. |
| **Safety & privacy** | Private account (follow requests), block and unblock, report posts, comments and accounts. **Community Guidelines** page (linked at sign-up and in Settings) including the child-safety rule. **Delete my account** in Settings removes the profile, posts, reels, Moments, comments and likes. |
| **Creator badges** | Earned automatically: First post, Community voice (first comment), Well loved (10 likes), Creator (10 posts). |
| **Reels** | A full-screen vertical feed with snap scrolling: tap to pause, double-tap to like, comments in a sheet, save, share, follow, sound on or off, view counts and a progress bar. Make one in Create: a video up to 90 seconds and 100 MB, Post Studio filters, text on the video, a caption with hashtags; the cover is taken from the clip. Reels show on profiles (their own tab), in Saved and in Explore. Sample creators have animated scenes drawn by the app. Pulled forward from Phase 2; trimming, music and captions-from-speech come later. |
| **Moments** | 24-hour photo stories: a row of small picture cards on Today (unseen first, then people you follow), a full-screen viewer with progress bars, tap left or right, hold to pause, arrow keys, emoji reactions (sent as notifications), "Seen by" and delete on your own. Pulled forward from Phase 2; Close Friends and video come later. |
| **First run** | After sign-up, pick communities to join; Home is built from them and up to three matching creators are followed. Posting with a #tag joins you to that community. Profiles show the communities a person is in. |
| **Starter packs** | One tap joins a themed set of communities and follows their top voice (on the first-run screen and in the directory). |
| **Community rules & top voices** | Each community shows pinned rules. The three most-liked creators in a community get a "Top voice" tag on their posts there. Your first post in a community gets a welcome comment from a sample member. |
| **Saved (collections)** | Its own tab: everything you save is sorted into one board per community, private to you. The profile Saved tab can also be filtered by community. |
| **Look** | The Rustic Riverbed palette (#2B4D59 slate, #39998E teal, #FFDC7C sun, #FFAA67 apricot, #DA674A clay) in liquid glass, dark and light. The sign-in screen is the palette card itself: five stripes, solid above and melting into each other below, under a frosted card. Settings → Appearance: Auto (follows the phone), Light or Dark. |
| **Layout** | Phones get a five-tab bottom bar with words under each icon: **Today, Battle, Post, Discover, You** (Saved opens from You). Notifications (bell) and Messages sit at the top. Reels open from Discover and from each community. Computers get a left sidebar. |

The sample creators and their photos are drawn by the app itself (vector scenes), so it needs no image hosting.
**Settings → Reset this device** deletes everything and starts the sample world again.

Messages opens a "Coming in Phase 2" page that says what it will do.

## Roadmap (from the concept document)

- **Phase 1 (this version):** accounts, profiles, home feed, photo posts, likes and comments.
  Next step: connect the backend (Supabase Auth, the tables in `supabase/schema.sql`, photo storage) so
  accounts work across devices and people see each other.
- **Phase 2:** Moments (24-hour stories, reactions, Close Friends), Explore upgrades, Messages (chats, groups,
  photos, voice), Hashtag Reels (vertical video, editing, captions, filters, licensed music).
- **Phase 3:** Creator badges (expanded), Profile Themes (colours, backgrounds, layouts), Daily Spotlight
  (curated), the full Post Studio (stickers, layouts, AI-assisted tools).
- **Phase 4:** creator analytics, community groups, live streaming, advanced video editing, post scheduling,
  collaboration tools.

## Files

- `index.html`: the whole app (HTML, CSS and JavaScript, no build step).
- `icons/logo.svg`: the app icon (home screen and browser tab): a cream ring around a # on a tile in the palette colours.
- `icons/mark.svg`: the logo shown inside the app: a # filled with the diagonal palette stripes.
- `manifest.webmanifest`: makes it installable as a home-screen app.
- `supabase/schema.sql`: the Phase 1 database draft, with row-level security (private accounts, blocks).

## Android app (APK)

`android/` is a small Android project that shows this web app, bundled inside the APK, in a full-screen WebView
(no internet needed, same on-device storage). It adds the photo/video picker, the back button and Android's share
sheet. Build with Android Studio, or `gradle assembleDebug` inside `android/` with the Android SDK installed; the APK
lands in `android/app/build/outputs/apk/debug/`. The web files are copied in at build time, so the APK always matches
`index.html`. Target SDK is 34; Google Play requires a newer target and its user-content rules before a store release.
