# Avatar styles as pictures (17 and 19 Dec 2026)

Kamal, 17 Dec, in King's session: "work on the avtaars make them look amazing and stylish". On 19 Dec, in Teche's
session, with a picture of polished head-and-shoulders portraits (shaded faces, detailed eyes, glossy hair, collars):
"use these type of avtaars". His picture is somebody else's artwork and is not kept here.

Pictures only. Nothing in the app changes until he picks.

The same six people in every style: a spread of skin tones, hair, headwear, beards and glasses, aged 20 to 35, each
made only of choices the studio offers today. Each sheet shows the whole person at the studio's size and the round
face at three sizes (the studio, a card, a chat row).

| File | Style | What changed |
|---|---|---|
| `sheet-today.jpg` | Today | As the app draws people now: flat colour, standing straight, arms down |
| `sheet-portrait.jpg` | Portrait | In the manner of the picture Kamal sent: a shaped face with soft shading; eyes with whites, an iris and an upper lid; a nose and lips; hair and fabric that catch the light; wide shoulders with each top's own neckline; head and shoulders fill the circle |
| `sheet-relaxed.jpg` | Relaxed | Soft depth, plus a relaxed stance (a hand on the hip, the head a little to one side) and small things to carry: a tote, headphones, a watch |
| `sheet-depth.jpg` | Soft depth | Today's shapes with one soft shadow down one side, a highlight on hair and shoulder, light in the eyes |
| `sheet-sticker.jpg` | Sticker | Today's flat colours inside a bold dark outline with a white edge |

`close-today-vs-portrait.jpg` is the round face large, today's above Portrait. `studio-in-each-style.jpg` is the
avatar studio's first screen in the real app with each style's drawing swapped in.

**What stays in every style:** drawn by the app's own code (no picture files, nothing loaded from outside); our own
drawing; no photos and no selfie scan; "You choose everything; nothing is guessed" (eye colour is not a choice, so
every iris is the same dark brown); every skin tone, hair, headwear, beard, glasses and clothes choice of today, so an
avatar somebody has already made still means what it meant; a face that reads at chat-row size; "reduce motion".

**How heavy each is to draw** (60 round faces at card size, the page's own work in a test browser, the middle of
nine runs): today 19 ms; Portrait 25 ms; Sticker 26 ms; Soft depth 30 ms; Relaxed 38 ms. Soft depth and Relaxed
draw the person a second time to cut the shadow to their outline; a build would cut it another way.

**Honest limits of the Portrait pictures.** They are a first drawing, simpler than the painted portraits he sent:
shapes and soft gradients, as code can draw at this size. The whole person keeps today's body with the new head; a
build would redraw the body to match the wider shoulders. The blog draws the same people and would follow.
A new small thing to carry (Relaxed) would be a new stored choice, which is a database change, on Kamal's word.

`styles.js` and `people.js` are the working material: the styles are built on a copy of the app's drawing module
that hands out its inner parts. They are not loaded by the app.

## 19 Dec, later: "cant you create an avtaar like this"

After the Portrait build was shown to him on real screens (branch `claude/portrait-avatars`, not merged), Kamal sent
three more pictures of one man with swept dark hair and a short beard: a 3D render, a flat cartoon with bold outlines,
and a comic drawing with outlines and hard shadows. They are somebody else's artwork and are not kept here.

- `cartoon-first-drawing.jpg`: one person drawn by code in the manner of the second picture (bold dark outlines, big
  eyes with two lights, thick brows, an open smile, hair with strands, a jacket with a collar and stripes, a gradient
  circle), large, at card and chat-row size, and in two more colourings. `cartoon.js` is that drawing.
- What can and cannot be done by the app's own drawing: the second picture's kind, yes; the third's, partly (outlines
  and hard shadows, not the fine line work); the first is a 3D render, which code that draws shapes cannot make.
- It is one head, one hair, one beard and one top. Building it means drawing every choice again in this manner
  (15 hairs, 6 beards, 6 headwear, 5 glasses, 9 tops, the whole person). Waiting for his word on which to build.
