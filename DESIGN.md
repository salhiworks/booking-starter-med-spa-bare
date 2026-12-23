# Bare: the design of Verrane Skin Clinic

## The idea

You stand an inch from a mirror and see a flaw. Everybody else stands six feet away and sees a person. The website is built on that distance.

The first screen shows one woman twice: her shoulder from an inch away fills the window, and a tall photograph on the center line shows the same shoulder, with the same small scar, from six feet. The headline is set the same way. "Only you see it" is small. "this close." is as wide as the screen. From there the page backs away: an inch, a drop of serum, arm's length, a room, and at the end the street, where she is one small figure under the trees and the line reads "Everyone else sees you."

Nothing on the page sells a flaw. No before and after, no "younger", no result, no doctor who doesn't exist.

## Colors

| Name | Value | Where |
| --- | --- | --- |
| Umber | `#2b1f1a` | Lettering on pale grounds, header, the "nobody will say" section, footer, booking header |
| Wet highlight | `#f6f1ea` | Lettering on skin and umber |
| Shell | `#e5e2e3` | Page ground, booking window. Cool on purpose: beige is what every other skin clinic uses |
| Clinic wall | `#a59ea6` | First visit. Sampled from the photograph, so its wall runs on into the page |
| Serum glass | `#aca8ba` | Under the serum photograph on phones |
| Amber | `#a9661f` | Booking, and only booking. The owner can change it; the text on it and the small amber text are worked out for contrast (`src/lib/accent.ts`) |

## Type

**Bellefair** (one weight, a thin classical roman) for anything said out loud: headline, the concerns sentence, treatment names, prices, quotes. Large, tight, never bold. **Inter Tight** for reading, labels and buttons.

The words between asterisks in the headline are sized from their number of letters (`src/lib/lettering.ts`, `--letters` on computers, `--longest` on phones) and capped by the height of the screen, so another two words fill it as well.

## Composition

One center line. The tall photograph hangs on it, the header links part around it, treatment names end at it and prices begin there, the short answers and "Show us" meet it, the hands hold the mirror on it. There is no other grid.

Photographs run to the edges of the window or dissolve into the ground. Nothing sits in a card. Square corners, no shadows, no icons.

On phones and upright tablets the tall photograph stays in the middle at the top and fades out under the lettering, and "this close." takes two lines.

## The signature

"I'd like to talk about a scar, redness, dark marks, lines, texture, hair, or something I can't name." is one sentence of buttons over real skin. Resting on a word (or reaching it with Tab, or tapping it) brings that skin up behind the sentence, with what the conversation covers and a Book block for the right appointment. Moving quickly over a word on the way to Book does not change it. Lettering is umber over the site's own pale skin and light over dark skin; a picture the owner uploads gets a shade and light lettering. The choice is never stored or sent.

## Motion

The first photograph leans in by five percent over nine seconds, once. Skin cross-fades in 0.6 seconds. A treatment's name moves a few pixels when its row is pointed at. With reduced motion everything is simply there.

## What not to do

- Don't retouch skin, and don't add a before and after.
- Don't warm the shell to cream or add a second accent.
- Don't put a doctor, a qualification or a result on the page unless it is real and may be advertised where the clinic works.
- Don't set the big words in more than two short words.
- Don't give sections small labels, numbers or cards.

## Review rounds

1. **Prototype.** Three layouts of the first screen were drawn with the real photographs. The words split either side of the photograph looked like any fashion site; the giant words across it won. The headline changed from "Skin, considered.", which was close to another website in this collection, and beige became shell grey for the same reason.
2. **First build.** "this close." stood on the intro and the Book block: raised. A concern ran off the phone screen: resized. The first-visit text touched the edge of the phone and lay on the sleeves: the text now comes first and the hands rise under it. The hours broke over two lines. Two skin photographs (the scar and the flush) looked clinical rather than human: taken again. "Treatments, with the price first" wasn't true: renamed.
3. **Second build.** The "s" of "this" stopped exactly at the photograph's edge: moved onto it. Descenders touched the big letters on phones. The tall photograph ended in a hard line behind the lettering on phones: it fades now. The closed eye lay under a word: the picture is mirrored. The booking list looked like any form: names and prices are now set like the ledger on the page. The couch was cut off in the treatment room.
4. **Use.** Pointing at a word changed the picture but left the old text under it. Resting on a word now chooses it completely, with a short delay so that crossing a word doesn't. Tap targets on phones raised to 44 px. The out-of-focus photograph showed compression blocks: encoded again.
