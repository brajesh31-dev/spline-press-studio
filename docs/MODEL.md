# Spatial cubic de Casteljau model

## Inputs

Four immutable 2D control-point arrays in a 320×280 illustrative viewbox. Ribbon [(30,200),(90,20),(230,260),(290,80)], Hook [(35,55),(280,35),(295,245),(82,210)], Loop [(160,230),(20,5),(300,5),(160,230)], Flare [(35,220),(35,220),(220,25),(285,95)]. Native integer parameter p∈0..100 normalized to t=p/100. Unknown curve falls back to Ribbon; integer rounding/clamping and nonfinite fallback50.

## Computation

lerp(A,B,t)=A+(B−A)t componentwise. Q0=lerp(P0,P1,t), Q1=lerp(P1,P2,t), Q2=lerp(P2,P3,t); R0=lerp(Q0,Q1,t), R1=lerp(Q1,Q2,t); S=lerp(R0,R1,t). Define L=(P0,Q0,R0,S), R=(S,R1,Q2,P3). Each subcurve is independently represented as SVG move and cubic path with exact arithmetic result strings and no decimal truncation. Dashed polylines show P,Q,R levels, dot S. Text receipts round only to two decimals.

For local parameter u∈[0,1], evaluate L(u)=B(tu) and R(u)=B(t+(1−t)u), where B(x) is the original cubic evaluated by Bernstein weights (1−x)^3, 3(1−x)^2x, 3(1−x)x², x³. Mathematical identity; finite floating arithmetic comparison uses 1e−8 tolerance. At t=0 all L points are P0 and R original; at t=1 L original and all R points P3. The all-coincident curve remains a single point for every parameter in the mathematical function. In the four curated visuals the only fully degenerate subcurves occur at endpoints, which are represented by exact d with hidden stroke, shared marker visible.

## Independent oracle

Evaluate each of four curated control arrays plus a synthetic all-coincident array for all 101 parameter values. Compare original split with Bernstein evaluation, endpoints and L/R shared point; recomposition compares two subcurves at local sample values 0,.1,.25,.5,.75,.9,1 (505×14=7,070 point comparisons). At endpoints exact collapsed control sets, exact retained original controls. Explicit test default actual d strings, unknown input, invalid raw split, no-op, Undo, and capped history/reset.

## State

Draft curve and parameter only update text control labels until Apply. Changed Apply stores immutable prior complete state (32 cap); Undo restores it and Reset restores the opening preset from fixed own-key URL hash. No persistence and no hidden animation. Parameter measures position in the mathematical curve domain, not speed, elapsed time, easing, physical distance, construction or navigation.
