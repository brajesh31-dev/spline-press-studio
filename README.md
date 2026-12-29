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

Serve site/ using ordinary static files and ES module MIME types. Node24 npm test independently compares Bernstein polynomial evaluation of original and recomposed subcurves for 505 settings: four curated cubics plus synthetic all-coincident case, every t=0..1 by .01, seven local samples on each of two segments (7,070 point comparisons) and exact endpoint invariants. In-memory candidate model tests passed. Hosted browser tests cover actual SVG d attributes, computed stroke and rendered bounds, endpoints, draft isolation, keyboard/touch, preset, Undo/Reset, images, overflow and 404 across four widths and two motion states. The actual hosted and live results are recorded below. 

No runtime dependencies, external media, audio, real accounts, transactions, client claims, font distribution or mechanical, manufacturing or navigation advice. No separate license, release or package grant asserted.

## Verified publication evidence — 29 December 2026 UTC

- [Live studio](https://brajesh31-dev.github.io/spline-press-studio/) and [spatial split bench](https://brajesh31-dev.github.io/spline-press-studio/bench.html), [source checkpoint](https://github.com/brajesh31-dev/spline-press-studio/commit/84078cc3c579040c048c284ca6b3439d3729492c), 36 original tracked files and six SVG illustrations. [Pages verification and deployment](https://github.com/brajesh31-dev/spline-press-studio/actions/runs/52491866896) passed both model and eight browser journeys. The original Bernstein oracle verifies 505 settings and 7,070 point comparisons. Independently, the published model was checked with a separate cubic power-basis Horner evaluator over 132 curves (four curated plus 128 deterministic synthetic) × 101 parameters × 22 subcurve samples, 293,304 point comparisons, all within 1e−8; maximum observed coordinate error was approximately 3.70e−13. No local filesystem browser execution is asserted.
- Direct public browser default Ribbon50% exact SVG left M 30 200 C 60 110 110 125 160 140, right M 160 140 C 210 155 260 170 290 80 with split marker (160,140). Keyboard Home left applied geometry unchanged as draft; Apply at zero collapsed left to (30,200), actual hidden stroke, and retained exact original right, with marker. End/Apply collapsed right to (290,80), retained exact original left; Undo restored zero and Reset default. Loop50% returned marker (160,61.25) and exact recomposed path control sets in the expanded text receipt. All four work-page illustrations loaded. Actual Hook archive link opened 25% with marker (175.65625,75.703125), rounded numeric receipt (175.66,75.70) and unrounded original/left/right SVG d attributes. The observed desktop did not horizontally overflow and no app-origin browser errors occurred. Hosted tests separately confirmed actual SVG lengths and rendered bounds.
- [CodeQL](https://github.com/brajesh31-dev/spline-press-studio/actions/runs/52491866682) passed and uploaded results: 4/4 JavaScript and 2/2 Actions files scanned. GitHub showed zero open malware, Dependabot, code-scanning and secret-scanning alerts; one main branch and zero open pull requests/issues at inspection. Observations are not a guarantee of future security. No actual font, package, license or release grant asserted.
