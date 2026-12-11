/* Generated (non-course) content: extra practice for thin topics, challenge bank, mock-final templates.
   Everything here is labelled "Generated" in the UI. Math is KaTeX ($...$ inline, $$...$$ display). */
(function(){
const R=String.raw;
/* ---------- extra practice for topics with little/no practice in the course files ---------- */
const PRACTICE=[
{t:'u1t3',d:1,q:R`Describe, in order, the transformations that take $y=f(x)$ to $y=-2f(x+3)-1$. If $(4,5)$ is on $y=f(x)$, which point must be on the new graph?`,
 s:R`Shift left $3$, stretch vertically by $2$, reflect in the $x$-axis, shift down $1$. The point: $x+3=4\Rightarrow x=1$, $y=-2(5)-1=-11$, so $(1,-11)$.`},
{t:'u1t3',d:2,q:R`Classify each as even, odd or neither: (a) $f(x)=x^3-x$ (b) $g(x)=x^2+|x|$ (c) $h(x)=xe^{x}$.`,
 s:R`(a) $f(-x)=-x^3+x=-f(x)$: <b>odd</b>. (b) $g(-x)=g(x)$: <b>even</b>. (c) $h(-x)=-xe^{-x}$, which is neither $h(x)$ nor $-h(x)$: <b>neither</b>.`},
{t:'u1t3',d:2,q:R`The graph of $y=\sqrt x$ is reflected in the $y$-axis, then shifted right $2$ and up $1$. Write the new equation and give its domain and range.`,
 s:R`Reflect: $y=\sqrt{-x}$. Right 2: $y=\sqrt{-(x-2)}=\sqrt{2-x}$. Up 1: $y=1+\sqrt{2-x}$. Domain $(-\infty,2]$, range $[1,\infty)$. <i>Trap: "shift right" replaces $x$ by $x-2$ <u>inside</u> the reflection.</i>`},
{t:'u1t3',d:3,q:R`$f$ is even and $f(2)=-3$. Let $g(x)=4-f(2x-6)$. Find two values of $x$ with $g(x)=7$.`,
 s:R`Need $f(2x-6)=-3$. Since $f(2)=-3$ and $f$ even, $f(-2)=-3$ too. $2x-6=2\Rightarrow x=4$; $2x-6=-2\Rightarrow x=2$. So $x=2$ and $x=4$.`},
{t:'u2t3',d:1,q:R`Suppose $\lim_{x\to a}f(x)=4$ and $\lim_{x\to a}g(x)=-2$. Evaluate (a) $\lim(3f-g^2)$ (b) $\lim\dfrac{f}{g+1}$ (c) $\lim\sqrt{f}\,g$.`,
 s:R`(a) $12-4=8$ (b) $\dfrac{4}{-1}=-4$ (c) $2\cdot(-2)=-4$. Each limit law applies because every limit exists and no denominator limit is $0$.`},
{t:'u2t3',d:1,q:R`Evaluate $\displaystyle\lim_{x\to2}\frac{x^3-2x+1}{x^2+1}$ and name the law that justifies direct substitution.`,
 s:R`Rational function with denominator $5\neq0$ at $x=2$, so direct substitution is valid (limits of polynomials + quotient law): $\dfrac{8-4+1}{5}=1$.`},
{t:'u2t3',d:2,q:R`True or false: if $\lim_{x\to0}f(x)g(x)$ exists, then $\lim_{x\to0}f(x)$ and $\lim_{x\to0}g(x)$ both exist.`,
 s:R`<b>False.</b> $f(x)=\frac1x$, $g(x)=x$: $fg=1$ for $x\neq0$ so $\lim fg=1$, but $\lim\frac1x$ does not exist. The product law only works in one direction.`},
{t:'u2t3',d:3,q:R`If $\displaystyle\lim_{x\to1}\frac{f(x)-3}{x-1}=5$, find $\lim_{x\to1}f(x)$ and $\displaystyle\lim_{x\to1}\frac{f(x)^2-9}{x-1}$.`,
 s:R`$f(x)-3=\frac{f(x)-3}{x-1}\cdot(x-1)\to5\cdot0=0$, so $\lim f=3$. Then $\frac{f^2-9}{x-1}=(f+3)\cdot\frac{f-3}{x-1}\to6\cdot5=30$.`},
{t:'u4t2',d:1,q:R`Find the linearization of $f(x)=\sqrt[3]{x}$ at $a=27$ and use it to estimate $\sqrt[3]{26.5}$. Is it an over- or underestimate?`,
 s:R`$f(27)=3$, $f'(x)=\frac{1}{3x^{2/3}}\Rightarrow f'(27)=\frac1{27}$. $L(x)=3+\frac{x-27}{27}$, so $\sqrt[3]{26.5}\approx3-\frac{0.5}{27}\approx2.9815$. $f''<0$ (concave down) so the tangent line lies above: <b>overestimate</b> (true value $2.98137$).`},
{t:'u4t2',d:2,q:R`Use differentials to estimate the change in the area of a circle when $r$ goes from $10$ cm to $10.05$ cm. Compare with the exact change.`,
 s:R`$dA=2\pi r\,dr=2\pi(10)(0.05)=\pi\approx3.142$ cm². Exact: $\Delta A=\pi(10.05^2-10^2)=1.0025\pi\approx3.149$ cm². The difference $\pi(dr)^2$ is the "second-order" term the differential ignores.`},
{t:'u4t2',d:2,q:R`Use a linearization of $\sin x$ at $\pi/6$ to estimate $\sin31^\circ$.`,
 s:R`Work in radians: $dx=1^\circ=\frac{\pi}{180}$. $L=\sin\frac\pi6+\cos\frac\pi6\cdot\frac{\pi}{180}=0.5+0.8660(0.017453)\approx0.51511$ (true $0.51504$). <i>Trap: using $dx=1$ (degrees) gives nonsense.</i>`},
{t:'u4t2',d:3,q:R`The radius of a ball bearing is measured as $5.0$ cm with a possible error of $\pm0.02$ cm. Estimate the maximum error in the computed volume, and the relative (percentage) error.`,
 s:R`$V=\frac43\pi r^3$, $dV=4\pi r^2dr=4\pi(25)(0.02)=2\pi\approx6.28$ cm³. Relative: $\frac{dV}{V}=3\frac{dr}{r}=3(0.004)=1.2\%$. (A relative error in $r$ is tripled in $V$.)`},
{t:'u4t3',d:1,q:R`Apply Newton's method to $f(x)=x^3-2x-5$ with $x_0=2$. Find $x_1$ and $x_2$.`,
 s:R`$x_{n+1}=x_n-\frac{x_n^3-2x_n-5}{3x_n^2-2}$. $x_1=2-\frac{-1}{10}=2.1$. $f(2.1)=0.061$, $f'(2.1)=11.23$: $x_2=2.1-0.005432=2.09457$ (root $2.094551$).`},
{t:'u4t3',d:2,q:R`Use Newton's method to solve $e^{-x}=x$ to four decimal places, starting from $x_0=0.5$.`,
 s:R`$f(x)=e^{-x}-x$, $f'(x)=-e^{-x}-1$. $x_1=0.5+\frac{0.10653}{1.60653}=0.56631$; $x_2=0.56714$; $x_3=0.56714$. Root $\approx\boxed{0.5671}$.`},
{t:'u4t3',d:2,q:R`Explain what goes wrong if Newton's method is applied to $f(x)=x^3-3x+1$ with $x_0=1$.`,
 s:R`$f'(1)=3-3=0$: the tangent line is horizontal and never meets the $x$-axis, so $x_1=x_0-f/f'$ is undefined (division by zero). Choose a starting point where $f'\neq0$, e.g. $x_0=1.5$.`},
{t:'u4t3',d:3,q:R`Show that Newton's method applied to $f(x)=x^{1/3}$ diverges from every starting point $x_0\neq0$, even though $x=0$ is a root.`,
 s:R`$f'(x)=\frac13x^{-2/3}$, so $x_{n+1}=x_n-\frac{x_n^{1/3}}{\frac13x_n^{-2/3}}=x_n-3x_n=-2x_n$. Each step doubles the distance from $0$ and flips sides: $|x_n|=2^n|x_0|\to\infty$. Cause: vertical tangent at the root.`},
{t:'u4t7',d:1,q:R`Find the intervals of concavity and the inflection points of $f(x)=x^4-4x^3$.`,
 s:R`$f''(x)=12x^2-24x=12x(x-2)$: concave up on $(-\infty,0)$ and $(2,\infty)$, concave down on $(0,2)$. Inflection points $(0,0)$ and $(2,-16)$.`},
{t:'u4t7',d:2,q:R`Use the second derivative test to classify the critical points of $f(x)=x^3-12x+1$.`,
 s:R`$f'=3x^2-12=0\Rightarrow x=\pm2$. $f''=6x$: $f''(2)=12>0$ ⇒ local min $f(2)=-15$; $f''(-2)=-12<0$ ⇒ local max $f(-2)=17$.`},
{t:'u4t7',d:2,q:R`For $f(x)=x^4$: is $x=0$ an inflection point? What does the second derivative test say at $x=0$, and what is actually there?`,
 s:R`$f''(x)=12x^2\ge0$ never changes sign, so <b>no</b> inflection point ($f''(0)=0$ is not enough). The second derivative test is <b>inconclusive</b> ($f'(0)=f''(0)=0$). First derivative test: $f'=4x^3$ goes $-\to+$, so $x=0$ is a local (global) minimum.`},
{t:'u4t7',d:3,q:R`For which constants $a$ does $f(x)=x^4+ax^3+6x^2$ have no inflection points?`,
 s:R`$f''(x)=12x^2+6ax+12$. No inflection point iff $f''$ never changes sign iff discriminant $\le0$: $36a^2-576\le0\Rightarrow|a|\le4$. (At $a=\pm4$, $f''$ has a double root and touches $0$ without changing sign.)`},
{t:'u4t8',d:2,q:R`Sketch $f(x)=xe^{-x}$: give intercepts, asymptotes, intervals of increase/decrease, extrema, concavity and inflection points.`,
 s:R`Intercept $(0,0)$. $f'=(1-x)e^{-x}$: increasing on $(-\infty,1)$, decreasing on $(1,\infty)$, max $(1,\frac1e)$. $f''=(x-2)e^{-x}$: concave down on $(-\infty,2)$, up on $(2,\infty)$, inflection $(2,\frac2{e^2})$. $\lim_{x\to\infty}xe^{-x}=0$ ⇒ HA $y=0$ (right only); $f\to-\infty$ as $x\to-\infty$.`},
{t:'u4t8',d:2,q:R`Sketch $f(x)=\dfrac{x^2}{x^2-1}$ (symmetry, asymptotes, monotonicity, extrema, concavity).`,
 s:R`Even. VAs $x=\pm1$; HA $y=1$. $f'(x)=\frac{-2x}{(x^2-1)^2}$: increasing for $x<0$, decreasing for $x>0$ (skipping $\pm1$); local max $(0,0)$. $f''(x)=\frac{6x^2+2}{(x^2-1)^3}$: concave up for $|x|>1$, down for $|x|<1$. No inflection points (concavity changes only across asymptotes).`},
{t:'u4t8',d:3,q:R`A function has $f'(x)=(x-1)^2(x+2)$. Find where $f$ has local extrema and inflection points (you don't know $f$ itself).`,
 s:R`Critical points $x=-2,1$. $f'<0$ for $x<-2$, $f'>0$ on $(-2,1)$ and $(1,\infty)$ ⇒ local min at $x=-2$; <b>no</b> extremum at $x=1$ (sign doesn't change). $f''=2(x-1)(x+2)+(x-1)^2=3(x-1)(x+1)$ ⇒ inflection points at $x=-1$ and $x=1$.`},
{t:'u5t2',d:1,q:R`Estimate $\int_0^2x^2\,dx$ using $n=4$ rectangles with left, right and midpoint heights. Compare with the exact value $8/3$.`,
 s:R`$\Delta x=0.5$. $L_4=0.5(0+0.25+1+2.25)=1.75$; $R_4=0.5(0.25+1+2.25+4)=3.75$; $M_4=0.5(0.0625+0.5625+1.5625+3.0625)=2.625$. Exact $2.667$: increasing $f$ ⇒ $L$ under, $R$ over; midpoint is much closer.`},
{t:'u5t2',d:2,q:R`For $f(x)=1/x$ on $[1,3]$ compute $L_4$ and $R_4$ and say which is an over-/underestimate of $\int_1^3\frac{dx}{x}=\ln3$.`,
 s:R`$\Delta x=0.5$. $L_4=0.5(1+\frac23+\frac12+\frac25)=1.283$ (overestimate, $f$ decreasing); $R_4=0.5(\frac23+\frac12+\frac25+\frac13)=0.950$ (underestimate). $\ln3=1.0986$ lies between.`},
{t:'u5t2',d:3,q:R`How many subintervals $n$ guarantee $|R_n-L_n|<0.01$ for $f(x)=e^x$ on $[0,1]$?`,
 s:R`All terms but the end ones cancel: $R_n-L_n=\Delta x\,(f(1)-f(0))=\frac{e-1}{n}$. Need $\frac{e-1}{n}<0.01\Rightarrow n>171.8\Rightarrow n\ge172$.`},
{t:'u5t8',d:1,q:R`Find the volume of the solid obtained by rotating the region under $y=\sqrt x$, $0\le x\le4$, about the $x$-axis.`,
 s:R`Disks: $V=\pi\int_0^4(\sqrt x)^2dx=\pi\int_0^4x\,dx=8\pi$.`},
{t:'u5t8',d:2,q:R`The region between $y=x$ and $y=x^2$ is rotated about the $x$-axis. Find the volume.`,
 s:R`Intersections $x=0,1$; on $[0,1]$, $x\ge x^2$. Washers: $V=\pi\int_0^1(x^2-x^4)\,dx=\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}$. <i>Trap: $\pi\int(x-x^2)^2dx$ is wrong — subtract the squares, not square the difference.</i>`},
{t:'u5t8',d:2,q:R`The region bounded by $y=x^2$, $y=4$ and $x\ge0$ is rotated about the $y$-axis. Find the volume.`,
 s:R`Slices perpendicular to the $y$-axis: radius $x=\sqrt y$. $V=\pi\int_0^4(\sqrt y)^2dy=\pi\int_0^4y\,dy=8\pi$.`},
{t:'u5t8',d:3,q:R`A solid has as its base the disk $x^2+y^2\le9$. Cross-sections perpendicular to the $x$-axis are equilateral triangles. Find its volume.`,
 s:R`Side $s=2\sqrt{9-x^2}$, area $\frac{\sqrt3}{4}s^2=\sqrt3(9-x^2)$. $V=\sqrt3\int_{-3}^{3}(9-x^2)\,dx=\sqrt3(54-18)=36\sqrt3$.`},
{t:'u5t8',d:3,q:R`Rotate the region bounded by $y=x^2$, $y=0$, $x=1$ about the line $y=-1$. Find the volume.`,
 s:R`Washers: outer radius $x^2+1$, inner radius $1$. $V=\pi\int_0^1\big[(x^2+1)^2-1\big]dx=\pi\int_0^1(x^4+2x^2)\,dx=\pi\left(\frac15+\frac23\right)=\frac{13\pi}{15}$.`},
{t:'u5t1',d:2,q:R`Find $f$ if $f''(x)=12x^2-6$, $f'(1)=2$ and $f(0)=5$.`,
 s:R`$f'=4x^3-6x+C$, $f'(1)=-2+C=2\Rightarrow C=4$. $f=x^4-3x^2+4x+D$, $f(0)=5\Rightarrow D=5$. $f(x)=x^4-3x^2+4x+5$.`},
];
/* ---------- challenge bank (hard, rarely tested, commonly confused) ---------- */
const CH=[
{t:'u2t6',c:'Commonly confused',q:R`Evaluate $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+3x}+x\right)$.`,
 s:R`Conjugate: $\dfrac{3x}{\sqrt{x^2+3x}-x}$. For $x<0$, $\sqrt{x^2+3x}=|x|\sqrt{1+3/x}=-x\sqrt{1+3/x}$. So the expression is $\dfrac{3x}{-x(\sqrt{1+3/x}+1)}\to-\dfrac32$. <b>Trap:</b> writing $\sqrt{x^2}=x$ gives $+\frac32$.`},
{t:'u3t1',c:'Rarely tested',q:R`Let $f(x)=x^2\sin(1/x)$ for $x\neq0$, $f(0)=0$. Is $f$ differentiable at $0$? Is $f'$ continuous at $0$?`,
 s:R`$f'(0)=\lim_{h\to0}h\sin(1/h)=0$ by squeeze — differentiable. For $x\neq0$: $f'(x)=2x\sin(1/x)-\cos(1/x)$, and $\cos(1/x)$ has no limit at $0$, so $\lim_{x\to0}f'(x)$ does not exist: $f'$ is <b>not</b> continuous at $0$. Differentiable ≠ continuously differentiable.`},
{t:'u4t5',c:'Commonly confused',q:R`$f(x)=|x|$ has $f(-1)=f(1)$. Rolle's theorem "promises" a $c\in(-1,1)$ with $f'(c)=0$. Find it — or explain why the theorem doesn't apply.`,
 s:R`There is none: $f'(x)=\pm1$ wherever it exists. Rolle's needs differentiability on the open interval, and $|x|$ is not differentiable at $0$. Always check <b>both</b> hypotheses (continuous on $[a,b]$, differentiable on $(a,b)$).`},
{t:'u4t9',c:'Commonly confused',q:R`Show that $\displaystyle\lim_{x\to\infty}\frac{x+\sin x}{x}$ exists, but that L'Hôpital's rule fails to find it.`,
 s:R`$\frac{x+\sin x}{x}=1+\frac{\sin x}{x}\to1$ (squeeze). L'Hôpital: $\frac{1+\cos x}{1}$ oscillates with no limit. L'Hôpital says "<i>if</i> $\lim f'/g'$ exists then…"; when it doesn't, the rule tells you nothing.`},
{t:'u4t9',c:'Rarely tested',q:R`Evaluate $\displaystyle\lim_{x\to0^+}x^{1/\ln x}$.`,
 s:R`Form $0^0$. Take logs: $\ln y=\frac{1}{\ln x}\cdot\ln x=1$ for all $x\in(0,1)$. So $y=e$ and the limit is $e$ — a $0^0$ form need not equal $1$.`},
{t:'u4t9',c:'Commonly confused',q:R`Evaluate $\displaystyle\lim_{x\to0}\frac{\sin x}{x^2}$.`,
 s:R`$\frac00$: L'Hôpital gives $\frac{\cos x}{2x}$, which is <b>not</b> $\frac00$ (it's $\frac10$) — stop differentiating! One-sided: $\to+\infty$ as $x\to0^+$, $-\infty$ as $x\to0^-$. The limit does not exist. Applying L'Hôpital again ($\frac{-\sin x}{2}\to0$) is the classic error.`},
{t:'u5t5',c:'Rarely tested',q:R`Find $\dfrac{d}{dx}\displaystyle\int_x^{x^2}e^{t^2}\,dt$.`,
 s:R`Split at $0$: $\int_0^{x^2}-\int_0^{x}$. Derivative: $e^{(x^2)^2}\cdot2x-e^{x^2}=2xe^{x^4}-e^{x^2}$. Both limits variable ⇒ two chain-rule terms.`},
{t:'u5t5',c:'Multi-topic',q:R`Let $F(x)=\displaystyle\int_0^x(t-1)(t-3)\,dt$. Find the local extrema of $F$ (with values) and its inflection point.`,
 s:R`$F'(x)=(x-1)(x-3)$: $+,-,+$ ⇒ local max at $x=1$, local min at $x=3$. $F(1)=\int_0^1(t^2-4t+3)dt=\frac13-2+3=\frac43$; $F(3)=9-18+9=0$. $F''=2x-4=0$ ⇒ inflection at $x=2$, $F(2)=\frac83-8+6=\frac23$.`},
{t:'u5t6',c:'Commonly confused',q:R`Evaluate $\int\sin x\cos x\,dx$ twice: with $u=\sin x$ and with $u=\cos x$. The answers look different — are both right?`,
 s:R`$u=\sin x$: $\frac12\sin^2x+C_1$. $u=\cos x$: $-\frac12\cos^2x+C_2$. Both right: $\frac12\sin^2x=-\frac12\cos^2x+\frac12$, so they differ by a constant. (Also $=-\frac14\cos2x+C_3$.) Definite integrals give the same number every way.`},
{t:'u5t4',c:'Rarely tested',q:R`$f$ is odd and $\int_0^3f(x)\,dx=5$. Find $\int_{-3}^0f$, $\int_{-3}^3\big(f(x)+2\big)dx$ and $\int_{-3}^{3}f(x)^2\,dx$ (if possible).`,
 s:R`$\int_{-3}^0f=-5$; $\int_{-3}^3(f+2)=0+12=12$. $\int_{-3}^{3}f^2$ <b>cannot</b> be found: $f^2$ is even, so it equals $2\int_0^3f^2$, which isn't determined by $\int_0^3 f$.`},
{t:'u4t1',c:'Multi-step word problem',q:R`At noon car A leaves an intersection heading north at $60$ km/h. At the same moment car B is $100$ km east of the intersection, driving west toward it at $80$ km/h. (a) How fast is the distance between them changing at 12:30? (b) When are they closest, and how close?`,
 s:R`Positions: $y=60t$, $x=100-80t$, $D^2=x^2+y^2$. (a) $t=\frac12$: $x=60$, $y=30$, $D=\sqrt{4500}\approx67.08$. $D'=\frac{xx'+yy'}{D}=\frac{60(-80)+30(60)}{67.08}\approx-44.7$ km/h (closing). (b) $\frac{d}{dt}D^2=2x(-80)+2y(60)=0\Rightarrow-8000+10\,000t=0\Rightarrow t=0.8$ h (12:48). $x=36$, $y=48$, $D_{\min}=60$ km.`},
{t:'u4t10',c:'Multi-step word problem',q:R`A poster must have $384$ cm² of printed area, with $3$ cm margins top and bottom and $2$ cm margins on the sides. Find the poster dimensions that minimize total area.`,
 s:R`Printed $w\times h$, $wh=384$. Total $A=(w+4)(h+6)=384+6w+4h+24=408+6w+\frac{1536}{w}$. $A'=6-\frac{1536}{w^2}=0\Rightarrow w=16$, $h=24$; $A''>0$. Poster $20\text{ cm}\times30\text{ cm}$, area $600$ cm².`},
{t:'u4t10',c:'Commonly confused',q:R`A $10$ m wire is cut; one piece is bent into a square, the other into a circle. How should it be cut to (a) minimize (b) maximize the total enclosed area?`,
 s:R`Square perimeter $x$: $A(x)=\frac{x^2}{16}+\frac{(10-x)^2}{4\pi}$, $0\le x\le10$. $A'=\frac x8-\frac{10-x}{2\pi}=0\Rightarrow x=\frac{40}{\pi+4}\approx5.60$ m — this is the <b>minimum</b> ($A''>0$). The <b>maximum</b> is at an endpoint: $A(0)=\frac{25}{\pi}\approx7.96$ m² vs $A(10)=6.25$ m² ⇒ use it all for the circle. Trap: a critical point isn't automatically the max — check endpoints.`},
{t:'u3t4',c:'Rarely tested',q:R`Differentiate $f(x)=(\ln x)^x$ for $x>1$.`,
 s:R`$\ln f=x\ln(\ln x)$. Differentiate: $\frac{f'}{f}=\ln(\ln x)+x\cdot\frac{1}{\ln x}\cdot\frac1x$. So $f'=(\ln x)^x\left[\ln(\ln x)+\frac{1}{\ln x}\right]$. Neither the power rule nor the exponential rule applies — variable base <i>and</i> exponent need logarithmic differentiation.`},
{t:'u2t4',c:'Rarely tested',q:R`Temperature varies continuously around the equator. Prove that at any instant there are two diametrically opposite points with exactly the same temperature.`,
 s:R`Let $T(\theta)$ be the temperature at longitude $\theta$ and $g(\theta)=T(\theta)-T(\theta+\pi)$, continuous. Then $g(\pi)=T(\pi)-T(2\pi)=T(\pi)-T(0)=-g(0)$. Either $g(0)=0$, or $g(0)$ and $g(\pi)$ have opposite signs and the IVT gives $c$ with $g(c)=0$.`},
{t:'u4t2',c:'Commonly confused',q:R`For $y=x^3$ at $x=2$ with $dx=\Delta x=0.1$, compute $dy$ and $\Delta y$. Which is the "real" change, and what is the size of the difference?`,
 s:R`$dy=3x^2dx=1.2$ (change along the tangent line). $\Delta y=2.1^3-8=1.261$ (real change). Difference $0.061\approx\frac12f''(2)(dx)^2=\frac12(12)(0.01)=0.06$.`},
{t:'u5t3',c:'Rarely tested',q:R`Write $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\frac3n\sqrt{1+\frac{3i}{n}}$ as a definite integral and evaluate it.`,
 s:R`$\Delta x=\frac3n$, $x_i=\frac{3i}n$ on $[0,3]$: $\int_0^3\sqrt{1+x}\,dx=\left[\frac23(1+x)^{3/2}\right]_0^3=\frac23(8-1)=\frac{14}3$. (Equivalently $\int_1^4\sqrt u\,du$ with $x_i=1+\frac{3i}n$.)`},
{t:'u1t6',c:'Commonly confused',q:R`Evaluate exactly: (a) $\sin^{-1}(\sin\frac{5\pi}6)$ (b) $\cos^{-1}(\cos(-\frac\pi3))$ (c) $\tan^{-1}(\tan\frac{3\pi}4)$.`,
 s:R`Answers must lie in the inverse function's range. (a) $\sin\frac{5\pi}6=\frac12$, so $\frac\pi6$ (not $\frac{5\pi}6$). (b) $\cos(-\frac\pi3)=\frac12$, so $\frac\pi3$. (c) $\tan\frac{3\pi}4=-1$, so $-\frac\pi4$.`},
{t:'u4t9',c:'Rarely tested',q:R`Which grows faster as $x\to\infty$: $x^{100}$ or $1.01^x$? Justify with a limit.`,
 s:R`$\lim\frac{x^{100}}{1.01^x}$: apply L'Hôpital 100 times (each time the power drops by one and $1.01^x$ gains a factor $\ln1.01$): $\frac{100!}{(\ln1.01)^{100}1.01^x}\to0$. Any exponential $b^x$ with $b>1$ beats any power — eventually (here only for enormous $x$).`},
{t:'u2t6',c:'Rarely tested',q:R`Find all asymptotes of $f(x)=\sqrt{x^2+4x}-x$ (domain $x\le-4$ or $x\ge0$).`,
 s:R`$x\to\infty$: conjugate gives $\frac{4x}{\sqrt{x^2+4x}+x}\to2$ ⇒ HA $y=2$. $x\to-\infty$: $\sqrt{x^2+4x}=-x\sqrt{1+4/x}\approx-x-2$, so $f\approx-2x-2$ ⇒ <b>slant</b> asymptote $y=-2x-2$. No vertical asymptotes. Different behaviour at the two ends is typical for square roots.`},
{t:'u5t7',c:'Commonly confused',q:R`Find the area between $y=\sin x$ and $y=\cos x$ on $[0,\pi]$.`,
 s:R`They cross at $x=\frac\pi4$ — must split! $\int_0^{\pi/4}(\cos x-\sin x)dx=\sqrt2-1$; $\int_{\pi/4}^{\pi}(\sin x-\cos x)dx=1+\sqrt2$. Area $=2\sqrt2$. (Integrating $\sin-\cos$ straight through gives $2$, which is wrong.)`},
{t:'u5t8',c:'Multi-step',q:R`The region between $y=\sqrt x$ and $y=x$ is rotated about the line $x=-1$. Find the volume.`,
 s:R`Slice horizontally ($y\in[0,1]$): $x$ runs from $y^2$ (left, curve $x=y^2$) to $y$ (right). Radii from $x=-1$: outer $y+1$, inner $y^2+1$. $V=\pi\int_0^1\big[(y+1)^2-(y^2+1)^2\big]dy=\pi\int_0^1(2y-y^2-y^4)dy=\pi\left(1-\frac13-\frac15\right)=\frac{7\pi}{15}$.`},
{t:'u3t1',c:'Multi-topic',q:R`Find $a,b$ so that $f(x)=\begin{cases}ax^2+b,&x\le1\\[2pt]\dfrac1x,&x>1\end{cases}$ is differentiable at $x=1$.`,
 s:R`Continuity: $a+b=1$. Matching one-sided derivatives: $2a=-\frac1{1^2}=-1\Rightarrow a=-\frac12$, $b=\frac32$. (Differentiable needs <b>both</b> conditions; matching slopes alone isn't enough.)`},
{t:'u4t3',c:'Multi-topic',q:R`Show that $x=\cos x$ has exactly one real solution, then do two Newton steps from $x_0=1$.`,
 s:R`$f(x)=x-\cos x$: $f(0)=-1<0$, $f(1)=0.46>0$ ⇒ a root (IVT). $f'=1+\sin x\ge0$, zero only at isolated points ⇒ $f$ strictly increasing ⇒ at most one root. Newton: $x_1=1-\frac{0.4597}{1.8415}=0.7504$, $x_2=0.7391$ (root $0.739085$).`},
{t:'u5t5',c:'Rarely tested',q:R`If $\displaystyle\int_0^xf(t)\,dt=x^2\sin(\pi x)$ for all $x$, find $f(4)$.`,
 s:R`Differentiate (FTC 1): $f(x)=2x\sin(\pi x)+\pi x^2\cos(\pi x)$. $f(4)=0+16\pi\cos4\pi=16\pi$.`},
{t:'u4t7',c:'Commonly confused',q:R`True or false (give an example): (a) If $f''(c)=0$ then $c$ is an inflection point. (b) At every inflection point $f''(c)=0$.`,
 s:R`(a) False: $f=x^4$, $f''(0)=0$ but concave up on both sides. (b) False: $f=x^{1/3}$ changes concavity at $0$ but $f''(0)$ doesn't exist. Inflection = <b>concavity changes</b>; $f''=0$ or undefined only flags candidates.`},
{t:'u3t4',c:'Commonly confused',q:R`Differentiate: (a) $e^\pi$ (b) $x^\pi$ (c) $\pi^x$ (d) $x^x$ (e) $\ln|x|$ for $x<0$.`,
 s:R`(a) $0$ (constant). (b) $\pi x^{\pi-1}$ (power rule). (c) $\pi^x\ln\pi$ (exponential). (d) $x^x(\ln x+1)$ (log diff.). (e) $\frac1x$ — still $\frac1x$ for negative $x$.`},
{t:'u4t1',c:'Multi-step word problem',q:R`A conical tank (vertex down) is $6$ m tall with top radius $2$ m. Water leaks out at $0.2$ m³/min while being pumped in at a constant rate $Q$. When the depth is $3$ m, the level rises at $0.1$ m/min. Find $Q$.`,
 s:R`Similar triangles: $r=\frac h3$, $V=\frac\pi3r^2h=\frac{\pi h^3}{27}$. $\frac{dV}{dt}=\frac{\pi h^2}{9}\frac{dh}{dt}=\frac{\pi\cdot9}{9}(0.1)=0.1\pi$. Net rate $=Q-0.2$ ⇒ $Q=0.2+0.1\pi\approx0.514$ m³/min.`},
{t:'u1t5',c:'Multi-topic',q:R`$f(x)=x+e^x$ is one-to-one. Find $(f^{-1})'(1)$ and the tangent line to $y=f^{-1}(x)$ at $x=1$.`,
 s:R`$f(0)=1$ so $f^{-1}(1)=0$. $(f^{-1})'(1)=\frac1{f'(0)}=\frac1{1+1}=\frac12$. Tangent: $y=0+\frac12(x-1)$.`},
{t:'u2t5',c:'Commonly confused',q:R`Evaluate $\displaystyle\lim_{x\to0}\frac{\sin(5x)}{\sin(2x)}$ and $\displaystyle\lim_{x\to\infty}\frac{\sin x}{x}$ and $\displaystyle\lim_{x\to\infty}x\sin\frac1x$.`,
 s:R`(1) $\frac{\sin5x}{5x}\cdot\frac{2x}{\sin2x}\cdot\frac52\to\frac52$. (2) Squeeze: $|\frac{\sin x}{x}|\le\frac1{|x|}\to0$, limit $0$ (not $1$!). (3) Let $u=\frac1x\to0^+$: $\frac{\sin u}{u}\to1$. The "$\frac{\sin\square}{\square}\to1$" rule needs $\square\to0$.`},
];
/* ---------- mock-final generators ---------- */
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a||1;};
function fr(n,d){if(d<0){n=-n;d=-d;}const g=gcd(n,d);n/=g;d/=g;if(d===1)return `${n}`;return (n<0?'-':'')+`\\frac{${Math.abs(n)}}{${d}}`;}
const fx=(x,k=4)=>{const s=(+x).toFixed(k);return s.replace(/\.?0+$/,'');};
const sg=v=>v<0?`- ${-v}`:`+ ${v}`;           // signed term
const tm=(c,v)=>c===0?'':(c===1?`+ ${v}`:c===-1?`- ${v}`:`${sg(c)}${v}`); // coefficient*var
function mc(correct,distract){const all=[correct];for(const d of distract){if(!all.includes(d))all.push(d);}
  for(const f of ['\\text{none of these}','\\text{does not exist}','\\text{cannot be determined}']){if(all.length>=4)break;if(!all.includes(f))all.push(f);}const ch=shuffle(all.slice(0,4));return {choices:ch.map(c=>`$${c}$`),ans:ch.indexOf(correct)};}
const MOCK=[
// ---------- multiple choice (2 marks) ----------
{id:'m-abs',t:'u1t1',type:'mc',g(){const a=pick([2,3,4]),b=ri(1,9),c=ri(3,12);const lo=fr(b-c,a),hi=fr(b+c,a);
 return {q:R`Solve $|${a}x-${b}|<${c}$. Which interval is the solution set?`,...mc(`\\left(${lo},\\,${hi}\\right)`,[`\\left[${lo},\\,${hi}\\right]`,`\\left(-\\infty,${lo}\\right)\\cup\\left(${hi},\\infty\\right)`,`\\left(${fr(-b-c,a)},\\,${fr(c-b,a)}\\right)`]),
 sol:R`$-${c}<${a}x-${b}<${c}\Rightarrow ${b-c}<${a}x<${b+c}\Rightarrow ${lo}<x<${hi}$. Strict inequality ⇒ open interval.`};}},
{id:'m-dom',t:'u1t4',type:'mc',g(){const k=pick([2,3,5]),k2=k*k;
 return {q:R`Let $f(x)=\dfrac{1}{x-${k}}$ and $g(x)=\sqrt{x}$. What is the domain of $f\circ g$?`,...mc(`[0,${k2})\\cup(${k2},\\infty)`,[`[0,\\infty)`,`[0,${k})\\cup(${k},\\infty)`,`(0,${k2})\\cup(${k2},\\infty)`]),
 sol:R`$(f\circ g)(x)=\frac{1}{\sqrt x-${k}}$: need $x\ge0$ (inside $g$) and $\sqrt x\neq${k}\Rightarrow x\neq${k2}$.`};}},
{id:'m-log',t:'u1t7',type:'mc',g(){const a=ri(1,5),r=a+ri(1,5),b=r*(r-a);
 return {q:R`What are all the solutions of $\ln x+\ln(x-${a})=\ln ${b}$?`,...mc(`x=${r}`,[`x=${a-r}`,`x=${r}\\text{ and }x=${a-r}`,`\\text{no real solution}`]),
 sol:R`$\ln\big(x(x-${a})\big)=\ln${b}\Rightarrow x^2-${a}x-${b}=0\Rightarrow(x-${r})(x+${r-a})=0$. The domain needs $x>${a}$, so only $x=${r}$.`};}},
{id:'m-fact',t:'u2t5',type:'mc',g(){const a=ri(1,5);let b;do{b=ri(-5,5);}while(b===a||b===-a||b===0);
 const s=a+b,p=a*b;return {q:R`Find $\displaystyle\lim_{x\to${a}}\frac{x^2 ${tm(-s,'x')} ${sg(p)}}{x^2-${a*a}}$.`,...mc(fr(a-b,2*a),[fr(a-b,a),'0',`\\text{does not exist}`]),
 sol:R`$\frac00$. Factor: $\frac{(x-${a})(x ${sg(-b)})}{(x-${a})(x+${a})}=\frac{x ${sg(-b)}}{x+${a}}\to\frac{${a-b}}{${2*a}}=${fr(a-b,2*a)}$.`};}},
{id:'m-inf',t:'u2t6',type:'mc',g(){const p=pick([2,3,4]),q=pick([1,2,3,5]);
 return {q:R`Find $\displaystyle\lim_{x\to-\infty}\frac{\sqrt{${p*p}x^2+1}}{${q===1?'':q}x+1}$.`,...mc(fr(-p,q),[fr(p,q),fr(p*p,q),'0']),
 sol:R`For $x<0$, $\sqrt{${p*p}x^2+1}=|x|\sqrt{${p*p}+1/x^2}=-x\sqrt{${p*p}+1/x^2}$. Divide top and bottom by $x$: $\frac{-\sqrt{${p*p}+1/x^2}}{${q}+1/x}\to-\frac{${p}}{${q}}$. Trap: $\sqrt{x^2}=|x|$, not $x$.`};}},
{id:'m-quot',t:'u3t2',type:'mc',g(){let f0,f1,g0,g1;do{f0=ri(1,6);f1=ri(-4,4);g0=pick([2,3,4]);g1=ri(-3,5);}while(f1===0||g1===0||f1*g0===f0*g1);
 return {q:R`Suppose $f(2)=${f0}$, $f'(2)=${f1}$, $g(2)=${g0}$, $g'(2)=${g1}$. If $h=\dfrac fg$, what is $h'(2)$?`,...mc(fr(f1*g0-f0*g1,g0*g0),[fr(f0*g1-f1*g0,g0*g0),g1===0?`\\text{undefined}`:fr(f1,g1),fr(f1*g0+f0*g1,g0*g0)]),
 sol:R`$h'=\frac{f'g-fg'}{g^2}=\frac{(${f1})(${g0})-(${f0})(${g1})}{${g0}^2}=${fr(f1*g0-f0*g1,g0*g0)}$. ("Low d-high minus high d-low".)`};}},
{id:'m-chain',t:'u3t4',type:'mc',g(){const n=pick([2,3]),k=pick([2,3,4,5]);const pw=n-1===1?'':`^{${n-1}}`;
 return {q:R`Let $f(x)=\sin^{${n}}(${k}x)$. What is $f'(x)$?`,...mc(`${n*k}\\sin${pw}(${k}x)\\cos(${k}x)`,[`${n}\\sin${pw}(${k}x)\\cos(${k}x)`,`${n*k}\\sin${pw}(${k}x)`,`${n}\\cos${pw}(${k}x)`]),
 sol:R`Three layers: power, sine, linear. $f'=${n}\sin${pw}(${k}x)\cdot\cos(${k}x)\cdot${k}=${n*k}\sin${pw}(${k}x)\cos(${k}x)$.`};}},
{id:'m-inv',t:'u3t4',type:'mc',g(){const a=ri(1,6),b=ri(-3,3),y0=1+a+b;
 return {q:R`$f(x)=x^3+${a}x ${sg(b)}$ is one-to-one. What is $(f^{-1})'(${y0})$?`,...mc(fr(1,3+a),[`${3+a}`,fr(1,3*y0*y0+a),fr(1,a)]),
 sol:R`$f(1)=${y0}$, so $f^{-1}(${y0})=1$. $(f^{-1})'(${y0})=\frac{1}{f'(1)}=\frac1{3+${a}}=${fr(1,3+a)}$. Trap: evaluate $f'$ at $x=1$, not at $${y0}$.`};}},
{id:'m-mvt',t:'u4t5',type:'mc',g(){const b=ri(1,4);
 return {q:R`Which value of $c$ satisfies the conclusion of the Mean Value Theorem for $f(x)=x^3$ on $[0,${b}]$?`,...mc(`\\frac{${b}}{\\sqrt3}`,[`\\frac{${b}}{2}`,`\\frac{${b}}{3}`,`\\frac{${b}}{\\sqrt2}`]),
 sol:R`Secant slope $\frac{${b}^3-0}{${b}}=${b*b}$. $f'(c)=3c^2=${b*b}\Rightarrow c=\frac{${b}}{\sqrt3}\in(0,${b})$.`};}},
{id:'m-lh',t:'u4t9',type:'mc',g(){const a=ri(2,5);
 return {q:R`Find $\displaystyle\lim_{x\to0}\frac{e^{${a}x}-1-${a}x}{x^2}$.`,...mc(fr(a*a,2),[fr(a,2),`${a*a}`,'0']),
 sol:R`$\frac00$ ⇒ L'Hôpital: $\frac{${a}e^{${a}x}-${a}}{2x}$, still $\frac00$ ⇒ again: $\frac{${a*a}e^{${a}x}}{2}\to${fr(a*a,2)}$.`};}},
{id:'m-ftc',t:'u5t5',type:'mc',g(){const k=pick([2,3]),m=pick([2,3]);const km=k*m;const kp=k-1===1?'x':`x^{${k-1}}`;
 return {q:R`If $F(x)=\displaystyle\int_0^{x^{${k}}}\sqrt{1+t^{${m}}}\,dt$, what is $F'(x)$?`,...mc(`${k}${kp}\\sqrt{1+x^{${km}}}`,[`\\sqrt{1+x^{${km}}}`,`${k}${kp}\\sqrt{1+x^{${m}}}`,`\\sqrt{1+x^{${m}}}`]),
 sol:R`FTC part 1 with the chain rule: $F'(x)=\sqrt{1+(x^{${k}})^{${m}}}\cdot\frac{d}{dx}x^{${k}}=${k}${kp}\sqrt{1+x^{${km}}}$.`};}},
{id:'m-prop',t:'u5t4',type:'mc',g(){const a=ri(1,3),b=a+ri(2,4),p=ri(-5,6),q=ri(-5,9),k=pick([2,3,-2]),m=pick([1,2,-1]);const v=k*(q-p)+m*(b-a);
 return {q:R`Given $\int_0^{${a}}f(x)\,dx=${p}$ and $\int_0^{${b}}f(x)\,dx=${q}$, evaluate $\displaystyle\int_{${a}}^{${b}}\big(${k}f(x) ${sg(m)}\big)\,dx$.`,...mc(`${v}`,[`${k*(q-p)}`,`${k*(q+p)+m*(b-a)}`,`${k*(p-q)+m*(b-a)}`]),
 sol:R`$\int_{${a}}^{${b}}f=${q}-(${p})=${q-p}$, and $\int_{${a}}^{${b}}${m}\,dx=${m*(b-a)}$. Total $${k}(${q-p})+${m*(b-a)}=${v}$.`};}},
{id:'m-sub',t:'u5t6',type:'mc',g(){const n=pick([2,3,4]),N=n+1,top=2**N-1;
 return {q:R`Evaluate $\displaystyle\int_0^1x\,(x^2+1)^{${n}}\,dx$.`,...mc(fr(top,2*N),[fr(top,N),fr(2**N,2*N),fr(2**n-1,2*n)]),
 sol:R`$u=x^2+1$, $du=2x\,dx$, bounds $1\to2$: $\frac12\int_1^2u^{${n}}du=\frac12\cdot\frac{u^{${N}}}{${N}}\Big|_1^2=\frac{2^{${N}}-1}{${2*N}}=${fr(top,2*N)}$. Change the bounds with the substitution!`};}},
{id:'m-motion',t:'u4t6',type:'mc',g(){let a,t0,v,ac;do{a=ri(2,6);t0=ri(1,5);v=3*t0*t0-2*a*t0;ac=6*t0-2*a;}while(v===0||ac===0);
 const dir=v>0?'positive direction':'negative direction',sp=(v>0)===(ac>0)?'speeding up':'slowing down';
 const opts=['Positive direction, speeding up','Positive direction, slowing down','Negative direction, speeding up','Negative direction, slowing down'];const corr=`${dir[0].toUpperCase()+dir.slice(1)}, ${sp}`;
 return {q:R`A cart's position is $s(t)=t^3-${a}t^2$ m. How is it moving at $t=${t0}$ s?`,choices:opts,ans:opts.indexOf(corr),
 sol:R`$v=3t^2-${2*a}t\Rightarrow v(${t0})=${v}$; $a=6t-${2*a}\Rightarrow a(${t0})=${ac}$. Direction from the sign of $v$; speeding up iff $v$ and $a$ have the same sign. ⇒ ${corr}.`};}},
{id:'m-ivt',t:'u2t4',type:'mc',g(){const p=ri(0,2),q=p+ri(3,5),A=-ri(1,5),B=ri(2,8),K=ri(A+1,B-1);
 const opts=[`$f(c)=0$ for exactly one $c\\in(${p},${q})$`,`$f$ is increasing on $[${p},${q}]$`,`$f\\left(\\tfrac{${p+q}}{2}\\right)=${fr(A+B,2)}$`,`$f(c)=${K}$ for at least one $c\\in(${p},${q})$`];
 const ch=shuffle(opts);
 return {q:R`$f$ is continuous on $[${p},${q}]$ with $f(${p})=${A}$ and $f(${q})=${B}$. Which statement must be true?`,choices:ch,ans:ch.indexOf(opts[3]),
 sol:R`IVT: every value between $${A}$ and $${B}$ is taken at least once, so $f(c)=${K}$ for some $c$. Nothing forces <i>exactly</i> one zero, monotonicity, or a particular midpoint value.`};}},
{id:'m-trig',t:'u1t6',type:'mc',g(){const E=pick([[R`2\sin^2x-\sin x-1=0`,3,R`$(2\sin x+1)(\sin x-1)=0$: $\sin x=1\Rightarrow\frac\pi2$; $\sin x=-\frac12\Rightarrow\frac{7\pi}6,\frac{11\pi}6$.`],[R`2\cos^2x-\cos x=0`,4,R`$\cos x(2\cos x-1)=0$: $\frac\pi2,\frac{3\pi}2,\frac\pi3,\frac{5\pi}3$.`],[R`\tan^2x=3`,4,R`$\tan x=\pm\sqrt3$: $\frac\pi3,\frac{2\pi}3,\frac{4\pi}3,\frac{5\pi}3$.`],[R`2\sin x\cos x=\sin x`,4,R`$\sin x(2\cos x-1)=0$: $0,\pi,\frac\pi3,\frac{5\pi}3$. Don't divide by $\sin x$ — you'd lose $0$ and $\pi$.`],[R`\cos^2x=1`,2,R`$\cos x=\pm1$: $x=0,\pi$.`],[R`2\cos^2x+3\cos x+1=0`,3,R`$(2\cos x+1)(\cos x+1)=0$: $\cos x=-\frac12\Rightarrow\frac{2\pi}3,\frac{4\pi}3$; $\cos x=-1\Rightarrow\pi$.`]]);
 const opts=['1','2','3','4'];return {q:R`How many solutions does $${E[0]}$ have in $0\le x<2\pi$?`,choices:opts,ans:opts.indexOf(String(E[1])),sol:E[2]};}},
{id:'m-abslim',t:'u2t2',type:'mc',g(){const a=ri(1,5);
 return {q:R`Find $\displaystyle\lim_{x\to${a}^-}\frac{|x-${a}|}{x^2-${a*a}}$.`,...mc(fr(-1,2*a),[fr(1,2*a),'0',`\\text{does not exist}`]),
 sol:R`For $x<${a}$, $|x-${a}|=-(x-${a})$: $\frac{-(x-${a})}{(x-${a})(x+${a})}=\frac{-1}{x+${a}}\to${fr(-1,2*a)}$.`};}},
{id:'m-tan',t:'u3t2',type:'mc',g(){const p=ri(1,3),q=ri(1,7),r=ri(-3,4);const ans=r-2*p;
 return {q:R`The tangent line to $y=${p===1?'':p}x^3-${q}x ${sg(r)}$ at $x=1$ crosses the $y$-axis at which value?`,...mc(`${ans}`,[`${r}`,`${p-q+r}`,`${r+2*p}`]),
 sol:R`$y(1)=${p-q+r}$, $y'=${3*p}x^2-${q}\Rightarrow y'(1)=${3*p-q}$. Tangent: $y=${p-q+r}+(${3*p-q})(x-1)$; at $x=0$: $${p-q+r}-(${3*p-q})=${ans}$.`};}},
// ---------- short answer (3 marks) ----------
{id:'s-rat',t:'u2t5',type:'sa',marks:3,g(){const c=pick([2,3,4,5]),a=ri(1,6),b=c*c-a;
 return {q:R`Evaluate $\displaystyle\lim_{x\to${a}}\frac{\sqrt{x ${sg(b)}}-${c}}{x-${a}}$ exactly.`,
 sol:R`$\frac00$. Multiply by the conjugate: $\frac{(x ${sg(b)})-${c*c}}{(x-${a})(\sqrt{x ${sg(b)}}+${c})}=\frac{1}{\sqrt{x ${sg(b)}}+${c}}\to\frac1{${2*c}}$. <b>Answer: $${fr(1,2*c)}$</b>. [1] conjugate [1] cancel [1] value.`};}},
{id:'s-def',t:'u3t1',type:'sa',marks:3,g(){const k=ri(2,9),m=ri(1,4),x0=ri(1,3),D=x0+m;
 return {q:R`Use the <b>limit definition</b> of the derivative to find $f'(${x0})$ for $f(x)=\dfrac{${k}}{x+${m}}$.`,
 sol:R`$$f'(${x0})=\lim_{h\to0}\frac{\frac{${k}}{${D}+h}-\frac{${k}}{${D}}}{h}=\lim_{h\to0}\frac{${k}(${D})-${k}(${D}+h)}{h\,${D}(${D}+h)}=\lim_{h\to0}\frac{-${k}}{${D}(${D}+h)}=${fr(-k,D*D)}.$$ [1] set-up [1] common denominator & cancel $h$ [1] value.`};}},
{id:'s-impl',t:'u3t4',type:'sa',marks:3,g(){const k=pick([1,2,3]),C=5+2*k;const m=fr(-(2+2*k),k+4);
 return {q:R`The curve $x^2+${k===1?'':k}xy+y^2=${C}$ passes through $(1,2)$. Use implicit differentiation to find $\dfrac{dy}{dx}$ and the tangent line at $(1,2)$.`,
 sol:R`$2x+${k}y+${k}xy'+2yy'=0\Rightarrow y'=-\dfrac{2x+${k}y}{${k}x+2y}$. At $(1,2)$: $y'=-\frac{${2+2*k}}{${k+4}}=${m}$. Tangent: $y-2=${m}(x-1)$.`};}},
{id:'s-rr',t:'u4t1',type:'sa',marks:3,g(){const Rr=pick([50,100,200]),r0=pick([5,10]);const v=Rr/(4*Math.PI*r0*r0);
 return {q:R`A spherical balloon is inflated so its volume increases at $${Rr}$ cm³/s. How fast is the radius increasing when $r=${r0}$ cm?`,
 sol:R`$V=\frac43\pi r^3\Rightarrow\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$. $\frac{dr}{dt}=\frac{${Rr}}{4\pi(${r0})^2}=${fr(Rr,4*r0*r0)}\cdot\frac1\pi\approx${fx(v,4)}$ cm/s.`};}},
{id:'s-lin',t:'u4t2',type:'sa',marks:3,g(){const N=ri(4,10),d=pick([-0.6,-0.4,-0.2,0.2,0.4,0.6]),x=N*N+d;
 return {q:R`Use a linearization to estimate $\sqrt{${fx(x,1)}}$. Is your estimate too high or too low? Why?`,
 sol:R`$f(x)=\sqrt x$ at $a=${N*N}$: $L(x)=${N}+\frac{x-${N*N}}{${2*N}}$. $\sqrt{${fx(x,1)}}\approx${N}+\frac{${d}}{${2*N}}=${fx(N+d/(2*N),5)}$. $f''<0$ (concave down) ⇒ tangent line above the curve ⇒ <b>too high</b> (true $${fx(Math.sqrt(x),5)}$).`};}},
{id:'s-ivp',t:'u5t1',type:'sa',marks:3,g(){const a=pick([-4,-2,2,4,6]),b=ri(-5,5),c=ri(-5,5);const h=a/2;
 const poly=`x^3${h<0?'-':'+'}${Math.abs(h)===1?'':Math.abs(h)}x^2${b?(b<0?'-':'+')+(Math.abs(b)===1?'':Math.abs(b))+'x':''}${c?(c<0?'-':'+')+Math.abs(c):''}`;
 return {q:R`Find $f(x)$ if $f''(x)=6x ${sg(a)}$, $f'(0)=${b}$ and $f(0)=${c}$.`,
 sol:R`$f'(x)=3x^2 ${sg(a)}x+C_1$ and $f'(0)=${b}\Rightarrow C_1=${b}$. Integrate again: $f(x)=x^3+\frac{${a}}{2}x^2+${b}x+C_2$ and $f(0)=${c}\Rightarrow C_2=${c}$. <b>$f(x)=${poly}$</b>`};}},
{id:'s-cim',t:'u4t4',type:'sa',marks:3,g(){const k=ri(1,3);
 return {q:R`Find the absolute maximum and minimum of $f(x)=x^3-${3*k*k}x$ on $[0,${2*k}]$.`,
 sol:R`$f'=3x^2-${3*k*k}=0\Rightarrow x=${k}$ (only critical point in the interval). $f(0)=0$, $f(${k})=${-2*k**3}$, $f(${2*k})=${2*k**3}$. Abs max $${2*k**3}$ at $x=${2*k}$; abs min $${-2*k**3}$ at $x=${k}$.`};}},
{id:'s-1inf',t:'u4t9',type:'sa',marks:3,g(){const a=pick([2,3,-1,-2]),b=pick([2,3,4]);
 return {q:R`Evaluate $\displaystyle\lim_{x\to\infty}\left(1${a<0?'-':'+'}\frac{${Math.abs(a)}}{x}\right)^{${b}x}$. State the indeterminate form.`,
 sol:R`Form $1^\infty$. $\ln y=${b}x\ln\left(1+\frac{${a}}{x}\right)=\frac{${b}\ln(1+${a}/x)}{1/x}$ ($\frac00$). L'Hôpital: $\frac{${b}\cdot\frac{1}{1+${a}/x}\cdot(-${a}/x^2)}{-1/x^2}\to${a*b}$. So the limit is $e^{${a*b}}$.`};}},
{id:'s-area',t:'u5t7',type:'sa',marks:3,g(){const k=ri(2,6);
 return {q:R`Find the area of the region enclosed by $y=x^2$ and $y=${k}x$.`,
 sol:R`Intersect: $x^2=${k}x\Rightarrow x=0,${k}$. On $[0,${k}]$, $${k}x\ge x^2$. $A=\int_0^{${k}}(${k}x-x^2)dx=\frac{${k}^3}{2}-\frac{${k}^3}{3}=\frac{${k**3}}{6}=${fr(k**3,6)}$.`};}},
{id:'s-inv',t:'u1t5',type:'sa',marks:3,g(){let a,b,c;do{a=ri(1,4);b=ri(-5,5);c=ri(1,4);}while(a*c+b===0);
 return {q:R`Let $f(x)=\dfrac{${a===1?'':a}x ${sg(b)}}{x-${c}}$, $x\neq${c}$. Find $f^{-1}(x)$ and state the domain and range of $f^{-1}$.`,
 sol:R`Swap and solve: $x=\frac{${a}y ${sg(b)}}{y-${c}}\Rightarrow xy-${c}x=${a}y ${sg(b)}\Rightarrow y(x-${a})=${c}x ${sg(b)}$. $f^{-1}(x)=\dfrac{${c}x ${sg(b)}}{x-${a}}$. Domain of $f^{-1}$ = range of $f$ $=(-\infty,${a})\cup(${a},\infty)$; range of $f^{-1}$ = domain of $f$ $=(-\infty,${c})\cup(${c},\infty)$.`};}},
{id:'s-cont',t:'u2t4',type:'sa',marks:3,g(){const a=ri(1,5),k=pick([-2,-1,1,2,3]),m=2*a-k*a;const kx=k===1?'x':k===-1?'-x':`${k}x`;
 return {q:R`Find $m$ so that $f(x)=\begin{cases}\dfrac{x^2-${a*a}}{x-${a}},&x<${a}\\[4pt]${kx}+m,&x\ge${a}\end{cases}$ is continuous at $x=${a}$.`,
 sol:R`Left limit: $\frac{(x-${a})(x+${a})}{x-${a}}=x+${a}\to${2*a}$. Right value $f(${a})=${k*a}+m$. Continuity: $${k*a}+m=${2*a}\Rightarrow m=${m}$.`};}},
{id:'s-logd',t:'u3t4',type:'sa',marks:3,g(){const k=pick([2,3]);
 return {q:R`Use logarithmic differentiation to find $\dfrac{dy}{dx}$ for $y=x^{${k}x}$, $x>0$.`,
 sol:R`$\ln y=${k}x\ln x$. $\frac{y'}{y}=${k}\ln x+${k}$. $y'=${k}x^{${k}x}(\ln x+1)$.`};}},
{id:'s-riem',t:'u5t3',type:'sa',marks:3,g(){const c=ri(1,4);
 return {q:R`Compute the right Riemann sum $R_4$ for $f(x)=x^2+${c}$ on $[0,2]$. Is it an over- or underestimate of $\int_0^2f$? Find the exact integral.`,
 sol:R`$\Delta x=\frac12$, right endpoints $\frac12,1,\frac32,2$: $R_4=\frac12\left(\frac14+1+\frac94+4+${4*c}\right)=${fx(3.75+2*c,2)}$. $f$ increasing ⇒ overestimate. Exact $\frac83+${2*c}=${fr(8+6*c,3)}\approx${fx(8/3+2*c,3)}$.`};}},
{id:'s-ftc2',t:'u5t5',type:'sa',marks:3,g(){const a=pick([2,3,4]);
 return {q:R`Evaluate $\displaystyle\int_1^{${a}}\left(3x^2-\frac2x\right)dx$ exactly.`,
 sol:R`$\left[x^3-2\ln|x|\right]_1^{${a}}=(${a**3}-2\ln${a})-(1-0)=${a**3-1}-2\ln${a}\approx${fx(a**3-1-2*Math.log(a),4)}$.`};}},
{id:'s-odd',t:'u1t3',type:'sa',marks:3,g(){const p=ri(-4,4),q=pick([-7,-5,-3,3,5,7,9]);const fv=fr(1-q,2);
 return {q:R`$f$ is an odd function. The point $(${p},${q})$ lies on the graph of $y=1-2f(x+1)$. Find two points that must lie on the graph of $y=f(x)$.`,
 sol:R`$${q}=1-2f(${p+1})\Rightarrow f(${p+1})=${fv}$, so $(${p+1},${fv})$ is on $y=f(x)$. Odd: $f(${-p-1})=-f(${p+1})=${fr(q-1,2)}$, so $(${-p-1},${fr(q-1,2)})$ is on it too.`};}},
// ---------- long answer (applied) ----------
{id:'l-box',t:'u4t10',type:'la',marks:7,g(){const x=pick([10,20,30,40]),V=x**3/2,h=x/2;
 return {q:R`A rectangular storage tank with a square base and <b>open top</b> must hold $${V.toLocaleString()}$ cm³. <br>(a) [2 marks] Express the material area $S$ as a function of the base side $x$. <br>(b) [3 marks] Find the $x$ that minimizes $S$ and prove it is a minimum. <br>(c) [2 marks] Give the dimensions and the minimum area.`,
 sol:R`(a) $V=x^2h\Rightarrow h=\frac{${V}}{x^2}$. $S=x^2+4xh=x^2+\frac{${4*V}}{x}$, $x>0$.<br>(b) $S'=2x-\frac{${4*V}}{x^2}=0\Rightarrow x^3=${2*V}\Rightarrow x=${x}$. $S''=2+\frac{${8*V}}{x^3}>0$ ⇒ minimum (only critical point ⇒ absolute).<br>(c) Base $${x}\times${x}$ cm, height $h=${h}$ cm (half the base!). $S=${x*x}+${4*V/x}=${3*x*x}$ cm².`};}},
{id:'l-cone',t:'u4t1',type:'la',marks:6,g(){const R0=pick([2,3,4]),H=pick([6,8,10,12]),Q=pick([0.5,1,2,3]),h0=pick([2,3,4]);const dh=Q*H*H/(Math.PI*R0*R0*h0*h0);
 return {q:R`Water flows into an inverted conical tank (vertex down) at $${Q}$ m³/min. The tank is $${H}$ m tall with top radius $${R0}$ m. <br>(a) [2 marks] Express the water volume $V$ in terms of the depth $h$ only. <br>(b) [3 marks] How fast is the depth rising when $h=${h0}$ m? <br>(c) [1 mark] How fast is the surface radius growing then?`,
 sol:R`(a) Similar triangles: $r=\frac{${R0}}{${H}}h$, so $V=\frac\pi3r^2h=\frac{${R0*R0}\pi}{${3*H*H}}h^3$.<br>(b) $\frac{dV}{dt}=\frac{${R0*R0}\pi}{${H*H}}h^2\frac{dh}{dt}\Rightarrow\frac{dh}{dt}=\frac{${Q}\cdot${H*H}}{${R0*R0}\pi\cdot${h0*h0}}\approx${fx(dh,4)}$ m/min.<br>(c) $\frac{dr}{dt}=\frac{${R0}}{${H}}\frac{dh}{dt}\approx${fx(dh*R0/H,4)}$ m/min.`};}},
{id:'l-vol',t:'u5t8',type:'la',marks:7,g(){const a=ri(1,3);const A=4*a**3/3,V=16*a**5/15;
 return {q:R`The region between $y=${a*a}-x^2$ and the $x$-axis is the cross-section of a machined part. <br>(a) [2 marks] Find its area. <br>(b) [3 marks] Find the volume when the region is rotated about the $x$-axis. <br>(c) [2 marks] Find the average value of $y=${a*a}-x^2$ on $[-${a},${a}]$ and interpret it.`,
 sol:R`(a) Roots $\pm${a}$. $A=\int_{-${a}}^{${a}}(${a*a}-x^2)dx=2\left(${a**3}-\frac{${a**3}}{3}\right)=${fr(4*a**3,3)}$.<br>(b) Disks: $V=\pi\int_{-${a}}^{${a}}(${a*a}-x^2)^2dx=2\pi\int_0^{${a}}(${a**4}-${2*a*a}x^2+x^4)dx=2\pi\left(${a**5}-\frac{${2*a**5}}{3}+\frac{${a**5}}{5}\right)=${fr(16*a**5,15)}\pi\approx${fx(V*Math.PI,3)}$.<br>(c) $f_{avg}=\frac{1}{${2*a}}\cdot${fr(4*a**3,3)}=${fr(2*a*a,3)}$: a rectangle of this height over $[-${a},${a}]$ has the same area as the region.`};}},
{id:'l-sketch',t:'u4t8',type:'la',marks:8,g(){const a=ri(1,3),c=ri(-4,4);const mx=2*a**3+c,mn=-2*a**3+c;
 return {q:R`Let $f(x)=x^3-${3*a*a}x ${sg(c)}$. <br>(a) [3 marks] Find the critical points and classify them with the first derivative test. <br>(b) [2 marks] Find the intervals of concavity and the inflection point. <br>(c) [3 marks] Find the absolute extrema of $f$ on $[-${2*a},${a}]$.`,
 sol:R`(a) $f'=3x^2-${3*a*a}=3(x-${a})(x+${a})$: $+,-,+$ ⇒ local max $f(-${a})=${mx}$, local min $f(${a})=${mn}$.<br>(b) $f''=6x$: concave down on $(-\infty,0)$, up on $(0,\infty)$; inflection $(0,${c})$.<br>(c) Candidates: $f(-${2*a})=${-8*a**3+6*a**3+c}$, $f(-${a})=${mx}$, $f(${a})=${mn}$. Abs max $${mx}$ at $x=-${a}$; abs min $${mn}$ at $x=-${2*a}$ <b>and</b> $x=${a}$ (tie).`};}},
{id:'l-motion',t:'u5t5',type:'la',marks:8,g(){const P=pick([[1,3],[2,4],[1,5],[2,6],[3,5]]);const [p,q]=P,T=q+1;
 const s=t=>t**3-1.5*(p+q)*t*t+3*p*q*t;const disp=s(T),dist=Math.abs(s(p))+Math.abs(s(q)-s(p))+Math.abs(s(T)-s(q));
 return {q:R`A robot slides along a rail with acceleration $a(t)=6t-${3*(p+q)}$ m/s², $t\ge0$. At $t=0$ its velocity is $${3*p*q}$ m/s and its position is $0$. <br>(a) [2 marks] Find $v(t)$ and $s(t)$. <br>(b) [2 marks] When is the robot at rest? <br>(c) [4 marks] Find its displacement and the total distance travelled over $[0,${T}]$.`,
 sol:R`(a) $v=3t^2-${3*(p+q)}t+${3*p*q}$, $s=t^3-${fx(1.5*(p+q),1)}t^2+${3*p*q}t$.<br>(b) $v=3(t-${p})(t-${q})=0\Rightarrow t=${p}$ s and $t=${q}$ s.<br>(c) $s(${p})=${fx(s(p),2)}$, $s(${q})=${fx(s(q),2)}$, $s(${T})=${fx(s(T),2)}$. Displacement $=s(${T})-s(0)=${fx(disp,2)}$ m. Distance $=|s(${p})-0|+|s(${q})-s(${p})|+|s(${T})-s(${q})|=${fx(dist,2)}$ m. (Split at each time $v=0$.)`};}},
{id:'l-cool',t:'u1t7',type:'la',marks:7,g(){const Ta=20,T0=pick([180,200,220,260]),t1=pick([4,5,8,10]),T1=Ta+(T0-Ta)/2,Ts=pick([35,40,50]);const k=Math.log(2)/t1,ts=Math.log((T0-Ta)/(Ts-Ta))/k;
 return {q:R`A forged part cools in a $${Ta}$°C room: $T(t)=${Ta}+${T0-Ta}e^{-kt}$ °C, $t$ in minutes. It reads $${T1}$°C after $${t1}$ min. <br>(a) [1 mark] Find $\lim_{t\to\infty}T(t)$ and interpret it. <br>(b) [2 marks] Find $k$ exactly. <br>(c) [2 marks] When can it be handled safely ($T=${Ts}$°C)? Exact and decimal. <br>(d) [2 marks] How fast is it cooling at $t=${t1}$ min?`,
 sol:R`(a) $e^{-kt}\to0$ ⇒ $T\to${Ta}$°C (room temperature; horizontal asymptote).<br>(b) $${T1}=${Ta}+${T0-Ta}e^{-${t1}k}\Rightarrow e^{-${t1}k}=\frac12\Rightarrow k=\frac{\ln2}{${t1}}\approx${fx(k,4)}$ /min.<br>(c) $${Ts-Ta}=${T0-Ta}e^{-kt}\Rightarrow t=\frac{\ln(${T0-Ta}/${Ts-Ta})}{k}=\frac{${t1}\ln(${fx((T0-Ta)/(Ts-Ta),4)})}{\ln2}\approx${fx(ts,2)}$ min.<br>(d) $T'(t)=-k\cdot${T0-Ta}e^{-kt}=-k(T-${Ta})$; at $t=${t1}$: $-${fx(k,4)}\times${T1-Ta}\approx${fx(-k*(T1-Ta),3)}$ °C/min (cooling).`};}},
{id:'l-newton',t:'u4t3',type:'la',marks:6,g(){const p=ri(1,3),q=ri(3+p,7+2*p);const f=x=>x**3+p*x-q,fp=x=>3*x*x+p;let x0=1.5,x1=x0-f(x0)/fp(x0),x2=x1-f(x1)/fp(x1);
 return {q:R`A design equation reduces to $f(x)=x^3+${p===1?'':p}x-${q}=0$. <br>(a) [2 marks] Use the IVT to show there is a root in $[1,2]$. <br>(b) [1 mark] Explain why there is exactly one real root. <br>(c) [3 marks] Starting from $x_0=1.5$, perform two iterations of Newton's method.`,
 sol:R`(a) $f$ is a polynomial (continuous). $f(1)=${1+p-q}<0$, $f(2)=${8+2*p-q}>0$ ⇒ root in $(1,2)$.<br>(b) $f'(x)=3x^2+${p}>0$ ⇒ strictly increasing ⇒ at most one root.<br>(c) $x_{n+1}=x_n-\frac{x_n^3+${p}x_n-${q}}{3x_n^2+${p}}$: $x_1=${fx(x1,5)}$, $x_2=${fx(x2,5)}$.`};}},
];
window.GEN={PRACTICE,CH,MOCK,util:{ri,pick,shuffle}};
})();
