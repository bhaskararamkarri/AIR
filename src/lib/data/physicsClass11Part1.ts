import type { Mindmap, Question, Synopsis } from '../../types/database';

const PHY_STRAIGHT = '00000000-0000-4000-8001-000000110002';
const PHY_PLANE = '00000000-0000-4000-8001-000000110003';
const PHY_LAWS = '00000000-0000-4000-8001-000000110004';
const PHY_WORK = '00000000-0000-4000-8001-000000110005';
const PHY_ROTATION = '00000000-0000-4000-8001-000000110006';

export const PHYSICS_11_PART1_SYNOPSES: Synopsis[] = [
  {
    id: '22222222-2222-4222-8222-222222220103',
    chapter_id: PHY_STRAIGHT,
    markdown_content: `## 1. Position, Distance & Displacement
- **Distance:** Actual path length traversed; scalar, always positive for moving objects, depends on path chosen.
- **Displacement ($\\Delta x = x_2 - x_1$):** Shortest straight-line change in position from initial to final point; vector, can be positive, negative, or zero.
- **Fundamental Inequality:** $\\text{Distance} \\ge |\\text{Displacement}|$ (equality holds ONLY for unidirectional straight-line motion without reversal).

---

## 2. Speed, Velocity & Acceleration
- **Average Speed:** $\\langle v \\rangle = \\dfrac{\\text{Total Path Length}}{\\Delta t}$ (always $\\ge |\\vec{v}_{\\text{avg}}|$).
  - Equal distance intervals ($s, s$) at speeds $v_1, v_2$: **Harmonic mean** $\\langle v \\rangle = \\dfrac{2v_1v_2}{v_1 + v_2}$.
  - Equal time intervals ($t, t$) at speeds $v_1, v_2$: **Arithmetic mean** $\\langle v \\rangle = \\dfrac{v_1 + v_2}{2}$.
- **Instantaneous Velocity & Acceleration:**
  $$v = \\frac{dx}{dt}, \\qquad a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2} = v\\frac{dv}{dx}$$
- **Trap Alert:** Magnitude of instantaneous velocity equals instantaneous speed ($|\\vec{v}| = v$), whereas **average speed $\\ge |$average velocity$|$**, and $\\left|\\dfrac{d\\vec{v}}{dt}\\right| \\ne \\dfrac{d|\\vec{v}|}{dt}$ in general!

---

## 3. Kinematic Equations (ONLY for Uniform/Constant Acceleration)
| Equation | Relation | Notes |
|---|---|---|
| $v = u + at$ | Velocity–Time | Linear graph with slope $a$ |
| $x = ut + \\frac{1}{2}at^2$ | Position–Time | Parabolic; $x=0$ at $t=0$ assumed |
| $v^2 - u^2 = 2ax$ | Velocity–Position | Speed depends only on $\\Delta x$ |
| $S_n = u + \\frac{a}{2}(2n - 1)$ | $n^{\\text{th}}$ second displacement | Note: valid with proper sign of $u$ and $a$ |

- **Galileo's Law of Odd Numbers:** For a body starting from rest ($u=0$) under constant acceleration (e.g., free fall), distances travelled in successive equal time intervals ($1^{\\text{st}}, 2^{\\text{nd}}, 3^{\\text{rd}}\\dots$ seconds) are in the ratio **$1 : 3 : 5 : 7 : \\dots$**
- **Stopping Distance:** Under uniform retardation $a$, $d_s = \\dfrac{u^2}{2a} \\propto u^2$ (doubling initial speed **quadruples** stopping distance).
- **Vertical Motion Under Gravity ($a = -g$):**
  - At the **highest point**, instantaneous velocity **$v = 0$**, while acceleration remains **$a = g$ downward** (never zero!).
  - With air resistance neglected, $t_{\\text{ascent}} = t_{\\text{descent}} = u/g$, $H_{\\max} = u^2/(2g)$, and return speed $= u$. (With upward/downward air drag, $t_{\\text{ascent}} < t_{\\text{descent}}$!)

---

## 4. Graphical Analysis & Relative Velocity (1D)
- **$x-t$ Graph:** Slope ($\\tan\\theta$) $=$ velocity; upward concavity ($d^2x/dt^2 > 0$) $\\Rightarrow a > 0$. Vertical line or double $x$ at same $t$ is physically impossible.
- **$v-t$ Graph:** Slope $=$ acceleration; **algebraic area** $=$ displacement; **sum of absolute areas** $=$ distance.
- **$a-t$ Graph:** Area between $t_1$ and $t_2$ equals **change in velocity** ($\\Delta v = v_2 - v_1$), NOT velocity itself.
- **Relative Velocity (1D):** $v_{AB} = v_A - v_B$; two bodies moving with same speed $v$ in opposite directions have relative speed $2v$.`,
    trap_lines: [
      'Kinematic equations (v = u + at, s = ut + 1/2 at^2) are valid ONLY when acceleration is constant in both magnitude and direction.',
      'At the highest point of a body thrown vertically upward, velocity is zero instantaneously, but acceleration is STILL g downward (NOT zero).',
      'Zero velocity does NOT imply zero acceleration, and positive acceleration with negative velocity produces deceleration (slowing down)!',
      'Negative acceleration does NOT always mean retardation: if velocity is also negative, speed increases in the negative direction.',
      'Area under the acceleration-time (a-t) graph gives CHANGE in velocity (Δv), not instantaneous velocity.',
      'Signed area under v-t graph gives displacement, whereas adding areas without sign gives total distance.',
      'In Sn = u + (a/2)(2n - 1), displacement in the nth second is NOT equal to velocity at t = n; if velocity reverses within the nth second, |Sn| < distance covered in that second.',
      'For equal distances at speeds v1 and v2, average speed is harmonic mean 2v1v2/(v1 + v2), NOT arithmetic mean (v1 + v2)/2.',
      'Doubling the speed of a car increases its stopping distance by 4 times (ds ∝ u^2) for constant braking deceleration.',
      'When air resistance is present during vertical throw, time of ascent is LESS than time of descent (t_up < t_down).',
    ],
    revision_capsule: [
      'Distance >= |Displacement|; Average speed >= |Average velocity|.',
      'a = dv/dt = v(dv/dx); area of v-t = Δx, area of a-t = Δv.',
      'Galileo odd-number rule (u = 0, const a): distances in equal intervals = 1 : 3 : 5 : 7.',
      'Vertical throw top: v = 0, a = g downward; Hmax = u^2 / (2g).',
      'Stopping distance ds = u^2 / (2a); Reaction time tr = √(2d/g).',
      'Equal distances -> 2v1v2/(v1+v2); Equal times -> (v1+v2)/2.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220104',
    chapter_id: PHY_PLANE,
    markdown_content: `## 1. Vectors, Resultants & Products
- **Parallelogram / Triangle Law:** For $\\vec{R} = \\vec{A} + \\vec{B}$ with angle $\\theta$ between tails:
  $$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}, \\qquad \\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}$$
- **Range of Magnitude:** $|A - B| \\le |\\vec{A} + \\vec{B}| \\le A + B$. Minimum number of unequal coplanar vectors for zero resultant is **3** (non-coplanar vectors need minimum **4**).
- **Unit Vector:** $\\hat{A} = \\dfrac{\\vec{A}}{|\\vec{A}|}$; if $\\vec{A} + \\vec{B}$ has unit magnitude for two unit vectors, angle between them is **$120^\\circ$** (and $|\\hat{A} - \\hat{B}| = \\sqrt{3}$).
- **Scalar (Dot) vs Vector (Cross) Product:**
  - $\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta = A_x B_x + A_y B_y + A_z B_z$ (commutative; zero when $\\theta = 90^\\circ$).
  - $\\vec{A}\\times\\vec{B} = AB\\sin\\theta\\,\\hat{n}$ (anti-commutative: $\\vec{A}\\times\\vec{B} = -\\vec{B}\\times\\vec{A}$; $\\hat{i}\\times\\hat{j} = \\hat{k}$; magnitude equals area of parallelogram).

---

## 2. Relative Motion in 2D (Rain–Man & River–Boat)
- **Relative Velocity:** $\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$.
- **Rain–Man Problem:** Rain falls vertically ($\\vec{v}_r = -v_r\\hat{j}$), man walks horizontally ($\\vec{v}_m = v_m\\hat{i}$) $\\Rightarrow \\vec{v}_{rm} = -v_m\\hat{i} - v_r\\hat{j}$; umbrella held forward at $\\tan\\theta = \\dfrac{v_m}{v_r}$ with the vertical.
- **River–Boat Crossing (width $d$, boat speed $v_b$ in still water, river speed $v_r$):**
  - **Shortest Time:** Steer strictly $\\perp$ to bank ($\\theta = 0^\\circ$); $t_{\\min} = \\dfrac{d}{v_b}$, drift $x = v_r t_{\\min}$.
  - **Shortest Path (Zero Drift, requires $v_b > v_r$):** Steer upstream at angle $\\sin\\theta = \\dfrac{v_r}{v_b}$ with normal; $t = \\dfrac{d}{\\sqrt{v_b^2 - v_r^2}}$.

---

## 3. Projectile Motion (Ground-to-Ground, Speed $u$, Angle $\\theta_0$)
- **Independence of Motions:** Horizontal acceleration $a_x = 0$ ($v_x = u\\cos\\theta_0 = \\text{const}$); vertical acceleration $a_y = -g$.
- **Equation of Trajectory (Parabolic):**
  $$y = x\\tan\\theta_0 - \\frac{g x^2}{2u^2\\cos^2\\theta_0} = x\\tan\\theta_0\\left(1 - \\frac{x}{R}\\right)$$

| Parameter | Formula | Key Property |
|---|---|---|
| **Time of Flight ($T$)** | $\\dfrac{2u\\sin\\theta_0}{g}$ | Depends ONLY on vertical $u_y$ |
| **Max Height ($H$)** | $\\dfrac{u^2\\sin^2\\theta_0}{2g}$ | Top velocity $= u\\cos\\theta_0$, KE $= K_0\\cos^2\\theta_0$ |
| **Horizontal Range ($R$)** | $\\dfrac{u^2\\sin 2\\theta_0}{g}$ | Max $R_{\\max} = u^2/g$ at $\\theta_0 = 45^\\circ$ |

- **Relation Between $R$ and $H$:** $R\\tan\\theta_0 = 4H$. At $\\theta_0 = 45^\\circ$, **$R_{\\max} = 4H$**; if $R = H$, then $\\tan\\theta_0 = 4 \\Rightarrow \\theta_0 \\approx 76^\\circ$.
- **Complementary Angles ($\\theta$ and $90^\\circ - \\theta$):** Same speed $u$ gives **identical horizontal range $R$**, while $T_1/T_2 = \\tan\\theta$, $H_1/H_2 = \\tan^2\\theta$, and $R = 4\\sqrt{H_1 H_2}$.
- **Highest Point:** $\\vec{v} \\perp \\vec{g}$ ($90^\\circ$); minimum speed $= u\\cos\\theta_0$ (non-zero unless $\\theta_0 = 90^\\circ$); change in momentum over full flight $\\Delta\\vec{p} = -2mu\\sin\\theta_0\\,\\hat{j}$.

---

## 4. Uniform & Non-Uniform Circular Motion
- **Angular Variables:** $\\theta = s/r$, $\\omega = d\\theta/dt = 2\\pi\\nu = 2\\pi/T$, $\\vec{v} = \\vec{\\omega}\\times\\vec{r}$ ($v = \\omega r$).
- **Centripetal Acceleration:** $a_c = \\dfrac{v^2}{r} = \\omega^2 r = 4\\pi^2\\nu^2 r$, always directed **radially inward** ($\perp$ to $\\vec{v}$). Since direction continuously rotates, **UCM is accelerated motion with non-constant $\\vec{a}_c$**!
- **Non-Uniform Circular Motion:** Total acceleration $\\vec{a} = \\vec{a}_c + \\vec{a}_t$, with tangential component $a_t = \\dfrac{dv}{dt} = r\\alpha$ and magnitude $|\\vec{a}| = \\sqrt{a_c^2 + a_t^2}$.`,
    trap_lines: [
      'Even in Uniform Circular Motion (constant speed), velocity and centripetal acceleration vectors continuously change direction—so acceleration is NOT constant!',
      'At the highest point of an oblique projectile, velocity is NOT zero; its speed is u cosθ0 and the angle between velocity and acceleration is 90°.',
      'Horizontal range is maximum (u^2/g) at 45°, where Rmax = 4H (NOT equal to H; R = H happens at θ0 = tan^-1(4) ≈ 76°).',
      'Two complementary projection angles θ and (90° - θ) at same launch speed give EQUAL horizontal range R, NOT equal time of flight or max height.',
      'To cross a river in MINIMUM time, steer strictly perpendicular to the river current (NOT against the current!).',
      'Minimum number of unequal coplanar vectors whose resultant can be zero is 3; for non-coplanar unequal vectors, minimum is 4.',
      'If |A + B| = |A - B|, the vectors A and B are perpendicular (θ = 90°), whereas if |A + B| = |A| = |B|, θ = 120°.',
      'Linear velocity is ω × r (NOT r × ω); reversing the cross product flips the direction.',
      'If two projectiles have equal maximum height H, their times of flight MUST be equal regardless of different horizontal ranges.',
      'Work done by centripetal force in any circular motion (uniform or non-uniform) is ALWAYS zero because it acts perpendicular to instantaneous displacement.',
    ],
    revision_capsule: [
      'R = √(A^2 + B^2 + 2AB cosθ); Rmax = A + B, Rmin = |A - B|.',
      'Trajectory: y = x tanθ (1 - x/R); R tanθ = 4H.',
      'Complementary angles (θ, 90°-θ): Same R; R = 4√(H1 H2).',
      'Shortest river crossing time: tmin = d / vb (steer perpendicular to flow).',
      'Centripetal ac = v^2/r = ω^2 r (radially inward); Net a = √(ac^2 + at^2).',
      'Top of projectile: v = u cosθ0 (horizontal), KE = K0 cos^2(θ0), v ⊥ g.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220105',
    chapter_id: PHY_LAWS,
    markdown_content: `## 1. Newton's Three Laws & Impulse
- **Aristotle vs Galileo:** Aristotle wrongly claimed an external force is needed to maintain uniform motion; Galileo established the **Law of Inertia** (body resists change in state of rest or uniform motion).
- **Newton's 1st Law:** Defines **inertia** (measured by mass) and qualitatively defines force (if $\\vec{F}_{\\text{net}} = 0$, then $\\vec{a} = 0$).
- **Newton's 2nd Law:** $\\vec{F}_{\\text{net}} = \\dfrac{d\\vec{p}}{dt} = m\\vec{a}$ (for constant $m$). Note: $\\vec{F}$ at an instant determines $\\vec{a}$ **at that same instant** — no memory of earlier motion!
  - Variable-mass system (rocket propulsion): $F_{\\text{thrust}} = v_{\\text{rel}}\\left|\\dfrac{dm}{dt}\\right|$.
- **Impulse ($\\vec{J}$):** Large force acting for short duration $\\Delta t$:
  $$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\Delta\\vec{p} = m(\\vec{v}_f - \\vec{v}_i)$$
  *Area under Force–Time ($F-t$) graph equals impulse (change in momentum).*
- **Newton's 3rd Law:** $\\vec{F}_{AB} = -\\vec{F}_{BA}$. Action and reaction act simultaneously on **two different bodies** (hence they **never** cancel each other) and belong to the same nature of interaction.

---

## 2. Conservation of Momentum & Connected Bodies
- **Law of Conservation of Linear Momentum:** If $\\vec{F}_{\\text{ext}} = \\vec{0}$, $\\vec{p}_{\\text{sys}} = \\text{constant}$ (valid for recoil of gun $v_g = -m_b v_b / M_g$ and bomb explosions, even though mechanical energy changes!).
- **Equilibrium of Concurrent Forces:** $\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0}$ (Lami's Theorem: $\\dfrac{F_1}{\\sin\\alpha} = \\dfrac{F_2}{\\sin\\beta} = \\dfrac{F_3}{\\sin\\gamma}$).
- **Atwood Machine (Two masses $m_1 > m_2$ over light frictionless pulley):**
  $$a = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)g, \\qquad T = \\frac{2m_1 m_2}{m_1 + m_2}g$$
- **Apparent Weight in Lift:** Moving up/accelerating up with $a \\Rightarrow N = m(g + a)$; accelerating down $\\Rightarrow N = m(g - a)$; free fall ($a = g$) $\\Rightarrow N = 0$ (weightlessness); constant velocity $\\Rightarrow N = mg$.

---

## 3. Friction & Inclined Planes
Friction is the parallel component of electromagnetic contact force opposing **relative motion (or tendency of relative motion)** — NOT motion itself!
- **Static Friction ($f_s$):** Self-adjusting in magnitude and direction; **$0 \\le f_s \\le f_{s,\\max} = \\mu_s N$** (equals $\\mu_s N$ ONLY at the limiting verge of slipping!).
- **Kinetic Friction ($f_k$):** Constant magnitude **$f_k = \\mu_k N$** (independent of contact area and moderate speeds; **$\\mu_k < \\mu_s$**, rolling friction $\\ll f_k < f_{s,\\max}$).
- **Angle of Friction ($\\lambda$) & Angle of Repose ($\\alpha$):** $\\tan\\lambda = \\mu_s = \\tan\\alpha$. On an incline of angle $\\theta > \\alpha$, downward acceleration is **$a = g(\\sin\\theta - \\mu_k\\cos\\theta)$**.
- **Pulling vs Pushing:** Pulling a block at angle $\\theta$ reduces normal reaction ($N = mg - F\\sin\\theta$), making friction smaller than pushing ($N = mg + F\\sin\\theta$).

---

## 4. Circular Road Dynamics & Frame Corrections
- **Flat Circular Road (radius $R$):** Centripetal force provided solely by **static friction**:
  $$v_{\\max} = \\sqrt{\\mu_s R g}$$
- **Banked Circular Road (angle $\\theta$):**
  - **Optimum speed** (zero friction wear on tyres): $v_0 = \\sqrt{R g \\tan\\theta}$.
  - **Maximum safe speed (with friction):**
    $$v_{\\max} = \\sqrt{R g \\left(\\frac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}\\right)}$$
- **Pseudo Force (Non-inertial frame accelerating at $\\vec{a}_0$):** Apply $\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_0$ on every mass $m$ to restore Newton's 2nd Law.`,
    trap_lines: [
      'Static friction fs is a self-adjusting force equal to the applied force up to μs N; fs = μs N holds ONLY at the threshold of impending motion!',
      'Action and reaction forces never cancel each other because they act on TWO DIFFERENT bodies.',
      'A force vector F at instant t depends ONLY on the instantaneous acceleration at time t, not on past velocities or trajectory.',
      'Friction opposes RELATIVE sliding motion between surfaces in contact, NOT necessarily the motion of the object itself (e.g., walking/accelerating car uses forward friction!).',
      'On a level circular turn, it is STATIC friction (not kinetic friction) that provides the centripetal force up to vmax = √(μs R g).',
      'During sudden rope break or upward explosion, internal forces conserve total linear momentum EVEN THOUGH kinetic energy increases.',
      'Kinetic friction coefficient μk is slightly LESS than limiting static friction coefficient μs, and independent of macroscopic area of contact.',
      'Pulling a lawn roller requires less force than pushing it because pulling decreases normal reaction N = mg - F sinθ.',
      'At the moment a ball bounces off a wall elastically at normal incidence, Δp = 2mv (NOT zero or mv!).',
      'If a spring balance suspended from a lift reads zero, the lift is falling freely downward with acceleration a = g downward.',
    ],
    revision_capsule: [
      'Impulse J = ∫F dt = Δp = area under F-t curve.',
      'Static friction: 0 <= fs <= μs N (self-adjusting); Kinetic: fk = μk N (< fs,max).',
      'Angle of repose α = Angle of friction λ; tan α = μs.',
      'Atwood pulley: a = (m1 - m2)g / (m1 + m2); T = 2 m1 m2 g / (m1 + m2).',
      'Flat curve vmax = √(μs R g); Optimum banked speed v0 = √(R g tanθ).',
      'Rocket thrust = v_rel |dm/dt|; Lift going up: N = m(g + a).',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220106',
    chapter_id: PHY_WORK,
    markdown_content: `## 1. Work Done & Work–Energy Theorem
- **Constant Force:** $W = \\vec{F}\\cdot\\vec{d} = Fd\\cos\\theta$ ($1\\text{ J} = 10^7\\text{ erg}$). Zero when $F=0$, $d=0$, or $\\vec{F} \\perp \\vec{d}$ (e.g., centripetal force, normal force on fixed smooth surface).
- **Variable Force:** $W = \\int_{x_1}^{x_2} F(x)\\,dx =$ **algebraic area under $F-x$ curve**. *Work depends on the inertial frame of reference!*
- **Work–Energy Theorem (WET):** **Always valid** for conservative, non-conservative, constant, variable, and pseudo forces:
  $$W_{\\text{all forces}} = W_c + W_{nc} + W_{\\text{ext}} = \\Delta K = K_f - K_i$$

---

## 2. Conservative Forces, Potential Energy & Springs
- **Conservative Forces** (gravity, spring force, electrostatic): work is **path-independent**, closed-loop work $\\oint \\vec{F}\\cdot d\\vec{r} = 0$, and $F = -\\dfrac{dU}{dx}$.
  - Equilibrium at $F = -dU/dx = 0$: **Stable** ($d^2U/dx^2 > 0$, $U$ min), **Unstable** ($d^2U/dx^2 < 0$, $U$ max), **Neutral** ($d^2U/dx^2 = 0$).
- **Mechanical Energy Conservation ($E = K + U$):** Holds ONLY when non-conservative and external unbalanced forces do **zero work** ($W_{nc} = 0$).
- **Elastic Spring:** Hooke's law $F = -kx$; potential energy $U = \\dfrac{1}{2}kx^2 = \\dfrac{F^2}{2k}$.
  - Cutting a spring of length $L$ and constant $k$ into $n$ equal pieces makes each piece stiffer: **$k' = nk$** ($k \\propto 1/L$).
  - Series springs: $\\dfrac{1}{k_{\\text{eq}}} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}$; Parallel springs: $k_{\\text{eq}} = k_1 + k_2$.
- **Momentum & Kinetic Energy Relation:** $K = \\dfrac{p^2}{2m} \\Leftrightarrow p = \\sqrt{2mK}$.
  - For equal $p$, lighter body ($m\\downarrow$) has higher KE; for equal $K$, heavier body ($m\\uparrow$) has higher momentum.

---

## 3. Power & Vertical Circular Motion
- **Power:** $P_{\\text{avg}} = \\dfrac{\\Delta W}{\\Delta t}$; Instantaneous $P = \\dfrac{dW}{dt} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta$. ($1\\text{ hp} = 746\\text{ W}$; $1\\text{ kWh} = 3.6 \\times 10^6\\text{ J}$).
- **Constant Power Engine (from rest):** $P = m v \\dfrac{dv}{dt} \\Rightarrow v = \\sqrt{\\dfrac{2Pt}{m}} \\propto t^{1/2}$ and displacement $x = \\sqrt{\\dfrac{8P}{9m}}\\,t^{3/2} \\propto t^{3/2}$.
- **Vertical Circular Motion (Particle on Light String of Radius $R$):**
  - Minimum speed at **bottom** to complete full circle: **$v_L = \\sqrt{5gR}$** ($T_L = 6mg$).
  - Minimum speed at **horizontal position** ($90^\\circ$): **$v_M = \\sqrt{3gR}$** ($T_M = 3mg$).
  - Minimum speed at **topmost point**: **$v_H = \\sqrt{gR}$** ($T_H = 0$).
  - **Universal Tension Difference:** $T_{\\text{bottom}} - T_{\\text{top}} = 6mg$ for any circle completed without slacking! *(Note: for a rigid massless **rod**, minimum bottom speed is only $\\sqrt{4gR}$ because $v_{\\text{top}}$ can be $0$.)*

---

## 4. Collisions ($1$D & $2$D)
During collision, internal impulsive forces dwarf external forces $\\Rightarrow$ **Total linear momentum $\\vec{p}$ is ALWAYS conserved**.
- **Coefficient of Restitution ($e$):** $e = \\dfrac{v_2 - v_1}{u_1 - u_2}$ ($e=1$ elastic; $0<e<1$ inelastic; $e=0$ perfectly inelastic).
- **1D Elastic Collision ($e = 1$, both $\\vec{p}$ and $K$ conserved):**
  - Relative speed of separation equals relative speed of approach ($v_2 - v_1 = u_1 - u_2$).
  - If $m_1 = m_2$: bodies **exchange velocities** ($v_1 = u_2, v_2 = u_1$).
  - Heavy mass ($m_1 \\gg m_2$) hitting light target at rest: $v_1 \\approx u_1$, $v_2 \\approx 2u_1$.
  - Light mass ($m_1 \\ll m_2$) hitting heavy wall/target at rest: bounces back at same speed $v_1 \\approx -u_1$, $v_2 \\approx 0$.
- **Oblique Elastic Collision:** Equal masses with one initially at rest move at **$90^\\circ$** to each other after collision!
- **Perfectly Inelastic Collision ($e = 0$):** Bodies stick together ($v = \\dfrac{m_1u_1 + m_2u_2}{m_1 + m_2}$); maximum KE loss:
  $$\\Delta K = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(u_1 - u_2)^2$$
- **Rebounding Ball on Floor ($e$):** Height after $n$ bounces $h_n = e^{2n} h_0$; total distance before rest $= h_0\\left(\\dfrac{1 + e^2}{1 - e^2}\\right)$.`,
    trap_lines: [
      'Work-Energy Theorem (W_all = ΔK) holds universally even when non-conservative forces like friction or pseudo forces are acting.',
      'During an elastic collision, total kinetic energy is conserved ONLY BEFORE and AFTER the collision—during contact, part of KE is temporarily stored as elastic potential energy!',
      'Wait on vertical loop: minimum speed at bottom is √(5gR) for a STRING, whereas it is √(4gR) for a rigid light ROD (where top speed can be zero).',
      'Cutting a spring of constant k into n equal halves INCREASES each part’s spring constant to nk (k ∝ 1/L).',
      'Stretching two different springs with EQUAL FORCE stores more potential energy in the SOFTER spring (U = F^2/(2k)), whereas equal extension stores more in the STIFFER spring (U = 1/2 kx^2).',
      'If a particle is driven from rest by constant power P, velocity scales as t^(1/2) and displacement scales as t^(3/2)—NOT linear in t!',
      'Work done by a force depends on the frame of reference because displacement depends on the observer’s frame.',
      'Static friction CAN do positive, negative, or zero work depending on the frame (e.g., positive work on a block resting on an accelerating truck bed).',
      'In a 1D head-on elastic collision of equal masses (m1 = m2), velocities simply interchange; in 2D oblique elastic collision (one at rest), final angle between them is 90°.',
      'In a 10% increase in linear momentum, KE increases by 21% (use K ∝ p^2: 1.1^2 - 1 = 0.21, NOT 20% linear approximation!).',
    ],
    revision_capsule: [
      'W = ∫F dx = ΔK (universal); F = -dU/dx (0 at equilibrium; min U = stable).',
      'K = p^2 / (2m); Equal p -> lighter has more K; Equal K -> heavier has more p.',
      'Vertical string loop speeds: √(5gR) bottom, √(3gR) mid, √(gR) top; T_bottom - T_top = 6mg.',
      'Constant power P: v = √(2Pt/m) ∝ t^(1/2), s ∝ t^(3/2); P = F·v.',
      'Spring: k' + "'" + ' = nk when cut into n equal pieces; U = 1/2 kx^2 = F^2/(2k).',
      'Bounce height hn = e^(2n) h0; Perfectly inelastic ΔK = (1/2) [m1m2/(m1+m2)](u1 - u2)^2.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '22222222-2222-4222-8222-222222220107',
    chapter_id: PHY_ROTATION,
    markdown_content: `## 1. Centre of Mass (COM) & Motion of System
- **Position of COM:** $\\vec{r}_{\\text{cm}} = \\dfrac{\\sum m_i \\vec{r}_i}{M}$ (for 2 masses, $m_1 r_1 = m_2 r_2$ from COM — COM lies closer to the heavier mass).
- **Newton's 2nd Law for System:** $M\\vec{a}_{\\text{cm}} = \\vec{F}_{\\text{ext}}$. **Internal forces can NEVER shift the position or velocity of the COM** (e.g., fragments of an exploding projectile follow the original parabolic path at the COM until impact!).
- **Standard COM Positions:** Thin rod ($L/2$); Semicircular wire ($2R/\\pi$); Semicircular disc ($4R/(3\\pi)$); Hollow hemisphere ($R/2$); Solid hemisphere ($3R/8$); Hollow cone ($h/3$ from base); Solid cone ($h/4$ from base).

---

## 2. Torque, Angular Momentum & Equilibrium
- **Torque (Moment of Force):** $\\vec{\\tau} = \\vec{r}\\times\\vec{F} = r F \\sin\\theta\\,\\hat{n} = r_\\perp F$. Causes angular acceleration ($\\vec{\\tau} = I\\vec{\\alpha}$).
- **Angular Momentum:** $\\vec{L} = \\vec{r}\\times\\vec{p} = I\\vec{\\omega}$; fundamental law: **$\\vec{\\tau}_{\\text{ext}} = \\dfrac{d\\vec{L}}{dt}$**.
- **Conservation of Angular Momentum:** When $\\vec{\\tau}_{\\text{ext}} = 0$, $L = I\\omega = \\text{constant}$ ($I_1\\omega_1 = I_2\\omega_2$). Since $K_{\\text{rot}} = \\dfrac{L^2}{2I}$, pulling arms inward reduces $I$ and **increases rotational KE** (work is done internally by muscles).
- **Rigid Body Equilibrium:** Both translational ($\\sum \\vec{F} = \\vec{0}$) AND rotational ($\\sum \\vec{\\tau} = \\vec{0}$) equilibrium required.

---

## 3. Moment of Inertia ($I$) & Theorems
$I = \\sum m_i r_i^2 = MK^2$, where **Radius of Gyration** $K = \\sqrt{I/M}$. $I$ depends on mass distribution AND axis position/orientation.
- **Parallel Axes Theorem (ALL 1D/2D/3D bodies):** $I = I_{\\text{cm}} + Md^2$ ($I_{\\text{cm}}$ is ALWAYS minimum among parallel axes!).
- **Perpendicular Axes Theorem (ONLY planar 2D laminas):** $I_z = I_x + I_y$.

| Rigid Body | Axis Passing Through | Moment of Inertia ($I$) | $K^2/R^2$ |
|---|---|---|---|
| **Thin Circular Ring** | Centre $\\perp$ to plane / Diameter | $MR^2$ / $\\frac{1}{2}MR^2$ | $1$ |
| **Circular Disc / Solid Cylinder** | Centre $\\perp$ to plane / Diameter | $\\frac{1}{2}MR^2$ / $\\frac{1}{4}MR^2$ | $1/2$ |
| **Thin Uniform Rod ($L$)** | Centre $\\perp$ to rod / One end $\\perp$ to rod | $\\frac{1}{12}ML^2$ / $\\frac{1}{3}ML^2$ | — |
| **Hollow Sphere (Shell)** | Any diameter | $\\frac{2}{3}MR^2$ | $2/3$ |
| **Solid Sphere** | Any diameter | $\\frac{2}{5}MR^2$ | $2/5$ |

---

## 4. Pure Rolling Motion (Rolling Without Slipping)
- **Condition:** Contact point has zero instantaneous velocity relative to surface: **$v_{\\text{cm}} = \\omega R$** and **$a_{\\text{cm}} = \\alpha R$**.
  - Topmost point speed $= 2v_{\\text{cm}}$; bottommost contact point speed $= 0$; centre speed $= v_{\\text{cm}}$.
- **Total Kinetic Energy:** $K_{\\text{total}} = K_{\\text{trans}} + K_{\\text{rot}} = \\frac{1}{2}Mv_{\\text{cm}}^2\\left(1 + \\dfrac{K^2}{R^2}\\right)$.
  - Ratio $K_{\\text{rot}} / K_{\\text{total}} = \\dfrac{K^2/R^2}{1 + K^2/R^2}$ (e.g., $2/7$ for solid sphere, $1/3$ for disc, $1/2$ for ring).
- **Rolling Down an Incline (Height $h$, Angle $\\theta$, WITHOUT slipping):**
  $$v_{\\text{bottom}} = \\sqrt{\\frac{2gh}{1 + K^2/R^2}}, \\qquad a = \\frac{g\\sin\\theta}{1 + K^2/R^2}, \\qquad f_s = \\frac{mg\\sin\\theta}{1 + R^2/K^2}$$
  - **Race Winner (Fastest = Smallest $K^2/R^2$):** **Solid Sphere ($0.4$) $>$ Disc / Solid Cylinder ($0.5$) $>$ Hollow Sphere ($0.67$) $>$ Ring / Hollow Cylinder ($1.0$)** — independent of mass $M$ and radius $R$!
  - Minimum static friction needed for pure rolling: $\\mu_{\\min} = \\dfrac{\\tan\\theta}{1 + R^2/K^2}$.`,
    trap_lines: [
      'Perpendicular Axes Theorem (Iz = Ix + Iy) is valid ONLY for planar 2D laminas—NEVER apply it to 3D bodies like spheres or cylinders!',
      'Parallel Axes Theorem (I = Icm + Md^2) requires one axis to pass strictly through the CENTRE OF MASS; it cannot relate two arbitrary non-COM axes directly.',
      'During pure rolling without slipping, the bottom contact point is instantaneously at rest, so static friction does ZERO net work (mechanical energy is conserved!).',
      'On an inclined plane, acceleration of pure rolling depends ONLY on geometry ratio K^2/R^2—a small solid sphere and a giant heavy solid sphere reach the bottom at the EXACT SAME time.',
      'In pure rolling, torque equation τ = Iα is valid about a stationary point OR the Centre of Mass, NOT about an accelerating point unless pseudo torque is included.',
      'Internal forces (e.g., mid-air bomb explosion or person walking on a frictionless boat) can NEVER change the velocity or trajectory of the system’s Centre of Mass.',
      'Moment of inertia of a body about its Centre of Mass is ALWAYS the minimum among all parallel axes.',
      'When an ice skater pulls her arms inward (τ_ext = 0), angular momentum L stays constant while rotational kinetic energy Krot = L^2/(2I) INCREASES!',
      'In a semicircular disc, COM is at 4R/(3π), whereas in a semicircular wire ring it is at 2R/π; for solid hemisphere it is 3R/8 vs R/2 for hollow hemisphere.',
      'Static friction is ALWAYS required for pure rolling down an inclined plane (unless θ = 0); without friction, the body slides without rolling!',
    ],
    revision_capsule: [
      'τ = r × F = Iα = dL/dt; L = r × p = Iω.',
      'Parallel axes: I = Icm + Md^2 (all bodies); Perpendicular axes: Iz = Ix + Iy (2D planar only).',
      'Rolling speed v = √[2gh / (1 + K^2/R^2)]; Acceleration a = g sinθ / (1 + K^2/R^2).',
      'K^2/R^2 values: Solid sphere 2/5, Disc 1/2, Hollow sphere 2/3, Ring 1.',
      'Pure rolling race order: Solid Sphere > Disc > Hollow Sphere > Ring.',
      'In pure rolling, top point speed = 2vcm, centre = vcm, bottom contact = 0.',
    ],
    updated_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_11_PART1_MINDMAPS: Mindmap[] = [
  {
    id: '33333333-3333-4333-8333-333333330103',
    chapter_id: PHY_STRAIGHT,
    title: '1D Kinematics, Graphs & Free Fall',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Motion in a Straight Line"] --> B["Speed vs Velocity"]
  A --> C["Constant Acceleration (a = const)"]
  A --> D["Graphs & Calculus"]

  B --> B1["Distance >= |Displacement|"]
  B --> B2["Equal Distance: 2v1v2/(v1+v2) | Equal Time: (v1+v2)/2"]

  C --> C1["v = u + at | x = ut + 1/2 at² | v² - u² = 2ax"]
  C --> C2["Galileo Odd Numbers (u=0): 1 : 3 : 5 : 7"]
  C --> C3["Vertical Top: v = 0, a = g downward | ds ∝ u²"]

  D --> D1["x-t slope = v | v-t slope = a"]
  D --> D2["v-t area = Δx | a-t area = Δv"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330104',
    chapter_id: PHY_PLANE,
    title: 'Vectors, Projectile & Circular Motion',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Motion in a Plane"] --> B["Vector Operations"]
  A --> C["Projectile Motion (g downward)"]
  A --> D["Circular Motion"]

  B --> B1["|R| = √(A² + B² + 2AB cosθ)"]
  B --> B2["Dot (A·B = 0 if ⊥) vs Cross (A×B)"]
  B --> B3["Shortest River Time: Steer ⊥ at d/vb"]

  C --> C1["T = 2u sinθ / g | H = u² sin²θ / (2g)"]
  C --> C2["R = u² sin2θ / g (Max at 45°; Rmax = 4H)"]
  C --> C3["Top Point: v = u cosθ (⊥ to g), KE = K0 cos²θ"]

  D --> D1["UCM: Speed const, ac = v²/r = ω²r (dir varies!)"]
  D --> D2["Non-UCM: a_net = √(ac² + at²)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330105',
    chapter_id: PHY_LAWS,
    title: 'Laws of Motion, Friction & Circular Banking',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Laws of Motion"] --> B["Newton's Laws & Impulse"]
  A --> C["Friction"]
  A --> D["Circular Road Safety"]

  B --> B1["1st: Inertia | 2nd: F = dp/dt | 3rd: Different Bodies"]
  B --> B2["Impulse J = ∫F dt = Δp | Lift Up: N = m(g+a)"]
  B --> B3["Atwood: a = (m1-m2)g/(m1+m2), T = 2m1m2g/(m1+m2)"]

  C --> C1["Static: 0 <= fs <= μs N (Self-adjusting)"]
  C --> C2["Kinetic: fk = μk N (μk < μs) | tan α = μs"]

  D --> D1["Flat Curve: vmax = √(μs R g)"]
  D --> D2["Banked No Friction: v0 = √(R g tanθ)"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330106',
    chapter_id: PHY_WORK,
    title: 'Work-Energy Theorem, Vertical Loop & Collisions',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Work, Energy and Power"] --> B["WET & Potential Energy"]
  A --> C["Power & Vertical Circle"]
  A --> D["Collisions (p always conserved)"]

  B --> B1["W_all = ΔK (Always valid) | K = p² / (2m)"]
  B --> B2["Spring: U = 1/2 kx² | Cut n parts: k' = nk"]

  C --> C1["Power P = F·v | P const -> v ∝ t^0.5, x ∝ t^1.5"]
  C --> C2["String Loop: √(5gR) bottom, √(3gR) mid, √(gR) top"]

  D --> D1["Elastic (e=1): Equal m swap v | Oblique -> 90°"]
  D --> D2["Inelastic (e=0): ΔK = 1/2 μ (u1-u2)² | hn = e^(2n) h0"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
  {
    id: '33333333-3333-4333-8333-333333330107',
    chapter_id: PHY_ROTATION,
    title: 'Rotational Dynamics, Moment of Inertia & Rolling',
    type: 'mermaid',
    code_or_json: `flowchart TD
  A["Rotational Motion"] --> B["COM & Conservation"]
  A --> C["Moment of Inertia Theorems"]
  A --> D["Pure Rolling (v = ωR)"]

  B --> B1["M a_cm = F_ext (Internal F cannot shift COM)"]
  B --> B2["τ_ext = 0 -> L = Iω const | K_rot = L²/(2I)"]

  C --> C1["Parallel Axes: I = I_cm + Md² (All bodies)"]
  C --> C2["Perpendicular Axes: Iz = Ix + Iy (2D Lamina ONLY)"]
  C --> C3["Solid Sphere 2/5 MR² | Disc 1/2 MR² | Ring MR²"]

  D --> D1["a = g sinθ / (1 + K²/R²) | Top=2v, Bottom=0"]
  D --> D2["Incline Race: Solid Sphere > Disc > Hollow > Ring"]`,
    file_url: null,
    created_at: '2026-04-01T12:00:00Z',
  },
];

export const PHYSICS_11_PART1_QUESTIONS: Question[] = [
  // ================= CH 2: MOTION IN A STRAIGHT LINE (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440111',
    chapter_id: PHY_STRAIGHT,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A particle moves along the $x$-axis such that its velocity varies with time as $v(t) = 3t^2 - 6t$ (in $\\text{m/s}$). What is the acceleration of the particle at the instant when its velocity becomes zero for $t > 0$?',
    image_url: null,
    options: [
      '$6\\text{ m/s}^2$',
      '$0\\text{ m/s}^2$',
      '$12\\text{ m/s}^2$',
      '$-6\\text{ m/s}^2$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 2: Setting $v(t) = 3t(t - 2) = 0$ for $t > 0$ gives $t = 2\\text{ s}$. Instantaneous acceleration is $a(t) = \\dfrac{dv}{dt} = 6t - 6$, so at $t = 2\\text{ s}$, $a = 6(2) - 6 = 6\\text{ m/s}^2$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440112',
    chapter_id: PHY_STRAIGHT,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A vehicle travels half the distance with speed $v_1$ and the remaining half with speed $v_2$. Its average speed over the entire journey is:',
    image_url: null,
    options: [
      '$\\dfrac{v_1 + v_2}{2}$',
      '$\\dfrac{2v_1 v_2}{v_1 + v_2}$',
      '$\\dfrac{v_1 v_2}{v_1 + v_2}$',
      '$\\sqrt{v_1 v_2}$',
    ],
    correct_index: 1,
    explanation:
      'NCERT Class 11 Ch. 2: For two equal distances $s$ each, total time $t = \\frac{s}{v_1} + \\frac{s}{v_2}$. Therefore $\\langle v \\rangle = \\frac{2s}{t} = \\frac{2v_1v_2}{v_1 + v_2}$ (harmonic mean).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440113',
    chapter_id: PHY_STRAIGHT,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'The ratio of the distances travelled by a freely falling body (released from rest) in the $1^{\\text{st}}, 2^{\\text{nd}}, 3^{\\text{rd}}$, and $4^{\\text{th}}$ second of its fall is:',
    image_url: null,
    options: [
      '$1 : 4 : 9 : 16$',
      '$1 : 3 : 5 : 7$',
      '$1 : 2 : 3 : 4$',
      '$1 : 1 : 1 : 1$',
    ],
    correct_index: 1,
    explanation:
      'By **Galileo\'s Law of Odd Numbers**, for $u = 0$ and constant acceleration $g$, $S_n = \\frac{g}{2}(2n - 1)$, giving distances in consecutive equal $1\\text{ s}$ intervals in the ratio **$1 : 3 : 5 : 7$**.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440114',
    chapter_id: PHY_STRAIGHT,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'A car moving at $50\\text{ km/h}$ can be stopped by brakes after travelling a minimum distance of $6\\text{ m}$. If the same car moves at $100\\text{ km/h}$ under identical braking deceleration, the minimum stopping distance becomes:',
    image_url: null,
    options: [
      '$12\\text{ m}$',
      '$18\\text{ m}$',
      '$24\\text{ m}$',
      '$36\\text{ m}$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 11 Ch. 2: Stopping distance $d_s = \\dfrac{u^2}{2a} \\propto u^2$. Since the initial speed is doubled ($100 / 50 = 2$), the stopping distance increases by $2^2 = 4$ times: $4 \\times 6\\text{ m} = 24\\text{ m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440115',
    chapter_id: PHY_STRAIGHT,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A ball is thrown vertically downward with velocity $20\\text{ m/s}$ from the top of a tower and hits the ground after some time with velocity $80\\text{ m/s}$. Taking $g = 10\\text{ m/s}^2$, the height of the tower is:',
    image_url: null,
    options: [
      '$300\\text{ m}$',
      '$320\\text{ m}$',
      '$340\\text{ m}$',
      '$360\\text{ m}$',
    ],
    correct_index: 0,
    explanation:
      'Using $v^2 = u^2 + 2gh$ with $u = 20\\text{ m/s}$ and $v = 80\\text{ m/s}$: $h = \\dfrac{80^2 - 20^2}{2 \\times 10} = \\dfrac{6400 - 400}{20} = 300\\text{ m}$.',
    difficulty: 'easy',
  },

  // ================= CH 3: MOTION IN A PLANE (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440116',
    chapter_id: PHY_PLANE,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A bullet is fired from a gun at speed $280\\text{ m/s}$ in the direction $30^\\circ$ above the horizontal. Taking $g = 9.8\\text{ m/s}^2$ and $\\sin 30^\\circ = 0.5$, the maximum height attained by the bullet is:',
    image_url: null,
    options: [
      '$1000\\text{ m}$',
      '$2000\\text{ m}$',
      '$2800\\text{ m}$',
      '$3000\\text{ m}$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 3: $H = \\dfrac{u^2\\sin^2\\theta_0}{2g} = \\dfrac{(280)^2 (0.5)^2}{2 \\times 9.8} = \\dfrac{78400 \\times 0.25}{19.6} = 1000\\text{ m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440117',
    chapter_id: PHY_PLANE,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'A ball is projected with a velocity $10\\text{ m/s}$ at an angle of $60^\\circ$ with the vertical direction. Its speed at the highest point of its trajectory will be:',
    image_url: null,
    options: [
      'Zero',
      '$5\\text{ m/s}$',
      '$5\\sqrt{3}\\text{ m/s}$',
      '$10\\text{ m/s}$',
    ],
    correct_index: 2,
    explanation:
      'Careful NCERT trap! The angle $60^\\circ$ is measured from the **vertical**, so angle with the horizontal is $\\theta_0 = 90^\\circ - 60^\\circ = 30^\\circ$. Speed at top $= u\\cos 30^\\circ = 10 \\times \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}\\text{ m/s}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440118',
    chapter_id: PHY_PLANE,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'The speed of a swimmer in still water is $20\\text{ m/s}$. The speed of river water is $10\\text{ m/s}$ and is flowing due east. If he is standing on the south bank and wishes to cross the river along the shortest path, he should start swimming at:',
    image_url: null,
    options: [
      '$30^\\circ$ west of north',
      '$60^\\circ$ west of north',
      '$30^\\circ$ east of north',
      'Due north',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 3: For zero drift (shortest path due north), the swimmer must steer upstream (west of north) at angle $\\theta$ such that $\\sin\\theta = \\dfrac{v_r}{v_b} = \\dfrac{10}{20} = \\dfrac{1}{2} \\Rightarrow \\theta = 30^\\circ$ west of north.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440119',
    chapter_id: PHY_PLANE,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A particle moves in a circle of radius $5\\text{ cm}$ with constant speed and time period $0.2\\pi\\text{ s}$. The magnitude of acceleration of the particle is:',
    image_url: null,
    options: [
      '$5\\text{ m/s}^2$',
      '$15\\text{ m/s}^2$',
      '$25\\text{ m/s}^2$',
      '$36\\text{ m/s}^2$',
    ],
    correct_index: 0,
    explanation:
      'Centripetal acceleration $a_c = \\omega^2 r = \\left(\\dfrac{2\\pi}{T}\\right)^2 r$. Here $\\omega = \\dfrac{2\\pi}{0.2\\pi} = 10\\text{ rad/s}$ and $r = 0.05\\text{ m}$, giving $a_c = (10)^2 \\times 0.05 = 5\\text{ m/s}^2$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440120',
    chapter_id: PHY_PLANE,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'When an object is shot from the bottom of a long smooth inclined plane kept at angle $60^\\circ$ with horizontal, it can travel a distance $x_1$ along the plane. When the inclination is decreased to $30^\\circ$ and the same object is shot with the same velocity, it travels $x_2$. Then $x_1 : x_2$ is:',
    image_url: null,
    options: [
      '$1 : \\sqrt{2}$',
      '$\\sqrt{2} : 1$',
      '$1 : \\sqrt{3}$',
      '$1 : 2\\sqrt{3}$',
    ],
    correct_index: 2,
    explanation:
      'Stopping distance up a smooth incline of angle $\\theta$ is $x = \\dfrac{u^2}{2g\\sin\\theta}$. Thus $\\dfrac{x_1}{x_2} = \\dfrac{\\sin 30^\\circ}{\\sin 60^\\circ} = \\dfrac{1/2}{\\sqrt{3}/2} = 1 : \\sqrt{3}$.',
    difficulty: 'medium',
  },

  // ================= CH 4: LAWS OF MOTION (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440121',
    chapter_id: PHY_LAWS,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A horizontal force $10\\text{ N}$ is necessary to just hold a block stationary against a vertical wall. The coefficient of static friction between the block and the wall is $0.2$. The weight of the block is:',
    image_url: null,
    options: [
      '$2\\text{ N}$',
      '$20\\text{ N}$',
      '$50\\text{ N}$',
      '$100\\text{ N}$',
    ],
    correct_index: 0,
    explanation:
      'The horizontal force supplies normal reaction $N = 10\\text{ N}$. Limiting upward static friction balances weight: $W = f_{s,\\max} = \\mu_s N = 0.2 \\times 10 = 2\\text{ N}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440122',
    chapter_id: PHY_LAWS,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A football player is moving southward and suddenly turns eastward with the same speed to avoid an opponent. The force that acts on the player while turning is:',
    image_url: null,
    options: [
      'Along north-east',
      'Along south-west',
      'Along eastward',
      'Along northward',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 4: Initial velocity $\\vec{v}_i = -v\\hat{j}$ (south), final $\\vec{v}_f = +v\\hat{i}$ (east). Change in velocity $\\Delta\\vec{v} = \\vec{v}_f - \\vec{v}_i = v\\hat{i} + v\\hat{j}$, which points along **north-east**, so force $\\vec{F} \\parallel \\Delta\\vec{v}$ acts north-east.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440123',
    chapter_id: PHY_LAWS,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Two bodies of mass $4\\text{ kg}$ and $6\\text{ kg}$ are tied to the ends of a massless string passing over a frictionless pulley. The acceleration of the system in terms of acceleration due to gravity $g$ is:',
    image_url: null,
    options: [
      '$g/5$',
      '$g/2$',
      '$g/10$',
      '$g$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 4 (Atwood machine): $a = \\left(\\dfrac{m_1 - m_2}{m_1 + m_2}\\right)g = \\left(\\dfrac{6 - 4}{6 + 4}\\right)g = \\dfrac{2}{10}g = \\dfrac{g}{5}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440124',
    chapter_id: PHY_LAWS,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'Which one of the following statements is **incorrect** regarding friction?',
    image_url: null,
    options: [
      'Rolling friction is smaller than sliding friction',
      'Limiting value of static friction is directly proportional to normal reaction',
      'Frictional force opposes the relative motion',
      'Coefficient of sliding friction has dimensions of length',
    ],
    correct_index: 3,
    explanation:
      'Coefficient of friction $\\mu = f/N$ is a ratio of two forces and is **dimensionless** ($[M^0L^0T^0]$), so statement 4 is incorrect.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440125',
    chapter_id: PHY_LAWS,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A block of mass $10\\text{ kg}$ is in contact against the inner wall of a hollow cylindrical drum of radius $1\\text{ m}$. The coefficient of friction between the block and the cylinder wall is $0.1$. What is the minimum angular velocity needed for the cylinder to rotate horizontally so that the block does not fall down? ($g = 10\\text{ m/s}^2$)',
    image_url: null,
    options: [
      '$10\\text{ rad/s}$',
      '$\\sqrt{10}\\text{ rad/s}$',
      '$10\\pi\\text{ rad/s}$',
      '$100\\text{ rad/s}$',
    ],
    correct_index: 0,
    explanation:
      'Normal force provides centripetal force $N = m\\omega^2 r$. For block not to fall, limiting friction balances weight: $\\mu m\\omega^2 r \\ge mg \\Rightarrow \\omega_{\\min} = \\sqrt{\\dfrac{g}{\\mu r}} = \\sqrt{\\dfrac{10}{0.1 \\times 1}} = 10\\text{ rad/s}$.',
    difficulty: 'medium',
  },

  // ================= CH 5: WORK, ENERGY & POWER (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440126',
    chapter_id: PHY_WORK,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'A body starts from rest and moves along a straight line under the action of a machine delivering **constant power**. Which graph/relation correctly gives the distance $s$ moved by the body as a function of time $t$?',
    image_url: null,
    options: [
      '$s \\propto t^{1/2}$',
      '$s \\propto t$',
      '$s \\propto t^{3/2}$',
      '$s \\propto t^2$',
    ],
    correct_index: 2,
    explanation:
      'NCERT Class 11 Ch. 5: With constant power $P = Fv = m v\\frac{dv}{dt}$, integrating gives $v^2 = \\frac{2Pt}{m} \\Rightarrow v \\propto t^{1/2}$. Integrating again gives displacement $s = \\int v\\,dt \\propto t^{3/2}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440127',
    chapter_id: PHY_WORK,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'The potential energy of a long spring when stretched by $2\\text{ cm}$ is $U$. If the spring is stretched by $8\\text{ cm}$, the potential energy stored in it will be:',
    image_url: null,
    options: [
      '$4U$',
      '$8U$',
      '$16U$',
      '$U/4$',
    ],
    correct_index: 2,
    explanation:
      'Elastic potential energy $U = \\frac{1}{2}kx^2 \\propto x^2$. Stretching $4$ times ($8\\text{ cm} / 2\\text{ cm} = 4$) increases stored energy by $4^2 = 16$ times ($16U$).',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440128',
    chapter_id: PHY_WORK,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'A particle is released from height $S$ from the surface of the Earth. At a certain height, its kinetic energy is three times its potential energy (taking reference zero on surface). The height from the surface and speed at that instant are respectively:',
    image_url: null,
    options: [
      '$\\dfrac{S}{4},\\ \\sqrt{\\dfrac{3gS}{2}}$',
      '$\\dfrac{S}{4},\\ \\dfrac{3gS}{2}$',
      '$\\dfrac{S}{2},\\ \\sqrt{\\dfrac{3gS}{2}}$',
      '$\\dfrac{S}{4},\\ \\sqrt{3gS}$',
    ],
    correct_index: 0,
    explanation:
      'Total energy $E = mgS = K + U = 3U + U = 4U = 4mgh \\Rightarrow h = S/4$. Also $K = \\frac{1}{2}mv^2 = \\frac{3}{4}mgS \\Rightarrow v = \\sqrt{\\frac{3gS}{2}}$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440129',
    chapter_id: PHY_WORK,
    subject: 'physics',
    pyq_year: 2020,
    question_text:
      'A point mass $m$ is moved in a vertical circle of radius $r$ with the help of a string. The velocity of the mass is $\\sqrt{7gr}$ at the lowest point. What is the tension in the string at the lowest point?',
    image_url: null,
    options: [
      '$6mg$',
      '$7mg$',
      '$8mg$',
      '$mg$',
    ],
    correct_index: 2,
    explanation:
      'At the lowest point, $T - mg = \\dfrac{mv^2}{r} = \\dfrac{m(7gr)}{r} = 7mg \\Rightarrow T = 7mg + mg = 8mg$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440130',
    chapter_id: PHY_WORK,
    subject: 'physics',
    pyq_year: 2019,
    question_text:
      'A body of mass $m$ moving with speed $u$ collides head-on with an identical stationary body. If the coefficient of restitution is $e$, what is the ratio of their final velocities $v_1 : v_2$ after collision?',
    image_url: null,
    options: [
      '$\\dfrac{1 - e}{1 + e}$',
      '$\\dfrac{1 + e}{1 - e}$',
      '$\\dfrac{e}{1 + e}$',
      '$\\dfrac{1 - e}{2}$',
    ],
    correct_index: 0,
    explanation:
      'Momentum conservation: $v_1 + v_2 = u$. Definition of $e$: $v_2 - v_1 = e u$. Adding gives $v_2 = \\frac{(1+e)u}{2}$ and subtracting gives $v_1 = \\frac{(1-e)u}{2}$, so $\\dfrac{v_1}{v_2} = \\dfrac{1 - e}{1 + e}$.',
    difficulty: 'medium',
  },

  // ================= CH 6: ROTATIONAL MOTION (5 PYQs) =================
  {
    id: '44444444-4444-4444-8444-444444440131',
    chapter_id: PHY_ROTATION,
    subject: 'physics',
    pyq_year: 2024,
    question_text:
      'The ratio of the radius of gyration of a **thin uniform disc** about an axis passing through its centre and normal to its plane to the radius of gyration of a **thin uniform ring** of the same radius about its **diameter** is:',
    image_url: null,
    options: [
      '$1 : 1$',
      '$1 : \\sqrt{2}$',
      '$\\sqrt{2} : 1$',
      '$2 : 1$',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 6: Disc about central normal axis: $I_{\\text{disc}} = \\frac{1}{2}MR^2 \\Rightarrow K_1 = R/\\sqrt{2}$. Ring about diameter (via perpendicular axes): $I_{\\text{ring, dia}} = \\frac{1}{2}MR^2 \\Rightarrow K_2 = R/\\sqrt{2}$. Thus $K_1 : K_2 = 1 : 1$.',
    difficulty: 'medium',
  },
  {
    id: '44444444-4444-4444-8444-444444440132',
    chapter_id: PHY_ROTATION,
    subject: 'physics',
    pyq_year: 2023,
    question_text:
      'A uniform rod of length $200\\text{ cm}$ and mass $500\\text{ g}$ is balanced on a wedge placed at the $40\\text{ cm}$ mark. A mass of $2\\text{ kg}$ is suspended from the rod at $20\\text{ cm}$ and another unknown mass $m$ is suspended from the rod at $160\\text{ cm}$ mark. Find $m$ for equilibrium ($g = 10\\text{ m/s}^2$):',
    image_url: null,
    options: [
      '$\\dfrac{1}{2}\\text{ kg}$',
      '$\\dfrac{1}{3}\\text{ kg}$',
      '$\\dfrac{1}{6}\\text{ kg}$',
      '$\\dfrac{1}{12}\\text{ kg}$',
    ],
    correct_index: 3,
    explanation:
      'Rod COM is at $100\\text{ cm}$. Balancing torques about wedge at $40\\text{ cm}$: CCW $= 2\\text{ kg} \\times (40 - 20)\\text{ cm} = 40$; CW $= 0.5\\text{ kg} \\times (100 - 40)\\text{ cm} + m \\times (160 - 40)\\text{ cm} = 30 + 120m$. Equating gives $120m = 10 \\Rightarrow m = \\frac{1}{12}\\text{ kg}$.',
    difficulty: 'hard',
  },
  {
    id: '44444444-4444-4444-8444-444444440133',
    chapter_id: PHY_ROTATION,
    subject: 'physics',
    pyq_year: 2022,
    question_text:
      'Find the torque about the origin when a force $3\\hat{j}\\text{ N}$ acts on a particle whose position vector is $2\\hat{k}\\text{ m}$:',
    image_url: null,
    options: [
      '$6\\hat{i}\\text{ N m}$',
      '$-6\\hat{i}\\text{ N m}$',
      '$6\\hat{j}\\text{ N m}$',
      '$-6\\hat{k}\\text{ N m}$',
    ],
    correct_index: 1,
    explanation:
      'Torque $\\vec{\\tau} = \\vec{r}\\times\\vec{F} = (2\\hat{k}) \\times (3\\hat{j}) = 6(\\hat{k}\\times\\hat{j}) = -6\\hat{i}\\text{ N m}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440134',
    chapter_id: PHY_ROTATION,
    subject: 'physics',
    pyq_year: 2021,
    question_text:
      'From a circular ring of mass $M$ and radius $R$, an arc corresponding to a $90^\\circ$ sector is removed. The moment of inertia of the remaining part of the ring about an axis passing through the centre of the ring and perpendicular to the plane is $k$ times $MR^2$. Then $k$ is:',
    image_url: null,
    options: [
      '$\\dfrac{3}{4}$',
      '$\\dfrac{7}{8}$',
      '$\\dfrac{1}{4}$',
      '$\\dfrac{1}{8}$',
    ],
    correct_index: 0,
    explanation:
      'Every mass element of the remaining $\\frac{3}{4}$ ring stays at constant radial distance $R$ from the axis, so $I_{\\text{rem}} = M_{\\text{rem}} R^2 = \\left(\\dfrac{3}{4}M\\right)R^2 \\Rightarrow k = \\dfrac{3}{4}$.',
    difficulty: 'easy',
  },
  {
    id: '44444444-4444-4444-8444-444444440135',
    chapter_id: PHY_ROTATION,
    subject: 'physics',
    pyq_year: 2018,
    question_text:
      'A solid sphere, a hollow sphere, and a disc, all having the same mass and radius, are released simultaneously from rest at the top of a rough inclined plane and roll down **without slipping**. Which one reaches the bottom first?',
    image_url: null,
    options: [
      'Solid sphere',
      'Disc',
      'Hollow sphere',
      'All reach simultaneously',
    ],
    correct_index: 0,
    explanation:
      'NCERT Class 11 Ch. 6: Acceleration down incline is $a = \\dfrac{g\\sin\\theta}{1 + K^2/R^2}$. Since $K^2/R^2$ is smallest for a **solid sphere** ($2/5 = 0.4$) compared to disc ($0.5$) and hollow sphere ($2/3 \\approx 0.67$), the solid sphere has highest acceleration and finishes first.',
    difficulty: 'easy',
  },
];
