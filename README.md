# One Egg, One Legendary Breakfast

[![bounty](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)

[![rank](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/h05meigames/one-egg-legendary-breakfast-01/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)

[![reward](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/h05meigames/one-egg-legendary-breakfast-01/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)

One egg, stretched as far as a pantry allows: a single sunny-side-up egg
with one glossy intact golden yolk at the centre of a white ceramic plate,
two golden toast soldiers fanned on the right for dipping, sliced tomato,
chopped spring onion and herbs, a chili-oil drizzle, flaky salt, a tiny dish
of chili oil, and a cup of black coffee at the lower left — on a folded
linen napkin in warm golden morning light.

Entry for the [One Egg, One Legendary Breakfast](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The picture

![The entry: one sunny-side-up egg with toast soldiers, tomato and black coffee](breakfast.jpg)

The picture was generated with the media pipeline in the build session that
made this entry (an original generation, not a photo or a copy of anyone
else's image), then resized to 1024×1024 and saved as `breakfast.jpg`
(247,754 bytes, SHA-256
`a2d29604fbbc7abc790f1cbff3f522303f0962cd31649b552396d58db8886e74`).

The first draft was shot from a low three-quarter angle, with the toast
soldiers lying across the egg and hiding half of it. It was revised in the
same session: the camera moved to a higher top-down angle so the whole
plate is visible, the toast soldiers moved to the right side fanned out so
the yolk is the clear centre of the plate, the coffee moved to the lower
left, a small dish of chili oil was added, and the plate now sits on a
folded linen napkin — same egg, same warm light, cleaner plating.

## How it runs

`main.ts` (Node 22+, standard library only) copies the shipped
`breakfast.jpg` to `/output/entry.png` — or `$MAKEFUN_OUTPUT_DIR`, or the
directory given as the first argument — then reads it back and verifies it
is a whole JPEG under the 1 MiB cap and at most 1024×1024 (dimensions read
from the JPEG SOF marker) before reporting its size, dimensions and
SHA-256. No network, no randomness: every run writes byte-identical output.

```sh
node main.ts
```
