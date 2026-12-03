# Product features and design choices that drive engagement and retention in community-first / interest-based social apps (2024-2026)

> Method note for the report writer: research ran on 3 Dec 2026. Direct page fetches were blocked by the session's network allowlist (lennysnewsletter.com, blog.duolingo.com, optimizely.com, about.fb.com all failed to resolve), so every finding below comes from web-search result summaries of the linked pages, not from a full read of the page. Numbers are reported as the search summaries gave them; where I could not tell which of several returned links carried a figure, I say so. Verify any figure that the final report leans on heavily.

## 1. What mechanics do Reddit, Discord, Pinterest, Lemon8, Bluesky, Threads, Strava, Letterboxd, Geneva and similar apps use to make interest communities feel alive?

### Takeaway
The recurring toolkit is small and buildable: per-community identity (flair, roles, badges for top contributors), lightweight positive feedback (kudos, saves), curated entry points (starter packs, custom feeds, previewable communities), recurring rituals (challenges, year-in-review, club events) and visible norms (pinned rules). Threads' 2025 Communities launch is the closest current analogue to a hashtag-community app and copies Reddit's flair and top-contributor recognition almost directly.

### Cited Findings

**Threads (topic tags to Communities) - closest analogue to a hashtag-community app**
- Meta launched Threads Communities in October 2025, tested across more than 100 popular topics and built on top of existing topic tags and custom feeds; later reporting put the count above 200. — [Meta Newsroom](https://about.fb.com/news/2025/10/introducing-threads-communities/); [TechCrunch, Oct 2025](https://techcrunch.com/2025/10/02/threads-takes-on-x-with-new-communities-feature); [TechCrunch, Dec 2025](https://techcrunch.com/2025/12/15/threads-adds-new-communities-tests-badges-for-highly-engaged-members)
- Flair: members pick a label describing what they talk about in that community; it shows on all their posts there, is per-community (does not carry across), and the options are chosen by "community champions". Still in testing as of Dec 2025. — [TechCrunch, Dec 2025](https://techcrunch.com/2025/12/15/threads-adds-new-communities-tests-badges-for-highly-engaged-members); [Social Media Today](https://socialmediatoday.com/news/threads-adds-more-community-champion-badges/873523)
- Champion badge: a profile badge given to a limited number of people who are highly followed in the community, post regularly and keep replies going. Reporting is unclear on how many people per community can hold it. — [TechCrunch, Dec 2025](https://techcrunch.com/2025/12/15/threads-adds-new-communities-tests-badges-for-highly-engaged-members); [9to5Mac](https://9to5mac.com/2025/12/15/threads-communities-champion-badges/)
- Coverage also describes member counts being shown on communities ("community counts"). — [VOI](https://voi.id/en/amp/543641)

**Bluesky (starter packs, custom feeds)**
- Starter packs launched June 2024: a shareable bundle of recommended accounts plus up to 3 custom feeds that a new user can follow in one tap. Bluesky's FAQ says up to 150 people; launch press said 50, so the limit appears to have been raised. — [Bluesky blog](https://bsky.social/about/blog/06-26-2024-starter-packs); [TechCrunch, Jun 2024](https://techcrunch.com/2024/06/27/bluesky-lets-you-curate-accounts-and-feeds-to-follow-with-its-starter-pack-feature)
- Academic study (Lancaster / TU Darmstadt / City St George's, 2025): users included in starter packs received up to 85% more followers and posted 60% more than similar users not included; only 6.25% of users were in a pack at the time. — [Lancaster University news](https://www.lancaster.ac.uk/news/starter-packs-have-played-a-central-role-in-blueskys-rapid-growth-new-study-shows); [arXiv 2501.11605](https://arxiv.org/html/2501.11605v2)

**Reddit (flair, achievements, streaks, awards, mod tools)**
- Reddit relaunched Achievements on profiles in April 2024 (an earlier version ran 2020-2023), with streaks alongside. Streaks count real interactions only: scrolling or logging in does not count, nor does NSFW activity. — [mirror of r/EncyclopaediaOfReddit wiki](https://reddit.birdcat.cafe/r/EncyclopaediaOfReddit/comments/110mk6u) (community-maintained, not an official Reddit page)
- Community achievements (May 2024): community-level milestones; moderators can opt their subreddit out of specific achievements or entirely; mature/private/restricted subreddits are not eligible. — [r/modnews post, mirrored](https://lr.in.psf.lt/r/modnews/comments/1cjcrx5/recognizing_community_milestones_with_new/lcgsluj/?context=3)
- Reddit reintroduced its awards system in May 2024. — [TechCrunch](https://techcrunch.com/2024/05/16/reddit-reintroduces-its-awards-system)
- A third-party teardown says Reddit launched streaks, achievements, leaderboards and collectible in-app-purchase systems from Q1 2024 onward. — [Liquid & Grit](https://www.liquidandgrit.com/how-reddit-grew-dau-by-39-and-arpu-by-23-yoy) (third-party analysis; causal attribution to DAU growth is theirs, not Reddit's)

**Discord (onboarding, roles, default channels, insights)**
- Community Onboarding asks new members questions and assigns channels/roles from the answers; Discord's help article says onboarding can only be enabled with at least 7 default channels, at least 5 of them open for @everyone to read and post. (Requirement may have changed; verify.) — [Discord support](https://support.discord.com/hc/en-us/articles/11074987197975)
- Discord tells admins to pick default channels that members actually read and talk in, using Server Insights, and not to default people into channels most newcomers will not find useful. — [Discord community guide](https://discord.com/community/onboarding-new-members); [Server Insights guide](https://discord.com/community/understanding-server-insights)
- Discord defines first-week retention as the share of new members who visit again 7-14 days after joining, and exposes visitors, "communicators" and new-member retention to admins of servers with roughly 500+ members. — [Discord: using insights](https://discord.com/community/using-insights-to-improve-community-growth-engagement); [Server Insights support](https://support.discord.com/hc/en-us/articles/360032807371)

**Strava (kudos, clubs, challenges, group activities)**
- Strava's Year in Sport 2025 (data 1 Sep 2024 - 30 Aug 2025, plus a 30,000+ respondent survey): about 14 billion kudos given, up 20% year on year; new clubs nearly quadrupled, reaching one million clubs in total; hiking clubs grew 5.8x and running clubs 3.5x; club-organised events rose 1.5x. — coverage in [Running Insight](https://www.runninginsight.com/movement-is-in-running-is-cool-and-community-rules) and [BikeRadar](https://www.bikeradar.com/news/strava-year-in-sport-2025) (I did not reach Strava's own report; exact figure-to-article mapping not verified)
- Activities with photos receive about 3.1x more kudos than those without; group activities get about twice the kudos of solo efforts (the latter from Strava's mid-2025 data). — [Athletech News](https://athletechnews.com/strava-mid-year-data-running-cycling/); [T3](https://www.t3.com/active/running/strava-year-in-sport-trend-report-2025)
- 2024 report: 59% increase in running clubs and an 18% rise in group runs with 10+ participants. — [Marathon Handbook](https://marathonhandbook.com/strava-2024-year-in-sport-report/)
- Older (2021): Strava reported a 4x increase in challenge participation and 189,000 new clubs. — [DC Rainmaker](https://dcrainmaker.com/2021/12/strava-publishes-review.html)

**Letterboxd (diary, lists, ratings, year in review)**
- Membership: 1.8M (2020), 11.4M (end 2023), 17M (end 2024), over 30M by July 2026, with 10M joining between Jan 2025 and Jan 2026. — [Wikipedia](https://en.wikipedia.org/wiki/Letterboxd) (secondary; an older aggregator figure of 26M also circulates)
- 2025 activity: 898.5M films logged (+28%), 143.6M reviews (+49%), 672.5M ratings (+36%), 12.9M lists created (+88%). — [Wikipedia](https://en.wikipedia.org/wiki/Letterboxd)
- A personal Year in Review page needs at least 10 diary entries in the year (Pro members get the page; others get an opt-in email summary). — [Letterboxd FAQ](https://letterboxd.com/about/faq/)
- Semafor (Apr 2026) describes Letterboxd as under-monetised relative to peers despite its user growth. — [Semafor](https://www.semafor.com/article/04/26/2026/whats-next-for-letterboxd)

**Pinterest and Lemon8 (save-centric, collage and template formats)**
- Pinterest's CEO said users are roughly three times more likely to save collage Pins than other Pins, and Gen Z make up nearly 70% of collage creators; Gen Z is over 40% of Pinterest's users. — [TechCrunch, May 2024](https://techcrunch.com/2024/05/01/pinterest-says-its-ai-powered-collages-are-now-more-engaging-than-pins)
- Pinterest added remixing of other people's collages (Sep 2024) and turning a board into a video for sharing to Instagram/TikTok (Jun 2024). — [TechCrunch, Sep 2024](https://techcrunch.com/2024/09/24/pinterest-launches-a-feature-to-let-users-remix-collages-created-by-others); [TechCrunch, Jun 2024](https://techcrunch.com/2024/06/25/inspired-by-gen-z-pinterest-users-can-now-turn-boards-into-videos-for-sharing-on-instagram-and-tiktok)
- Lemon8 (ByteDance, modelled on Xiaohongshu): Following and For You feeds; built-in collage, sticker and text-template editing; brands commonly judge campaigns by saves rather than reach. Reported at 50M+ installs and 16M+ MAU as of March 2025. — [KrASIA](https://kr-asia.com/bytedances-lemon8-borrows-from-xiaohongshu-but-can-it-keep-users-hooked); [Campaign Asia](https://www.campaignasia.com/article/is-lemon8-the-next-big-platform-for-niche-aesthetic-marketing/qnohokxqzcwq1eyiwwcq2vhyve)

### Inferences
- For a hashtag-community app, the Threads design is the nearest template: tag-based community, join button, member count, per-community flair chosen from a moderator-defined list, and a scarce badge for top contributors. All of these are client-plus-simple-backend features.
- "Starter pack" translates directly: a shareable link that joins a new user to a bundle of hashtag communities and follows their top contributors in one tap. It doubles as an acquisition surface (creators share their pack) and as an onboarding shortcut.
- Strava's and Pinterest's numbers suggest the cheap reaction (kudos) and the save are the highest-volume interactions; a photo/video app should make a one-tap positive reaction and a save-to-collection first-class, and should expect media posts and group/tagged posts to attract more feedback.
- Reddit's streak rule (only real contribution counts, not opening the app) is a deliberate design choice worth copying if streaks are used at all: it rewards participation rather than presence.
- Year-in-review / recap features (Letterboxd, Strava, Reddit Recap) are a once-a-year sharing spike that requires only that the app log user activity from the start; a per-community "your year in #film-photography" is a natural fit.

### Gaps
- Geneva: I found no usable 2024-2026 reporting on its mechanics or outcomes in this pass (it was acquired by Bumble in 2024, which I recall but did not source here).
- No published data on whether Threads flair/champion badges changed posting or retention; Meta has only described the features.
- No reliable data on weekly threads, daily prompts or pinned posts as retention drivers at Reddit or Discord scale; these are widespread practice but I found only practitioner advice, not measurements.
- Lemon8's US availability is reported inconsistently (one source says it ceased US operation on 18 Jan 2025; others describe it operating after the TikTok US deal).
- Custom-feed usage and retention at Bluesky: no data found.

## 2. What published data or credible reporting exists on which mechanics raise retention, posting rate or return visits?

### Takeaway
The strongest quantified evidence is for streaks (Duolingo), getting a reply to a first post (academic studies), showing content before asking for a commitment (Reddit onboarding test), visible community rules (r/science experiment) and curated starter lists (Bluesky study). Evidence for leaderboards and for a single daily prompt is mixed to negative: Duolingo reported a neutral leaderboard change, and BeReal's one-prompt-a-day model lost most of its daily users.

### Cited Findings

**Streaks (Duolingo)**
- Duolingo reports that learners who reach a 7-day streak are 2.4 times more likely to return the next day than learners without a streak; one streak change raised the number of learners on 7+ day streaks by over 40%. — [Duolingo blog](https://blog.duolingo.com/improving-the-streak)
- Duolingo's retention PM describes the streak as the company's most important growth lever, refined through 600+ experiments. Reported wins: changing a button from "continue" to "commit to my goal" significantly increased retention; letting users choose their streak goal increased retention; retention is most fragile in the first seven days. — [Lenny's Podcast / Newsletter, Jackson Shuttleworth](https://www.lennysnewsletter.com/p/duolingo-streaks)
- Former CPO Jorge Mazal credits a set of efforts (streaks, leaderboards, notifications) with growing DAU 4.5x over four years (published 2023; covers roughly 2018-2022). The same article reports one leaderboard update with a completely neutral result: no change in retention or DAU. — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/how-duolingo-reignited-user-growth)
- Sensor Tower reported a record 17M DAU for Duolingo in June 2023 and linked it to the streak feature. — [Sensor Tower](https://sensortower.com/blog/duolingo-streak-feature-app-engagement-growth)

**First-post feedback (academic; older but the most rigorous)**
- Usenet study of 2,777 newcomers across six newsgroups: about 61% got a reply to their first post, and those who did were 12 percentage points more likely to post again (44% to 56%). A larger analysis across 99 groups found the same, with positive replies mattering most; newcomers were less likely than regulars to get a reply at all. Dates from the mid-2000s. — [Joyce & Kraut, listed at scite](https://scite.ai/authors/elisabeth-joyce-ZGKALM); [Kraut et al. paper PDF](https://www.dhi.ac.uk/san/waysofbeing/data/communication-zangana-kraut-2008.pdf)
- Reddit weight-loss community (2016): receiving any social feedback on a first post corresponded to by far the largest relative boost in the probability of returning. Observational. — [arXiv 1602.07936](https://arxiv.org/pdf/1602.07936)
- The effect reverses in hostile communities: on hate subreddits, a reply to a first post was associated with lower continued activity because replies were more often attacks (2023). — [arXiv 2303.13641](https://arxiv.org/pdf/2303.13641)
- A 2024 quasi-experimental study of positive feedback on Reddit exists; I did not retrieve its results. — [arXiv 2409.20410](https://arxiv.org/html/2409.20410v2)

**Visible rules / norms**
- Field experiment on r/science (about 13M subscribers, 2,190 discussions; PNAS 2019): pinning community rules at the top of discussions raised newcomer participation by about 70% on average and raised newcomer rule compliance by a little over 8 percentage points (baseline about 52.5%). — [Matias, PNAS via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6525516); [ScienceDaily](https://www.sciencedaily.com/releases/2019/04/190429154521.htm)
- Caveat: the earlier 2016 analysis found the opposite in AMA threads, where a sticky rules comment cut newcomer comments by 65.5% on average. — [CivilServant report](https://cdn.jsdelivr.net/gh/c4fcm/CivilServant-Analysis@8e972ccaed7920ee61c281a62c7a41f43304c142/reports/sticky_comment_experiment_results_r_science.10.2016.html)
- A separate study of thousands of subreddits found that adding rules improves members' perception of governance immediately, but the effect fades after about six months. — [arXiv 2501.14163](https://arxiv.org/pdf/2501.14163)

**Kudos / peer effects (Strava)**
- Dutch study of five Strava clubs (329 members): members who received more kudos ran more, but in four of five clubs what close friends in the club were doing mattered more than kudos. Small, regionally limited sample. — [Canadian Running](https://runningmagazine.ca/?p=91520)

**Daily prompt (BeReal) - cautionary**
- Third-party estimates: BeReal fell from about 73.5M active users (Aug 2022) to about 23M (Jan 2024); daily users reportedly dropped from about 15M (Oct 2022) to about 6M (spring 2023). BeReal disputed this, claiming 25M+ DAU in Sept 2023. It sold to Voodoo in 2024 for EUR 500M. — [TechCrunch, Sep 2023](https://techcrunch.com/2023/09/29/bereal-pushes-back-at-report-that-its-losing-steam-says-it-now-has-25m-daily-users); [Gizmodo / Similarweb](https://gizmodo.com/bereal-userbase-continues-to-shrink-similarweb-1850887998); [Wikipedia](https://en.wikipedia.org/wiki/BeReal)
- Commentary attributes the decline to the core design: limiting users to one post a day reduced the app's reasons to return, and one report found only 9% of users opened the app daily (I could not confirm which of the returned sources carried the 9% figure). — [Platformer](https://platformer.news/how-bereal-missed-its-moment); [Social Media Today](https://www.socialmediatoday.com/news/bereal-is-struggling-to-add-users-running-out-of-funding/710400/)

**Curated starter lists (Bluesky)** — see section 1: +85% followers and +60% posts for accounts included in starter packs. — [arXiv 2501.11605](https://arxiv.org/html/2501.11605v2)

**Save-oriented formats (Pinterest)** — collage Pins saved about 3x more than other Pins. — [TechCrunch](https://techcrunch.com/2024/05/01/pinterest-says-its-ai-powered-collages-are-now-more-engaging-than-pins)

### Inferences
- The best-supported single intervention for a new community app is guaranteeing that a newcomer's first post gets a friendly response quickly (surface first posts to top contributors, mark them "first post in #tag", notify moderators). It is cheap and the evidence spans Usenet and Reddit.
- Streaks work for a solo daily habit (lessons). The Duolingo evidence does not automatically transfer to social posting; BeReal shows that a forced daily cadence with a single content slot does not hold users. If used, a weekly community-participation streak with a "freeze" is the lower-risk form (see section 4 for regulatory risk).
- Leaderboards are not a reliable win on their own (Duolingo's neutral test); "top contributors this week" per community is better justified as recognition (Threads champion, Reddit flair) than as a retention lever.
- Pinned rules are worth building on day one: one cheap UI element raised both newcomer participation and compliance in a large randomised test, though the effect depended on thread type.
- Almost all vendor-published numbers (Duolingo, Strava, Pinterest) are self-reported and selected; the academic studies are older or observational.

### Gaps
- No published causal data from Strava on kudos, clubs or challenges and retention; only volume figures. A widely repeated claim of Strava 30-day retention (16% iOS / 8% Android, attributed to Apptopia) traces to a student project and could not be verified.
- No published Snapchat data on streaks and retention found.
- No reliable numbers on Discord roles, Reddit karma or flair and retention.
- Lenny's Newsletter and Duolingo blog pages could not be opened; CURR details and exact leaderboard uplift figures (Mazal's article reports an early leaderboard win on learning time, which I recall but could not source here) are not included.
- A claim that 90% of Duolingo DAU sit in one behavioural state appears in a student case study and is unverified; excluded.

## 3. What onboarding patterns best get a new user to a "first good session"?

### Takeaway
Show real content before asking for commitments, keep the interest picker local and short, collect extra signals after sign-up rather than before, and define an activation metric from your own retained-versus-churned cohorts instead of borrowing a famous number. Reddit's current direction is "useful out of the box": a personalised feed with as little set-up as possible.

### Cited Findings
- Reddit onboarding test (Optimizely interview with a Reddit growth PM; undated in my results, likely several years old): an iOS flow that asked users to sign up for communities produced no retention increase; an Android flow that let users preview what a community contained before joining did increase retention. Stated lesson: showing users more content lets them make better choices about their home feed. — [Optimizely](https://www.optimizely.com/insights/blog/ask-an-experimenter-kevin-chen-growth-pm-at-reddit/)
- Reddit Q3 2025 shareholder letter: 2026 priorities include streamlining onboarding so users can engage "out of the box" with less friction and a dynamically personalised home feed. On the Q4 2025 call management said it ran numerous onboarding experiments to improve retention of new and casual users. Reddit plans to stop reporting logged-in versus logged-out users in 2026 because instant personalisation blurs the distinction. — [Reddit Q3 25 letter](https://s203.q4cdn.com/380862485/files/doc_financials/2025/q3/Q3-25-Shareholder-Letter.pdf); [Reddit Q4 25 call transcript](https://s203.q4cdn.com/380862485/files/doc_financials/2025/q4/Reddit-Q4-25-Earnings-Call-Transcript.pdf)
- Pinterest (2016, older): replacing the US topic list in the new-user interest picker with country-specific topics raised activation; new users were 5-10% more likely to return. — [Pinterest Engineering](https://medium.com/pinterest-engineering/personalizing-pinterests-new-user-experience-abroad-60f8f55177ac)
- Pinterest (2018, older): across 20+ experiments, an extra signal-collection step placed before sign-up raised activation about 7% but cut Google sign-ups about 30%; moving the step after sign-up kept the gain and raised onboarding completion 11%. — [Pinterest Engineering](https://medium.com/@Pinterest_Engineering/exploring-effective-user-signals-585507d8e926)
- Activation metrics: Facebook's "7 friends in 10 days" was derived by comparing retained and churned cohorts; Amplitude reports adding 7 friends raised the chance of two-month retention almost 20-fold. Twitter's "follow 30 accounts" is widely repeated but I found no primary source. — [Amplitude](https://amplitude.com/blog/find-the-key-to-your-apps-growth-without-an-army-of-data-scientists); [Mode](https://mode.com/blog/facebook-aha-moment-simpler-than-you-think/); [Andrew Chen](https://andrewchen.com/my-quora-answer-to-how-do-you-find-insights-like-facebooks-7-friends-in-10-days-to-grow-your-product-faster/)
- Critique: the specific number is illustrative ("it could have been 10 friends in 12 days") and the relationship is correlational; users who add seven friends may have stayed for other reasons. — [Mixpanel](https://mixpanel.com/blog/magic-numbers-are-an-illusion/)
- Discord: first-week retention (return 7-14 days after joining) is the metric Discord tells community admins to watch when tuning onboarding; changes take a week or two to show. — [Discord](https://discord.com/community/using-insights-to-improve-community-growth-engagement)
- Bluesky starter packs as an onboarding shortcut: one tap follows a curated set of accounts and feeds. — [Bluesky blog](https://bsky.social/about/blog/06-26-2024-starter-packs)
- Duolingo: retention is most fragile in the first seven days; an explicit commitment step ("commit to my goal") raised retention. — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/duolingo-streaks)

### Inferences
- Buildable onboarding sequence for a hashtag-community app: (1) land in a populated, scrollable feed before or immediately after sign-up; (2) interest picker of local, concrete hashtag communities shown as content previews (three or four real posts each), not bare labels; (3) join via preview, with a starter-pack link able to pre-join several; (4) ask for extra profile signals after the first feed view; (5) nudge a low-effort first contribution (reaction, save, reply) before a first post; (6) when the first post happens, route it to people likely to reply.
- A reasonable starting activation hypothesis to test, not a proven figure: "joined N communities and made one interaction in the first session", validated against week-1 return. The number N should come from the app's own cohort data.
- Empty communities are the main risk for a new app: the Reddit result implies previews only help when there is content to preview, so seed a small number of communities densely rather than opening many hashtags thinly.

### Gaps
- No 2024-2026 published onboarding experiment results with numbers from Reddit, Threads, Bluesky, Lemon8 or Pinterest; the quantified Pinterest and Reddit tests are from roughly 2016-2019.
- No public data on first-post nudges specifically.
- No primary source for Twitter's "follow 30" activation figure.
- Reforge, a16z and NFX essays were not reached in this pass.

## 4. Which engagement mechanics are now criticised as manipulative or harmful, and what healthier alternatives do apps use?

### Takeaway
In 2026 infinite scroll, autoplay, push notifications and streaks moved from ethical criticism to regulatory target in the EU: the Commission issued preliminary DSA findings against TikTok (Feb 2026) and Meta (Jul 2026), and a proposed Digital Fairness Act would let users switch off streaks and autoplay. A new app should ship these as user-controllable from the start; the established alternatives are caught-up markers, optional like counts, quiet/sleep modes and break reminders.

### Cited Findings

**Regulation**
- 6 Feb 2026: the European Commission preliminarily found TikTok's addictive design in breach of the DSA, citing infinite scroll, autoplay, push notifications and the highly personalised recommender. Suggested remedies: disable infinite scroll, add effective screen-time breaks including at night, adapt the recommender. Preliminary only; TikTok called the findings "categorically false and entirely meritless"; no fine yet. — [European Commission](https://digital-strategy.ec.europa.eu/en/news/commission-preliminarily-finds-tiktoks-addictive-design-breach-digital-services-act); [Euronews](https://www.euronews.com/next/2026/02/06/tiktoks-addictive-design-breaches-eu-law-commission-says)
- Jul 2026: a similar preliminary finding against Facebook and Instagram; the Commission told Meta to disable autoplay and infinite scroll by default or face fines up to 6% of global revenue. — [The Next Web](https://thenextweb.com/news/eu-meta-addictive-design-dsa-findings-instagram-facebook)
- Nov 2026: the EU's proposed Digital Fairness Act would ban dark patterns, let users turn off addictive features such as streaks and autoplay, and make subscriptions easier to cancel. Proposal, not law; earlier analysis discussed off-by-default with opt-in. — [gHacks](https://www.ghacks.net/2026/11/11/eu-proposes-digital-fairness-act-to-ban-dark-patterns-and-let-users-turn-off-streaks-and-autoplay/); [Osborne Clarke](https://www.osborneclarke.com/insights/digital-fairness-act-unpacked-addictive-design); [European Parliament legislative train](https://www.europarl.europa.eu/legislative-train/theme-protecting-our-democracy-upholding-our-values/file-digital-fairness-act)
- Spanish regulators (CNMC and AEPD) also published on addictive design in July 2026. — [AEPD](https://www.aepd.es/en/press-and-communication/blog/addictive-design-and-digital-platforms-when-engaging-users-crosses-regulatory-line)

**Streak pressure**
- Bits of Freedom study of Snapchat gamification (Mar 2026, summarised by EDRi): young users feel pressure from others to keep streaks going, fear disappointing them, get reminded by the other person, and some spend more time on Snapchat than they want. — [EDRi](https://edri.org/our-work/new-study-reveals-how-young-people-are-influenced-by-gamification-features-on-snapchat/)
- Peer-reviewed study (van Essen et al., 2023): a small but real association between Snapchat streaks and problematic smartphone use / fear of missing out in early adolescents; one reading argues streaks are mostly normal communication. Evidence shows association and perceived pressure, not proven causation. — [summary at UBC blog](https://blogs.ubc.ca/etec523/?p=11212)

**Public like counts**
- Experiment with 280 US Instagram users (Wallace & Buil, 2021): effects depend on like volume and visibility; getting more likes than desired reduced loneliness but increased negative affect, and visibility made that worse; with low likes, visibility made no difference. — [University of Galway](https://www.universityofgalway.ie/about-us/news-and-events/news-archive/2021/february/study-finds-instagram-likes-can-make-you-less-lonely-but-more-unhappy-.html)
- Instagram framed hiding likes as reducing competition and social comparison; academics noted content matters more than counts for self-esteem. — [PBS NewsHour](https://www.pbs.org/newshour/science/how-removing-likes-from-instagram-could-affect-our-mental-health)

**Healthier alternatives shipped by large apps**
- "You're All Caught Up": tells people when they have seen all recent feed content, to limit mindless scrolling. — [Meta time-management tools PDF](https://about.fb.com/wp-content/uploads/2021/11/Time-Management-Tools-on-FB_IG-1.pdf)
- Quiet Mode (Jan 2023): pauses notifications, changes activity status, auto-replies to DMs; folded into Sleep mode in Sept 2024 with scheduled days and times. — [Meta Newsroom](https://about.fb.com/news/2023/01/instagram-quiet-mode/); [Meta teen-tools timeline](https://www.meta.com/en-gb/help/policies/809291991003600/)
- Nighttime nudges for teens (Jan 2024): shown after more than 10 minutes in Reels or DMs late at night; cannot be switched off. — [TechCrunch](https://techcrunch.com/2024/01/18/instagrams-new-nighttime-nudges-aim-to-reduce-teens-time-on-the-app/)
- Reddit's streak counts contributions, not opens or scrolling. — [r/EncyclopaediaOfReddit mirror](https://reddit.birdcat.cafe/r/EncyclopaediaOfReddit/comments/110mk6u)
- Duolingo found that giving users control (choosing their own streak goal) raised retention rather than lowering it. — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/duolingo-streaks)

### Inferences
- Design defaults that are both defensible and cheap for a new app: finite community feeds with a "caught up in #tag" marker; no autoplay-next by default on short video, or a clear setting; streaks optional, weekly rather than daily, with freezes and no loss-framed push notifications; like counts optional per user (hide own / hide others'); quiet hours and a usage reminder in settings; notification batching into a digest.
- Because the community is the unit, a caught-up marker fits naturally: "you have seen everything new in your communities" is a satisfying end state and a reason to return later, not only a wellbeing gesture.
- EU exposure matters for any app available in the EU even when small: the DSA enforcement so far targets very large platforms, but the Digital Fairness Act is consumer law and, if adopted as described, would apply broadly. This is an inference from the coverage; the final text is not settled.

### Gaps
- No outcome data found on whether caught-up markers, hidden likes or break reminders affect retention or wellbeing; Meta's "Project Daisy" results did not surface.
- No final decision in the TikTok or Meta DSA cases and no adopted DFA text as of these sources.
- US state-level laws on addictive feeds for minors (e.g. New York, California) were not researched in this pass.

## 5. What moderation and safety basics do community apps need from day one?

### Takeaway
The non-negotiable floor is set by the app stores: content filtering, in-app reporting of content and users, user blocking, published terms and contact details, and timely action on reports. Beyond that, the evidence favours visible per-community rules, community-level moderators with simple tools, and planning for report volume that grows faster than users.

### Cited Findings
- Apple App Review Guideline 1.2 (user-generated content) requires: a method for filtering objectionable material, a mechanism to report offensive content with timely responses, the ability to block abusive users, and published contact information. Developers report reviewers in practice expecting action on reports within 24 hours (forum anecdotes, not official text). — [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/); [Apple developer forum](https://developer.apple.com/forums/thread/807358)
- Google Play UGC policy requires: clear terms of use, an in-app system for reporting objectionable content and users, and a block function, all readily accessible; incidental sexual content must be hidden by default behind a filter requiring at least two user actions. — [Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/9876937)
- Bluesky 2025 transparency report (published 29 Jan 2026): user reports rose from 6.48M in 2024 to 9.97M in 2025 (+54%); the company ran 24/7 moderation with specialised child-safety teams; legal requests rose about fivefold. In 2024, reports had grown 17x during rapid user growth. — [Bluesky transparency report](https://bsky.social/about/blog/01-29-2026-transparency-report-2025); [TechCrunch, Jan 2025](https://techcrunch.com/2025/01/17/bluesky-saw-17x-increase-in-moderation-reports-in-2024-after-rapid-growth)
- Bluesky's approach stacks platform moderation with user-chosen labelers and emphasises labels and user control over bans; Ozone is its open-source tool for a team that receives reports and acts on them. — [Bluesky stackable moderation](https://bsky.social/about/blog/03-12-2024-stackable-moderation); [Bluesky moderation architecture](https://docs.bsky.app/blog/blueskys-moderation-architecture)
- Pinned rules raised newcomer compliance by about 8 percentage points and participation by about 70% in the r/science experiment (see section 2). — [PNAS via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6525516)
- Reddit "Post Guidance" (rule feedback shown to the author while composing, before posting) has been studied academically; I did not retrieve the results. — [arXiv 2411.16814](https://arxiv.org/abs/2411.16814)
- Reddit lets moderators opt their community out of gamified community achievements, and excludes mature/private communities from them. — [r/modnews mirror](https://lr.in.psf.lt/r/modnews/comments/1cjcrx5/recognizing_community_milestones_with_new/lcgsluj/?context=3)
- Hostile replies to newcomers reduce their continued activity. — [arXiv 2303.13641](https://arxiv.org/pdf/2303.13641)

### Inferences
- Day-one checklist a small team can build: report button on every post, comment, story, video and profile with reason categories; block and mute; a moderation queue with a target response time under 24 hours; keyword and media filtering before publish; terms and community guidelines accepted at sign-up; a support contact; per-community pinned rules; community moderators with remove / pin / mute-member powers; rate limits and restrictions for brand-new accounts; sensitive-content blur with a two-tap reveal; an audit log of moderator actions.
- Showing the community's rules in the composer (the Post Guidance idea) is cheap in a client app and addresses the problem before a report is needed.
- Plan staffing or tooling for reports to outgrow users (Bluesky's 17x year), and treat newcomer-facing hostility as a retention issue, not only a safety one.

### Gaps
- Legal obligations for child sexual abuse material (US NCMEC CyberTipline reporting, hash-matching tools), UK Online Safety Act duties and age-assurance requirements were not found in this pass and need dedicated legal research before launch.
- No data found on the cost or staffing of moderation for small apps, or on volunteer-moderator programmes outside Reddit and Discord.
- Discord AutoMod and Reddit AutoModerator specifics were not researched.
