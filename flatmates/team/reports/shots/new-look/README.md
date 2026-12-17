# New look: three directions as pictures (17 Dec 2026)

Kamal, 17 Dec, in King's session: "Pick a new look", "design using the skills that i have shared to teche".
Pictures only. Nothing in the app changes until he picks.

Each direction is laid over today's build (Android build 234, with the polish) on eleven real screens at phone size:
the first page, the sign-in, Discover, a home's page (the top, and "Who you'd live with"), Tribe, Parties, Flatsplits,
FlatMart, the posting form and My flat. `0-today.jpg` is today's look on the same screens.

| File | Direction | What it is | Where the skills come in |
|---|---|---|---|
| `1-calm-teal.jpg` | Calm teal | Deep teal buttons and dark panels on a soft green-white page; the logo's orange kept for the logo and the key word | The rule library's palette for homes and renting ("trust teal") and its soft-depth style; the design checker's rules of one rare accent and of one soft shadow in place of an edge and a shadow together |
| `2-bold-blocks.jpg` | Bold blocks | A flat block of strong colour per screen, black buttons, 2px black outlines, no shadows, headlines in heavy Urbanist | The rule library's "vibrant, block-based" and "flat, touch-first" styles; the design checker's rule to declare depth once (an outline or a shadow) |
| `3-clean-white.jpg` | Clean white | King's "minimal A" of 24 Nov: white and soft greys, the logo's own orange on buttons, lighter shadows, frosted bars | Not from the skills; drawn for comparison |

`compare-discover.jpg` and `compare-home.jpg` show one screen in all four.

**Measured on twelve screens, each direction:** words at 4.5 to 1 or better against what they sit on (3 to 1 when
large), white on a main button included: 5.5 to 1 on the teal, 18 to 1 on the black, 5.2 to 1 on the logo's orange
(today's orange-red gives 4.1); every box you type in, the sign-in's among them, with an edge of 3 to 1 or more.

**The same in every direction:** the logo and its colours, the layouts and every word, the sign-in's steps and the
sign-up questions, the green and amber of the score rings, the drawn people, "reduce motion". Nothing is loaded from
outside, and no typeface is added: the bold direction sets headlines in Urbanist, which the app already carries.

`directions.js` holds the values of each direction as they were laid over the page (named colours, and a few rules).
It is working material for whoever builds the pick; it is not loaded by the app.
