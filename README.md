# Spline Press Studio

![Original abstract curve specimen](site/art/cover.svg)

A fictional graphic specimen portfolio with four independently authored abstract curve gestures and a real spatial cubic Bézier subdivision instrument. These are not existing glyphs, a font, a timing/easing system, physical design instructions, or real client work.

## Specimens

| Original study | Opening split | Spatial intent |
| --- | --- | --- |
| Ribbon | 50% | Opposing handles and reverse bend |
| Hook | 25% | Broad upper arc that returns |
| Loop | 50% | Coincident start/end, open cubic control net |
| Flare | 75% | Coincident first two controls, sweeping remainder |

See [Home](site/index.html), [Specimens](site/work.html), [Split bench](site/bench.html), [Method](site/method.html), [Studio](site/studio.html) and [Privacy](site/privacy.html). [Model](docs/MODEL.md), [Design](docs/DESIGN.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md), [Security](SECURITY.md), [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md).

## Actual spatial subdivision

Choose one of four fixed two-dimensional cubic control-point configurations and a parameter t=0–100% in integer increments. Apply constructs three interpolants Q between adjacent P points, two interpolants R between adjacent Q points, then S between the two R points. The left cubic is P0,Q0,R0,S; right cubic is S,R1,Q2,P3. Together they trace the original spatial curve; t specifies a mathematical parameter, not elapsed time or proportional length.

```text
P0   P1   P2   P3
  Q0   Q1   Q2        adjacent lerps at t
     R0   R1          adjacent lerps at t
        S             split point
P0 Q0 R0 S | S R1 Q2 P3
    left cubic | right cubic
```

The original curve is retained as a dark underlay. Two different colored paths use actual computed cubic coordinates, and the dashed control polygons show the intermediate lerps. The split marker appears at exact S, and receipts print rounded coordinates for S, left end/right start and both four-point control sets. Path attributes use unrounded values. At t=0, left collapses to P0 and right is original; at t=1, right collapses to P3 and left is original. A collapsed colored stroke is hidden so a rounded path cap is not mistaken for a segment; its exact degenerate path stays in the DOM and the split marker remains visible.

Default Ribbon t=.5: S=(160,140), left d='M 30 200 C 60 110 110 125 160 140', right d='M 160 140 C 210 155 260 170 290 80'. Hook quarter split S=(175.65625,75.703125) displayed (175.66,75.70). Draft changes never change applied geometry until Apply. Undo restores previous state; Reset restores opening preset; history cap32.

## Run and verify

Serve site/ using ordinary static files and ES module MIME types. Node24 npm test independently compares Bernstein polynomial evaluation of original and recomposed subcurves for 505 settings: four curated cubics plus synthetic all-coincident case, every t=0..1 by .01, seven local samples on each of two segments (7,070 point comparisons) and exact endpoint invariants. In-memory candidate model tests passed. Hosted browser tests cover actual SVG d attributes, computed stroke and rendered bounds, endpoints, draft isolation, keyboard/touch, preset, Undo/Reset, images, overflow and 404 across four widths and two motion states. Hosted and live claims remain pending until observed. 

No runtime dependencies, external media, audio, real accounts, transactions, client claims, font distribution or mechanical, manufacturing or navigation advice. No separate license, release or package grant asserted.
