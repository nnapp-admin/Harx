import React from 'react';
import article3Image from '../assets/Article3.png';

export const SECTIONS_TOC = [
  { id: 'prologue', label: 'Prologue: The Scenario' },
  { id: 'section-1', label: '1. The Problem with Safety Apps' },
  { id: 'section-2', label: '2. Why a Physical Button Matters' },
  { id: 'section-3', label: '3. What Device Actually Contains' },
  { id: 'section-4', label: '4. Multi-Network Architecture' },
  { id: 'section-5', label: '5. What Happens When SOS Is Pressed?' },
  { id: 'section-6', label: '6. Location Is More Than "GPS"' },
  { id: 'section-7', label: '7. The Emergency Backend' },
  { id: 'section-8', label: '8. "Nearest Police Station" Fallacy' },
  { id: 'section-9', label: '9. India\'s 112 Ecosystem: Reality' },
  { id: 'section-10', label: '10. The Responder Dashboard' },
  { id: 'section-11', label: '11. Live Location Tracking' },
  { id: 'section-12', label: '12. When the Network Disappears' },
  { id: 'section-13', label: '13. Offline Emergency Mode' },
  { id: 'section-14', label: '14. Security Architecture' },
  { id: 'section-15', label: '15. Privacy & DPDP Compliance' },
  { id: 'section-16', label: '16. Preventing Surveillance Leashes' },
  { id: 'section-17', label: '17. Tamper Detection' },
  { id: 'section-18', label: '18. Engineering False Alarms' },
  { id: 'section-19', label: '19. The Economics' },
  { id: 'section-20', label: '20. India Deployment Reality' },
  { id: 'section-21', label: '21. A Serious Pilot Design' },
  { id: 'section-22', label: '22. What Device Cannot Promise' },
  { id: 'section-23', label: '23. The Bigger Idea' },
  { id: 'section-24', label: '24. The Future (Clearly Labeled)' },
  { id: 'section-25', label: '25. The Final Question' },
  { id: 'appendix', label: 'Appendix: Evidence Discipline' },
];

const BeyondThePhone = () => {
  return (
    <article className="article-body">
      {/* ── Title Header ────────────────────────────────────────── */}
      <header className="article-header">
        <div className="article-meta-top">
          <span className="article-category-badge">HARDWARE &amp; INFRASTRUCTURE · PUBLIC SAFETY</span>
          <span className="article-read-badge">~24 min read</span>
          <span className="article-date-badge">October 2026</span>
        </div>

        <h1 className="article-main-title">
          Beyond the Phone: What It Would Take to Build an Emergency Wearable Network for Women in India
        </h1>
        <p className="article-main-subtitle">
          A conceptual investigation — for founders, engineers, product leaders, investors, policymakers, and police-technology professionals.
        </p>

        <div className="article-lead-notice">
          <p>
            <em>
              A conceptual investigation of a product architecture — not a claim that such a system exists today, and not a claim that any police station in India can currently receive arbitrary third-party SOS packets. Every claim here is separated into what exists today, what can be built with existing technology, what requires government or telecom partnerships, and what is speculative.
            </em>
          </p>
        </div>
      </header>

      {/* ── Prologue: The Scenario ──────────────────────────────── */}
      <section id="prologue" className="article-section">
        <div className="section-badge badge-scenario">FICTIONAL SCENARIO — USED TO FRAME THE ENGINEERING PROBLEM</div>
        <h2>Prologue: The Scenario</h2>

        <p>
          A woman is travelling home after a late shift. It is 11:40 PM. Her phone is inside her bag — zipped, buried under a water bottle and a laptop sleeve. An auto-rickshaw has taken a turn she doesn&apos;t recognize. The driver isn&apos;t responding to her question. The street is empty.
        </p>

        <p>
          She cannot safely dig out her phone. She cannot unlock it, open an app, type a message, and make a call without being seen. She has maybe three seconds of discretion.
        </p>

        <p>
          So she presses a small physical button on the wristband she is wearing. She holds it for two seconds.
        </p>

        <p>
          Nothing dramatic happens. There is no siren, no flashing light. The band vibrates once against her wrist — a quiet confirmation that emergency mode is active.
        </p>

        <p>
          Behind the scenes, a chain of systems begins operating:
        </p>

        <ol className="article-numbered-list">
          <li><strong>Satellite positioning:</strong> The device determines its location from satellite signals.</li>
          <li><strong>Adaptive bearer selection:</strong> It selects the best available communication path — cellular, or a relay through the phone in her bag, or a nearby dedicated gateway.</li>
          <li><strong>Cryptographic transmission:</strong> It transmits a small, cryptographically signed emergency packet to a backend.</li>
          <li><strong>Jurisdiction resolution:</strong> The backend resolves her rough location to an administrative jurisdiction.</li>
          <li><strong>Contact mobilization:</strong> Her pre-registered emergency contacts receive an alert with an authenticated live location link.</li>
          <li><strong>PSAP queue insertion:</strong> If — and only if — the appropriate government integration exists, the incident appears in a police control room&apos;s queue as an authenticated, geotagged SOS event.</li>
          <li><strong>Continuous trail generation:</strong> The device begins updating its location every few seconds, building an actionable movement trail.</li>
        </ol>

        <blockquote className="article-callout">
          <p className="callout-heading">The Core Inquiry</p>
          <p>
            <strong>Could something like this actually work in India?</strong> And more importantly: <strong>what would have to exist for it to work reliably?</strong>
          </p>
        </blockquote>

        <p>
          This article is an attempt to answer those questions honestly. Let me also say upfront: <strong>the button is the easy part.</strong> Everything interesting happens behind it.
        </p>
      </section>

      {/* ── Section 1 ───────────────────────────────────────────── */}
      <section id="section-1" className="article-section">
        <div className="section-badge badge-analysis">FAILURE MODES — THE PHONE BOTTLENECK</div>
        <h2>Section 1 — The Problem with Safety Apps</h2>

        <p>
          India already has safety technology. The 112 India mobile app (with its SHOUT volunteer-alert feature) exists. bSafe, Life360-style family tracking, and the Mobile Standards Alliance of India&apos;s &ldquo;I Feel Safe&rdquo; app all exist. The Department of Telecommunications even mandated, from 2017 onwards, that phones sold in India support panic activation (pressing the power button three times on smartphones; long-pressing 5 or 9 on feature phones).
        </p>

        <p>
          And yet. Every one of these systems shares a single common dependency: <strong>a usable smartphone in the user&apos;s hand at the moment of crisis.</strong>
        </p>

        <p>
          That dependency fails in predictable, well-documented ways:
        </p>

        <ul className="article-bullet-list">
          <li>
            <strong>The phone is inaccessible:</strong> In a bag, in another room, in a purse on a bus seat. Real-world threats rarely schedule themselves around convenient phone access.
          </li>
          <li>
            <strong>The phone is locked:</strong> Unlocking requires looking, swiping, authenticating. Under stress, fine motor control and attention degrade. An attacker watching the screen immediately learns that help is being summoned.
          </li>
          <li>
            <strong>The battery is dead:</strong> A phone that spent the day running maps, video calls, and cameras is a phone that may sit at 4% battery by 11 PM — precisely when the risk window opens.
          </li>
          <li>
            <strong>The interaction is too complex:</strong> Opening an app, navigating a UI, confirming a dialog — each step represents friction. Emergencies punish friction.
          </li>
          <li>
            <strong>The call itself is risky:</strong> A voice call to 112 is audible. In many threatening situations, a woman cannot risk being heard contacting help.
          </li>
          <li>
            <strong>The phone is an immediate target:</strong> An attacker may seize, smash, or discard the phone first. A device that disappears into an attacker&apos;s pocket takes the safety system with it.
          </li>
          <li>
            <strong>Not everyone is fluent with smartphones:</strong> Elderly users, users with disabilities, and individuals with lower digital literacy face an unbearable interaction burden in panic situations.
          </li>
        </ul>

        <blockquote className="article-callout">
          <p className="callout-heading">The Architectural Takeaway</p>
          <p>
            None of this means smartphones are useless — they are the most powerful personal computers ever built, and most women in India carry one. The point is narrower and engineering-minded: <strong>the smartphone is an excellent general-purpose device and a mediocre emergency-only device.</strong> A dedicated emergency interface complements it, the same way a fire extinguisher complements a building&apos;s municipal water supply.
          </p>
        </blockquote>
      </section>

      {/* ── Section 2 ───────────────────────────────────────────── */}
      <section id="section-2" className="article-section">
        <div className="section-badge badge-concept">HUMAN FACTORS &amp; INTERFACE DESIGN</div>
        <h2>Section 2 — Why a Physical Button Matters</h2>

        <p>
          Human-factors engineering has a long literature on interaction under acute stress. The core finding, restated for physical hardware: <strong>as cognitive load rises, the set of operations a person can perform collapses toward the simplest possible motor actions.</strong>
        </p>

        <p>
          A recessed physical button with a deliberate press-and-hold gesture is about as simple as an interface gets:
        </p>

        <ul className="article-bullet-list">
          <li><strong>Tactile:</strong> It can be found and operated purely by touch, without looking, through fabric, or wearing winter gloves.</li>
          <li><strong>Fast:</strong> One gesture, two to three seconds, zero visual attention required.</li>
          <li><strong>Discreet:</strong> It produces no light and no audible sound; confirmation arrives as a localized vibration only the wearer feels.</li>
          <li><strong>Learnable under stress:</strong> &ldquo;Press and hold&rdquo; is a single chunked action, not a multi-step sequence.</li>
        </ul>

        <div className="article-notice-card">
          <h4>Calibrating the Interaction Tradeoffs</h4>
          <p>
            <strong>Activation:</strong> Press and hold for 2–3 seconds. Short enough to perform quickly; long enough that brushing against a doorframe doesn&apos;t trigger it.<br /><br />
            <strong>Confirmation:</strong> A distinct vibration pattern. Not a beep — beeps betray. Two short pulses: &ldquo;I heard you.&rdquo;<br /><br />
            <strong>Cancellation:</strong> Must be deliberate but possible — a distinct secondary gesture (e.g., hold the secondary button for five seconds within a 10-second grace window). The design goal: a panicked, fumbling user must not accidentally cancel; a user who triggered it by accident should be able to stand down without a police car arriving.
          </p>
        </div>

        <p>
          Getting this wrong in either direction is expensive. Too easy to trigger: false alarms flood the response pipeline. Too hard: the device fails its one job. This is an empirical calibration problem that can only be resolved with field data.
        </p>
      </section>

      {/* ── Section 3 ───────────────────────────────────────────── */}
      <section id="section-3" className="article-section">
        <div className="section-badge badge-capabilities">BILL OF MATERIALS &amp; EMBEDDED CONSTRAINTS</div>
        <h2>Section 3 — What the Device Actually Contains</h2>

        <p>
          Here is a realistic conceptual hardware bill of materials for a wrist-worn or pendant-style device. Nothing here is exotic; every component is an industrial commodity.
        </p>

        <figure className="article-figure-card">
          <img
            src={article3Image}
            alt="Hardware Form Factors: Smart Ring, Smart Earring, Smart Pendant or Locket, and Smart Wristband sharing common core emergency technology"
            className="article-figure-img"
            loading="lazy"
          />
          <figcaption className="article-figure-caption">
            <strong>Figure 1 — Hardware Form Factors &amp; Common Core Architecture.</strong> The same resilient emergency core (microcontroller, multi-constellation GNSS, Cellular/BLE/LoRa modules, power management, and tactile haptic feedback) can be engineered into varied physical designs — smart rings, earrings, pendants, and compact wristbands — tailored to diverse wearing styles, social discretion, and comfort preferences.
          </figcaption>
        </figure>

        <div className="indicators-grid">
          <div className="indicator-item">
            <span className="indicator-num">01</span>
            <div className="indicator-content">
              <strong>Processor (MCU)</strong>
              <p>Low-power Cortex-M microcontroller. Does not run Android; runs an RTOS or bare-metal firmware, boots in milliseconds, and spends 99.9% of its lifecycle asleep.</p>
            </div>
          </div>

          <div className="indicator-item">
            <span className="indicator-num">02</span>
            <div className="indicator-content">
              <strong>GNSS Receiver</strong>
              <p>Multi-constellation GPS + Galileo + NavIC (IRNSS). NavIC provides Standard Positioning Service (&lt;10 m accuracy over India, &lt;20 m across 1,500 km surround).</p>
            </div>
          </div>

          <div className="indicator-item">
            <span className="indicator-num">03</span>
            <div className="indicator-content">
              <strong>Cellular Modem</strong>
              <p>Standard 4G LTE Cat 1 module (fallback to 2G where available). Negotiated enterprise IoT connectivity with M2M regulatory profile compliance.</p>
            </div>
          </div>

          <div className="indicator-item">
            <span className="indicator-num">04</span>
            <div className="indicator-content">
              <strong>Bluetooth Low Energy (BLE)</strong>
              <p>For the smartphone-relay fallback path. Also handles zero-overhead provisioning, pairing, and over-the-air firmware upgrades via companion app.</p>
            </div>
          </div>

          <div className="indicator-item">
            <span className="indicator-num">05</span>
            <div className="indicator-content">
              <strong>IMU (6-Axis Accelerometer + Gyro)</strong>
              <p>Movement detection, fall detection, strap-rip detection, and aggressive deep-sleep triggering when stationary.</p>
            </div>
          </div>

          <div className="indicator-item">
            <span className="indicator-num">06</span>
            <div className="indicator-content">
              <strong>Secure Element (Hardware Root of Trust)</strong>
              <p>Per-device cryptographic keys, secure boot, signed firmware verification, and per-packet HMAC generation. Non-optional.</p>
            </div>
          </div>
        </div>

        <blockquote className="article-callout">
          <p className="callout-heading">The Sensor Honesty Requirement</p>
          <p>
            Automatic assault detection from wrist-worn inertial sensors is an unsolved research problem. Falls and seizures are difficult enough; distinguishing a violent struggle from vigorous dancing, an auto-rickshaw ride on uneven pavement, or a crowded Mumbai local train push is nearly impossible. Any &ldquo;AI detects assault&rdquo; claim should be treated as experimental and never as the primary activation mechanism. <strong>The button is the reliable interface. Sensors are supporting evidence.</strong>
          </p>
        </blockquote>

        <p>
          <strong>Battery Constraints:</strong> A safety wearable must optimize for standby time (weeks, not days) and emergency runtime (hours of continuous GNSS fixes and uplinks). A dead device sitting in a drawer because of charging friction is worse than no device, because it instills false confidence.
        </p>
      </section>

      {/* ── Section 4 ───────────────────────────────────────────── */}
      <section id="section-4" className="article-section">
        <div className="section-badge badge-framework">MULTI-BEARER NETWORK TOPOLOGY</div>
        <h2>Section 4 — The Multi-Network Architecture</h2>

        <p>
          The phrase &ldquo;works anywhere&rdquo; is marketing fiction. <strong>No device can transmit a distress signal from a location with no communication infrastructure of any kind — no cellular, no reachable gateway, no satellite visibility, no relaying phone.</strong> Any product that implies otherwise is lying to the women it claims to protect.
        </p>

        <p>
          The honest engineering objective is: <strong>multi-bearer emergency communication with graceful degradation.</strong> Design the system so that it attempts every legitimate path, in priority order, and degrades predictably.
        </p>

        <pre className="ascii-diagram-card">
{`                    ┌──────────────────────────┐
                    │        WEARABLE          │
                    │  button · GNSS · secure  │
                    │  identity · battery      │
                    └────────────┬─────────────┘
                                 │
              ┌──────────────────┼───────────────────────┐
              │                  │                       │
     ┌────────▼───────┐  ┌───────▼────────┐     ┌────────▼────────┐
     │  PATH A        │  │  PATH B        │     │  PATH C         │
     │  Cellular      │  │  BLE →         │     │  LoRa →         │
     │  (4G/NB-IoT)   │  │  smartphone →  │     │  gateway →      │
     │                │  │  cellular/Wi-Fi│     │  internet       │
     └────────┬───────┘  └───────┬────────┘     └────────┬────────┘
              │                  │                       │
              └──────────────────┼───────────────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │    EMERGENCY BACKEND     │
                    │  auth · event store ·    │
                    │  geospatial routing      │
                    └────────────┬─────────────┘
                                 │
                    ┌────────────▼─────────────┐
                    │  EMERGENCY RESPONSE      │
                    │  (contacts / ERC / PSAP) │
                    └──────────────────────────┘
              [ PATH D: satellite — future, premium, regulated ]`}
        </pre>

        <div className="ethical-question-card">
          <h4>Path A — Cellular (Primary Workhorse)</h4>
          <p>
            Wearable → 4G LTE → mobile network → internet → backend. India boasts over a billion wireless subscribers and 4G signal detectable in ~89% of villages (signal strength above −110 dBm, Ookla 1H 2025). But &ldquo;detectable signal&rdquo; is not &ldquo;continuous coverage along every highway at night,&rdquo; and a wrist-worn micro-antenna inside a vehicle performs far worse than a phone held in hand. SIM architecture is governed by DoT&apos;s M2M framework requiring registered entity ownership and restricted communication endpoints with emergency exemption.
          </p>
        </div>

        <div className="ethical-question-card">
          <h4>Path B — Smartphone Relay (Fallback)</h4>
          <p>
            Wearable → BLE → smartphone in bag → cellular/Wi-Fi → backend. Leverages connectivity the user already pays for and functions even if the wearable has no active SIM. It provides a second radio and a second battery. The failure mode is obvious: dead phone or phone separated from the user. That is why it is a fallback, not the sole design.
          </p>
        </div>

        <div className="ethical-question-card">
          <h4>Path C — LoRa / Gateway Network (Targeted Infrastructure)</h4>
          <p>
            Wearable → LoRa → nearby gateway → internet → backend. Operates in India&apos;s delicensed 865–867 MHz band (IN865-867 regional plan). A single outdoor gateway covers several square kilometers for minimal capital cost. <strong>Crucial caveat: LoRa provides zero connectivity where no gateway exists.</strong> It shines in targeted deployments: university campuses, hostels, metro/railway stations, IT parks, and police stations themselves.
          </p>
        </div>

        <div className="ethical-question-card">
          <h4>Path D — Satellite (Future, Regulated Roadmap)</h4>
          <p>
            Wearable → satellite → emergency backend. Requires IN-SPACe authorization under the Indian Space Policy 2023, DoT GMPCS licensing, and substantial antenna/power budgets. Not viable for a low-cost V1 device; belongs on the long-term premium roadmap.
          </p>
        </div>

        <div className="ethical-question-card">
          <h4>Path E — The Null Path</h4>
          <p>
            No cellular, no phone, no gateway, no sky. The device cannot transmit. A trustworthy safety device must design explicitly for this edge case rather than pretending it does not exist.
          </p>
        </div>
      </section>

      {/* ── Section 5 ───────────────────────────────────────────── */}
      <section id="section-5" className="article-section">
        <div className="section-badge badge-threat-model">TECHNICAL WALKTHROUGH &amp; TELEMETRY SPEC</div>
        <h2>Section 5 — What Happens When SOS Is Pressed?</h2>

        <p>
          An end-to-end technical timeline. Times represent illustrative engineering targets, not legal guarantees:
        </p>

        <ul className="article-numbered-list">
          <li><strong>T+0s — Activation:</strong> User holds the recessed SOS button for 2 seconds. The microcontroller wakes from deep sleep.</li>
          <li><strong>T+0.5s — Confirmation:</strong> Two distinct vibration pulses confirm the latch. Emergency state is locked in non-volatile memory.</li>
          <li><strong>T+1–10s — Location Acquisition:</strong> GNSS receiver attempts an immediate fix using assisted ephemeris data.</li>
          <li><strong>T+3–15s — Path Selection:</strong> Modem probes cellular attach → BLE relay scan → LoRa chirp. It attaches to the fastest responsive bearer.</li>
          <li><strong>T+5–20s — Transmission:</strong> A compact, authenticated payload (~120 bytes) is dispatched over the selected bearer.</li>
        </ul>

        <pre className="ascii-diagram-card">
{`┌────────────────────────────────────────────┐
│ EMERGENCY TELEMETRY PACKET                 │
├────────────────────────────────────────────┤
│ device_id        (opaque, registered ID)   │
│ event_id         (unique per activation)   │
│ timestamp        (NTP-synced, UTC)         │
│ lat, lon         (WGS84 decimal degrees)   │
│ accuracy_m       (estimated uncertainty)   │
│ battery_pct      (0-100)                   │
│ movement_state   (stationary / moving)     │
│ path_used        (cellular / ble / lora)   │
│ seq_no           (anti-replay counter)     │
│ signature        (HMAC-SHA256 over fields) │
└────────────────────────────────────────────┘`}
        </pre>

        <p>
          <strong>Privacy Architecture on the Wire:</strong> Notice what is completely absent from the packet: no names, no phone numbers, no Aadhaar numbers, and no street addresses. The backend securely maps the opaque <code>device_id</code> to verified identity and designated emergency contacts.
        </p>

        <p>
          <strong>T+10–60s — Backend Ingestion:</strong> The auth gateway verifies signatures, deduplicates multi-bearer bursts, resolves administrative jurisdiction polygons, sends SMS/WhatsApp notifications with live tracking links to contacts, and queues the event for dispatch.
        </p>
      </section>

      {/* ── Section 6 ───────────────────────────────────────────── */}
      <section id="section-6" className="article-section">
        <div className="section-badge badge-capabilities">GEOSPATIAL REALITY &amp; ACCURACY RADII</div>
        <h2>Section 6 — Location Is More Complicated Than &ldquo;GPS&rdquo;</h2>

        <p>
          &ldquo;Send location&rdquo; sounds trivial to anyone who has watched a blue dot glide across Google Maps. In mission-critical emergency hardware, it is brutally complex:
        </p>

        <ul className="article-bullet-list">
          <li>
            <strong>GNSS positioning:</strong> Requires line-of-sight to at least four satellites. In a Delhi-NCR high-rise canyon, an underground metro station, a basement parking garage, or under heavy monsoon downpours, satellite fixes degrade or fail entirely. Multipath reflections can misplace coordinates by tens of meters.
          </li>
          <li>
            <strong>Cell positioning:</strong> Cellular tower triangulation provides coarse positioning ranging from 200 meters in dense metros to several kilometers in rural districts. It is an indispensable fallback, but must always be explicitly tagged as coarse.
          </li>
          <li>
            <strong>Wi-Fi BSSID sniffing:</strong> Highly effective indoors, but requires local scanning and a crowdsourced BSSID database — feasible via the smartphone companion app, but battery-prohibitive for a bare wearable.
          </li>
        </ul>

        <blockquote className="article-callout">
          <p className="callout-heading">The Accuracy Radius Contract</p>
          <p>
            Every location report must be modeled as a decision-relevant triple: <strong>(coordinate, accuracy_radius, timestamp)</strong> — for example: <code>26.9124° N, 75.7873° E, ±35 m, 23:41:07 IST</code>. Responders arriving at a scene must know whether to search a single building entrance or an entire 300-meter perimeter. Never claim centimeter-level precision on consumer emergency hardware.
          </p>
        </blockquote>
      </section>

      {/* ── Section 7 ───────────────────────────────────────────── */}
      <section id="section-7" className="article-section">
        <div className="section-badge badge-framework">INGESTION &amp; ROUTING PIPELINE</div>
        <h2>Section 7 — The Emergency Backend</h2>

        <p>
          The backend is where hardware transforms into public safety infrastructure:
        </p>

        <pre className="ascii-diagram-card">
{`Wearable / Relay / Gateway
        │
        ▼
┌───────────────────┐   Rejects unauthenticated packets,
│ AUTH GATEWAY      │   enforces anti-replay, rate limits
└─────────┬─────────┘
          ▼
┌───────────────────┐   Creates immutable event record;
│ EVENT SERVICE     │   deduplicates multi-path packet bursts
└─────────┬─────────┘
          ▼
┌───────────────────┐   Fuses fixes, evaluates accuracy radii,
│ LOCATION SERVICE  │   tracks speed/heading, flags staleness
└─────────┬─────────┘
          ▼
┌───────────────────┐   Resolves point to administrative
│ GEOSPATIAL ENGINE │   jurisdiction polygons (state/district)
└─────────┬─────────┘
          ▼
┌───────────────────┐   Maps jurisdiction to responsible authority
│ JURISDICTION      │   and active dispatch agency
│ ENGINE            │
└─────────┬─────────┘
          ▼
┌───────────────────┐   Notifies emergency contacts via multi-channel;
│ DISPATCH LAYER    │   inserts to PSAP/ERC CAD where integrated;
│                   │   escalates unacknowledged distress alerts
└───────────────────┘`}
        </pre>

        <p>
          Each subsystem must survive adversarial operating conditions:
        </p>
        <ul className="article-bullet-list">
          <li><strong>Auth Gateway:</strong> Validates device hardware signatures before touching internal microservices, discarding forged packets.</li>
          <li><strong>Event Service:</strong> When cellular, BLE, and LoRa all fire simultaneously, deduplication ensures a single emergency incident is registered.</li>
          <li><strong>Location Service:</strong> Maintains the active movement trail and flags lost telemetry immediately when updates halt.</li>
          <li><strong>Geospatial &amp; Jurisdiction Engines:</strong> Handle complex, non-Euclidean police station and district boundaries across India&apos;s states.</li>
        </ul>
      </section>

      {/* ── Section 8 ───────────────────────────────────────────── */}
      <section id="section-8" className="article-section">
        <div className="section-badge badge-analysis">ROUTING ABSTRACTIONS &amp; INSTITUTIONAL REALITY</div>
        <h2>Section 8 — &ldquo;Nearest Police Station&rdquo; Is the Wrong Architecture</h2>

        <p>
          Almost every consumer hardware pitch deck for personal safety includes the phrase &ldquo;alerts the nearest police station.&rdquo; This phrase represents an instructive architectural error.
        </p>

        <p>
          The nearest physical building labeled &ldquo;Police Station&rdquo; might be:
        </p>
        <ul className="article-bullet-list">
          <li>Outside the correct administrative jurisdiction (jurisdictions are not Voronoi diagrams; they follow municipal and beat boundaries);</li>
          <li>An administrative outpost, forensics unit, or traffic booth with zero emergency dispatch capacity;</li>
          <li>Unstaffed or lacking field patrol vehicles during the night shift;</li>
          <li>Irrelevant when an active Highway Patrol or Emergency Response Vehicle (ERV/PRV) is cruising 2 kilometers away in the opposite direction.</li>
        </ul>

        <div className="workflow-diagram-card agent-flow">
          <code>Location → Jurisdiction → Responsible Authority → Available Field Responder</code>
        </div>

        <p>
          Policing in India is constitutionally a <strong>State subject</strong>. Dial 112 / ERSS operates state-level Emergency Response Support Centres with Computer-Aided Dispatch (CAD) routing to mobile patrol units. A wearable backend must integrate with the jurisdiction&apos;s designated dispatch system, not perform naive Euclidean proximity calculations to static brick-and-mortar buildings.
        </p>
      </section>

      {/* ── Section 9 ───────────────────────────────────────────── */}
      <section id="section-9" className="article-section">
        <div className="section-badge badge-regulatory">INDIA&apos;S 112 ECOSYSTEM: WHAT EXISTS, WHAT DOESN&apos;T</div>
        <h2>Section 9 — India&apos;s 112 Ecosystem: What Exists, What Doesn&apos;t</h2>

        <p>
          India&apos;s 112 Emergency Response Support System (ERSS) is a massive, modern undertaking funded under the Nirbhaya Fund and implemented technically by C-DAC. Understanding its exact operational surface is critical:
        </p>

        <div className="legal-jurisdiction-card">
          <h4>What Officially Exists (Public Documentation)</h4>
          <p>
            Launched nationally in January 2019, 112 integrates Police (100), Fire (101), Health (108), and Women Helpline (181). The Ministry of Home Affairs explicitly documents <strong>ten ingestion channels</strong>: Voice calls, SMS, SOS, Email, Web request, Chatbot, Media crawler, WhatsApp, and notably: <strong>IoT-based signals</strong> and <strong>External signals</strong>.
          </p>
        </div>

        <div className="legal-jurisdiction-card">
          <h4>What Is NOT Publicly Documented (The Private Gap)</h4>
          <p>
            There is currently <strong>no open, public, self-serve API</strong> allowing any commercial hardware manufacturer to inject raw SOS events directly into a State PSAP dispatch queue. While the architecture supports machine-generated signals in principle, operational integration requires formal bilateral MoUs, TEC/MTCTE device certifications, agreed security specs, and clear legal liability frameworks.
          </p>
        </div>

        <blockquote className="article-callout">
          <p className="callout-heading">The Strategic Distinction</p>
          <p>
            A private wearable ecosystem that immediately notifies <strong>trusted humans</strong> (family, friends, campus guards, corporate security desks) can be built, certified, and deployed <strong>today</strong>. Direct automated injection into state police dispatch queues requires multi-year institutional partnerships and formal state-by-state procurement. Conflating the two in marketing is irresponsible.
          </p>
        </blockquote>
      </section>

      {/* ── Section 10 ──────────────────────────────────────────── */}
      <section id="section-10" className="article-section">
        <div className="section-badge badge-defensive">CONTROL ROOM TELEMETRY &amp; OPERATOR UX</div>
        <h2>Section 10 — The Responder Dashboard</h2>

        <p>
          Whether deployed at a university security desk, a corporate campus, or an integrated police control room, an emergency dashboard must eliminate ambiguity:
        </p>

        <pre className="ascii-diagram-card">
{`┌──────────────────────────────────────────────────────┐
│ ACTIVE SOS  ·  EV-2026-10-0841-3391     [CRITICAL]   │
├──────────────────────────────────────────────────────┤
│ Activated:        23:41:07 IST (+00:14)              │
│ Device:           WD-88213 (certified, in good        │
│                   standing, battery 61%)              │
│ Location:         26.9124 N, 75.7873 E  (±35 m)      │
│ Movement:         MOVING · heading NW · 22 km/h      │
│ Trail:            ▁▂▂▃▃▃▅▅▇ (12 updates, last 8s ago)│
│ Path in use:      cellular (LTE, signal -87 dBm)     │
│ Jurisdiction:     Jaipur · [district/PSAP resolved]  │
│ Nearby units:     PRV-2214 (2.1 km) · PRV-1098       │
│                   (3.4 km)                           │
├──────────────────────────────────────────────────────┤
│ [CALL USER] [CALL CONTACT] [ACKNOWLEDGE] [DISPATCH]  │
│ [ESCALATE]  [MARK FALSE ALARM]  [OPEN TRAIL MAP]     │
├──────────────────────────────────────────────────────┤
│ Audit: every view and action is logged, timestamped, │
│ and attributable.                                    │
└──────────────────────────────────────────────────────┘`}
        </pre>

        <ul className="article-bullet-list">
          <li><strong>Acknowledgement is a first-class state:</strong> If an incoming SOS is not acknowledged within 60 seconds, the system escalates automatically across backup channels and senior supervisors.</li>
          <li><strong>Explicit staleness:</strong> If telemetry ceases, the interface displays: <em>&ldquo;Last update 3 minutes ago — possible signal loss&rdquo;</em> rather than a misleading, reassuring frozen dot.</li>
          <li><strong>Immutable operator audit trails:</strong> Every view, click, dispatch order, and false-alarm classification is permanently stamped with the operator ID and cryptographic time.</li>
        </ul>
      </section>

      {/* ── Section 11 ──────────────────────────────────────────── */}
      <section id="section-11" className="article-section">
        <div className="section-badge badge-capabilities">POWER &amp; FREQUENCY ADAPTATION</div>
        <h2>Section 11 — Live Location Tracking</h2>

        <p>
          A single GPS coordinate answers &ldquo;where was she.&rdquo; A crisis scenario demands answering <strong>&ldquo;where is she moving right now?&rdquo;</strong> The tracking firmware must adapt its cadence dynamically:
        </p>

        <div className="table-responsive-wrapper">
          <table className="article-table">
            <thead>
              <tr>
                <th>Operational Mode</th>
                <th>Update Cadence</th>
                <th>Engineering &amp; Power Rationale</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Normal (Standby)</strong></td>
                <td>Zero tracking</td>
                <td>Guarantees complete privacy and enables multi-week standby battery life.</td>
              </tr>
              <tr className="highlight-row">
                <td><strong>SOS Active (Good Signal)</strong></td>
                <td>Every 5–15 seconds</td>
                <td>Generates a high-resolution movement breadcrumb trail for responders.</td>
              </tr>
              <tr>
                <td><strong>SOS Active (Degraded Signal)</strong></td>
                <td>Opportunistic + Store</td>
                <td>Buffers fixes in local flash and burst-transmits when connection blips permit.</td>
              </tr>
              <tr>
                <td><strong>SOS Active (Critical Battery &lt;15%)</strong></td>
                <td>Every 60s + on movement</td>
                <td>Throttles modem radio to extend device survival for hours during extended tracking.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          <strong>Display Philosophy:</strong> The wearable itself never needs an LCD map screen. The phone companion app displays the visual trail to family and responders; the wearable communicates operational states exclusively through subtle haptic vibrations.
        </p>
      </section>

      {/* ── Section 12 ──────────────────────────────────────────── */}
      <section id="section-12" className="article-section">
        <div className="section-badge badge-defensive">DEGRADATION CURVES &amp; DEAD ZONES</div>
        <h2>Section 12 — What Happens If the Network Disappears?</h2>

        <p>
          This is the single section most product marketing conveniently omits. It determines whether a safety system deserves genuine human trust.
        </p>

        <div className="checklist-container">
          <div className="checklist-card">
            <span className="check-box">A</span>
            <p><strong>Scenario A — Cellular Available:</strong> Optimal operating conditions. Telemetry packets leave the device in seconds via 4G LTE.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">B</span>
            <p><strong>Scenario B — Cellular Down, Phone Nearby:</strong> BLE relay through the phone in her bag routes packets over Wi-Fi or alternate mobile carrier.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">C</span>
            <p><strong>Scenario C — No Cellular, No Phone, Gateway Nearby:</strong> LoRa chirp connects to a campus, metro, or police station gateway over 865–867 MHz band.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">D</span>
            <p><strong>Scenario D — Total Infrastructure Void (Basement, Deep Tunnel, Rural Void):</strong> No device can transmit through a physical vacuum. The device transitions into <strong>Offline Emergency Mode</strong>.</p>
          </div>
        </div>

        <p>
          In Scenario D, the device executes four strict rules:
        </p>
        <ol className="article-numbered-list">
          <li><strong>Latches state:</strong> Emergency mode cannot be cancelled except by the deliberate multi-button cancel gesture.</li>
          <li><strong>Continuous acquisition &amp; flash logging:</strong> Collects GNSS fixes, IMU anomalies, and timestamps into encrypted non-volatile storage.</li>
          <li><strong>Low-duty scanning:</strong> Cycles cellular, BLE, and LoRa radios periodically to conserve power while looking for a signal.</li>
          <li><strong>Burst flush:</strong> The instant any bearer handshake succeeds, it transmits the full accumulated movement backlog.</li>
        </ol>
      </section>

      {/* ── Section 13 ──────────────────────────────────────────── */}
      <section id="section-13" className="article-section">
        <div className="section-badge badge-concept">STORE-AND-FORWARD FORENSICS</div>
        <h2>Section 13 — Offline Mode</h2>

        <p>
          When connectivity vanishes, the device operates as a tamper-evident forensic black box:
        </p>

        <pre className="ascii-diagram-card">
{`TIMESTAMP │ LOCAL EVENT TELEMETRY LOG (STORE-AND-FORWARD)
──────────┼─────────────────────────────────────────────────────────────
23:41:07  │ SOS activated by wearer (state latched in NVRAM)
23:41:12  │ GNSS fix: 26.9124 N, 75.7873 E (±35 m)   [Stored locally]
23:41:29  │ GNSS fix: 26.9139 N, 75.7851 E (±28 m)   [Stored locally]
23:42:03  │ IMU: High-G lateral impact detected      [Stored locally]
23:44:51  │ GNSS fix: 26.9302 N, 75.7710 E (±120 m)  [Degraded fix stored]
...       │ (No network carrier found; cycling radios at 60s duty cycle)
00:07:33  │ Cellular attach succeeded! Burst transmit:
          │ 31 stored breadcrumbs flushed → Live tracking resumed`}
        </pre>

        <p>
          A ring buffer memory architecture ensures that the earliest records — establishing where and when the event initiated — are permanently locked against eviction even during prolonged storage.
        </p>
      </section>

      {/* ── Section 14 ──────────────────────────────────────────── */}
      <section id="section-14" className="article-section">
        <div className="section-badge badge-threat-model">SECURITY ARCHITECTURE &amp; ATTACK SURFACES</div>
        <h2>Section 14 — Security</h2>

        <p>
          A compromised emergency wearable system is an existential public hazard. An adversary who breaches the system could:
        </p>
        <ul className="article-bullet-list">
          <li><strong>Inject synthetic emergency floods:</strong> Orchestrating a massive denial-of-service attack against municipal police control rooms;</li>
          <li><strong>Track individuals without consent:</strong> Converting a personal safety device into weaponized stalkerware;</li>
          <li><strong>Suppress genuine distress calls:</strong> Silencing victims during real-world attacks;</li>
          <li><strong>Poison location coordinates:</strong> Dispatching responders to wrong locations.</li>
        </ul>

        <div className="article-notice-card">
          <h4>Core Cryptographic Guardrails</h4>
          <p>
            • <strong>Hardware Secure Element:</strong> Device private keys burned in silicon during factory provisioning; non-extractable.<br />
            • <strong>Signed Boot &amp; Firmware:</strong> Only firmware images signed by vendor root keys execute. Anti-rollback protection enforced.<br />
            • <strong>Anti-Replay Tokens:</strong> Monotonically increasing sequence counters and UTC timestamps defeat replay attacks.<br />
            • <strong>CERT-In Compliance:</strong> Strict adherence to CERT-In 2022 Directions — 6-hour incident disclosure, 180-day audit logging, and NTP synchronization against NIC/NPL atomic reference servers.
          </p>
        </div>
      </section>

      {/* ── Section 15 ───────────────────────────────────────────── */}
      <section id="section-15" className="article-section">
        <div className="section-badge badge-regulatory">DATA MINIMIZATION &amp; DPDP ACT COMPLIANCE</div>
        <h2>Section 15 — Privacy</h2>

        <p>
          A women&apos;s safety wearable processes the most intimate location telemetry imaginable: where an individual was, alone, at night, under duress. Privacy cannot be a secondary feature; it is an architectural pillar co-equal with the SOS button itself.
        </p>

        <p>
          <strong>Two-Mode Data Architecture:</strong>
        </p>
        <ul className="article-bullet-list">
          <li><strong>Normal Mode (99.9% of life):</strong> Collects zero continuous location. Generates zero movement logs. Telemetry radios remain powered down.</li>
          <li><strong>Emergency Mode:</strong> Collects real-time breadcrumbs exclusively while the emergency state remains active. Access is strictly scoped to authorized responders and pre-registered contacts.</li>
        </ul>

        <div className="legal-jurisdiction-card">
          <h4>The Indian Legal Framework: DPDP Act, 2023</h4>
          <p>
            The Digital Personal Data Protection Act, 2023 and the DPDP Rules (notified November 2025 with phased obligations through 2027) establish rigorous standards for data fiduciaries. Processing emergency telemetry falls under explicit statutory grounds: <strong>medical emergencies and breakdown of public order / safety</strong>. Furthermore, strict compliance demands:
            <br /><br />
            1. Uncompromising data minimization during peacetime;<br />
            2. Mandatory data breach intimation to the Data Protection Board and affected users;<br />
            3. Right to erasure: Complete automated purging of historical emergency trails once resolution periods and legal retention obligations expire.
          </p>
        </div>
      </section>

      {/* ── Section 16 ──────────────────────────────────────────── */}
      <section id="section-16" className="article-section">
        <div className="section-badge badge-normative">ETHICAL BOUNDARY: PREVENTING STALKERWARE</div>
        <h2>Section 16 — The Device Must Not Become a Surveillance Device</h2>

        <p>
          This is the ethical boundary that decides whether this product enhances personal autonomy or functions as a digital leash.
        </p>

        <p>
          In real-world social environments, the failure mode is obvious: a suspicious partner gifts the device &ldquo;for safety&rdquo; while maintaining covert tracking access. Parents monitor adult daughters. Employers track female workers&apos; personal evenings.
        </p>

        <blockquote className="article-callout">
          <p className="callout-heading">Six Architectural Countermeasures</p>
          <p>
            1. <strong>Wearer owns account registration:</strong> The hardware can only be initialized and paired by the person wearing it, under her private credentials.<br />
            2. <strong>Zero covert tracking:</strong> No &ldquo;silent monitoring&rdquo; API or background ping exists anywhere in the firmware or backend architecture.<br />
            3. <strong>Explicit consent surfaces:</strong> Emergency contacts are explicitly notified that they only receive telemetry during active emergencies.<br />
            4. <strong>Tamper-evident audit transparency:</strong> The wearer can view an unalterable log of every single human or system that ever requested or viewed her location.<br />
            5. <strong>Institutional firewalls:</strong> University or corporate bulk deployments are architecturally isolated — administrators see device battery health and active campus emergencies, never individual off-campus movements.<br />
            6. <strong>Anti-coercion design:</strong> Physical cancellation gestures are designed so a hostile actor cannot easily force a cancellation during a struggle.
          </p>
        </blockquote>
      </section>

      {/* ── Section 17 ──────────────────────────────────────────── */}
      <section id="section-17" className="article-section">
        <div className="section-badge badge-defensive">PHYSICAL ATTACK SIGNALS &amp; TELEMETRY</div>
        <h2>Section 17 — Tamper Detection</h2>

        <p>
          What happens when an assailant attempts to rip, smash, or discard the device?
        </p>

        <ul className="article-bullet-list">
          <li><strong>Strap clasp sensors:</strong> A capacitive or micro-switch clasp detects deliberate removal. If unlatched during an active SOS, it triggers an immediate &ldquo;device removed&rdquo; priority packet.</li>
          <li><strong>IMU impact signatures:</strong> Ripping a band off a wrist or smashing it generates characteristic multi-axis acceleration spikes. While false positives exist, detecting a severe impact during an active SOS immediately triggers maximum-cadence location broadcast.</li>
          <li><strong>Silence detection:</strong> If a device actively transmitting an SOS suddenly stops pinging without a formal cancellation handshake, the backend immediately alerts responders that the device went dark abruptly.</li>
        </ul>

        <p>
          Detection is probabilistic — an electronics band cannot resist physical destruction. But what the architecture guarantees is that <strong>destruction becomes a timestamped forensic event</strong> rather than a silent failure.
        </p>
      </section>

      {/* ── Section 18 ──────────────────────────────────────────── */}
      <section id="section-18" className="article-section">
        <div className="section-badge badge-framework">FALSE ALARM BUDGETING &amp; TRIAGE</div>
        <h2>Section 18 — False Alarms</h2>

        <p>
          Scale changes everything. Ten devices in a pilot produce occasional accidental triggers. One million devices produce an endless torrent of alarms. Each false alarm burns scarce public responder resources.
        </p>

        <div className="article-notice-card">
          <h4>Engineering the Accidental Activation Budget</h4>
          <p>
            • <strong>Recessed mechanical button:</strong> Requires deliberate 2–3 second continuous physical compression.<br />
            • <strong>Vibration feedback loop:</strong> Immediate haptic pulses notify the user that an activation sequence has begun.<br />
            • <strong>Grace cancellation window:</strong> 10-second period allowing easy stand-down before outbound external dispatch occurs.<br />
            • <strong>Silent smartphone confirmation:</strong> Sends an instant one-tap &ldquo;Are you safe?&rdquo; push notification to the paired phone.<br />
            • <strong>Reputation scoring:</strong> Devices with repeated verified accidental presses are prioritized for user retraining, never silently ignored.
          </p>
        </div>

        <blockquote className="article-callout">
          <p className="callout-heading">The Golden Asymmetry</p>
          <p>
            The interaction architecture must enforce a permanent asymmetry: <strong>it must be effortless to raise the alarm in panic, and merely mildly inconvenient to cancel an accidental trigger</strong> — never the reverse.
          </p>
        </blockquote>
      </section>

      {/* ── Section 19 ──────────────────────────────────────────── */}
      <section id="section-19" className="article-section">
        <div className="section-badge badge-analysis">BOM, RECURRING EXPENSES &amp; UNIT ECONOMICS</div>
        <h2>Section 19 — The Economics</h2>

        <p>
          Can this network be built at a price India will sustainably support?
        </p>

        <div className="table-responsive-wrapper">
          <table className="article-table">
            <thead>
              <tr>
                <th>Deployment Model</th>
                <th>Payer</th>
                <th>Key Advantages</th>
                <th>Primary Challenges</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Consumer Retail</strong></td>
                <td>User / Family</td>
                <td>Rapid market entry; direct user relationship.</td>
                <td>High price sensitivity; churn; ongoing customer support costs.</td>
              </tr>
              <tr className="highlight-row">
                <td><strong>Campus / Hostel Clusters</strong></td>
                <td>Universities</td>
                <td>High geographic density; LoRa gateway deployment amortizes across thousands.</td>
                <td>Limited geographic scope; annual academic procurement cycles.</td>
              </tr>
              <tr>
                <td><strong>Enterprise Safety</strong></td>
                <td>Corporates (B2B)</td>
                <td>Subsidized corporate safety budgets; night-shift duty of care mandates.</td>
                <td>Risk of corporate overreach and off-hours surveillance creep.</td>
              </tr>
              <tr>
                <td><strong>Public / State ERSS</strong></td>
                <td>State Government</td>
                <td>Enables seamless native Dial 112 PSAP integration and massive scale.</td>
                <td>Slowest procurement cycles; political volatility across states.</td>
              </tr>
              <tr>
                <td><strong>Transit Networks</strong></td>
                <td>Metro / Rail Authorities</td>
                <td>Perfect alignment with urban transit safety corridors.</td>
                <td>Complex multi-agency jurisdictional overlap.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          <strong>The Hybrid Path Forward:</strong> Consumer and institutional campus deployments must fund initial hardware iteration and operational validation, while government and transit partnerships are cultivated as a multi-year infrastructure program.
        </p>
      </section>

      {/* ── Section 20 ──────────────────────────────────────────── */}
      <section id="section-20" className="article-section">
        <div className="section-badge badge-regulatory">INDIA DEPLOYMENT REALITIES</div>
        <h2>Section 20 — India-Specific Deployment Reality</h2>

        <p>
          A safety system cannot be architected on Silicon Valley assumptions:
        </p>

        <ul className="article-bullet-list">
          <li><strong>Urban vs. Rural Asymmetry:</strong> Urban wireless teledensity exceeds 125%, while rural teledensity sits near 58.8%. The wearable matters most exactly where cellular connectivity is thinnest.</li>
          <li><strong>Geographic Extremes:</strong> From the deep valleys of the Northeast and Western Ghats to vast interstate highway stretches, hardware must endure intermittent radio coverage and extreme monsoon humidity.</li>
          <li><strong>Multilingual Support:</strong> Onboarding flows, companion interfaces, and emergency notifications must support India&apos;s 22 scheduled languages natively.</li>
          <li><strong>Erratic Power Infrastructure:</strong> Frequent blackouts necessitate multi-week battery standby life and universal magnetic USB charging.</li>
        </ul>
      </section>

      {/* ── Section 21 ──────────────────────────────────────────── */}
      <section id="section-21" className="article-section">
        <div className="section-badge badge-checklist">STAGED PILOT DESIGN &amp; EMPIRICAL EVIDENCE</div>
        <h2>Section 21 — A Serious Pilot Design</h2>

        <p>
          Not a marketing blitz, but a disciplined four-phase engineering validation program:
        </p>

        <div className="checklist-container">
          <div className="checklist-card">
            <span className="check-box">01</span>
            <p><strong>Phase 1 — Bench &amp; Field Validation (100–500 units, 1 city):</strong> Smartphone-relay (BLE) as primary path; cellular fallback verified. Measures time-to-first-fix (TTFF), packet delivery latency, and false trigger rates.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">02</span>
            <p><strong>Phase 2 — Institutional Density (1 University + Hostel Cluster):</strong> 3 LoRa gateways deployed. Integrated with campus security console. Structured timed emergency response drills with security staff.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">03</span>
            <p><strong>Phase 3 — Government Partnership Track (Parallel):</strong> Share empirical pilot data with State Police and C-DAC ERSS administrators; pursue formal TEC/MTCTE device certifications.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">04</span>
            <p><strong>Phase 4 — Evidence-Based Scale:</strong> Expansion gated entirely by hard telemetry metrics: SOS delivery reliability &gt;99.5%, false-alarm rate &lt;0.02 per device-month.</p>
          </div>
        </div>
      </section>

      {/* ── Section 22 ──────────────────────────────────────────── */}
      <section id="section-22" className="article-section">
        <div className="section-badge badge-definition">CLEAR BOUNDARIES &amp; HONEST CONSTRAINTS</div>
        <h2>Section 22 — What This Device Cannot Promise</h2>

        <p>
          Trust is built by stating limits, not concealing them. These points should be printed on the packaging:
        </p>

        <ul className="article-bullet-list">
          <li><strong>Universal connectivity:</strong> It cannot transmit where no radio communication path of any kind exists.</li>
          <li><strong>Centimetric GPS:</strong> In dense high-rise canyons or underground tunnels, accuracy degrades to 100–300 meters.</li>
          <li><strong>Guaranteed instant police arrival:</strong> Until formal state ERSS integration exists, guaranteed responders are designated personal contacts. Police arrival times depend on road traffic, staffing, and geography.</li>
          <li><strong>Automatic assault detection:</strong> Accelerometer detection is experimental; the physical button is the only reliable interface.</li>
          <li><strong>Immunity to destruction:</strong> Physical destruction silences any electronic wearable; the system can only preserve forensic breadcrumbs up to the moment of impact.</li>
        </ul>
      </section>

      {/* ── Section 23 ──────────────────────────────────────────── */}
      <section id="section-23" className="article-section">
        <div className="section-badge badge-concept">SYSTEMIC RESILIENCE BEYOND GADGETS</div>
        <h2>Section 23 — The Bigger Idea</h2>

        <p>
          India&apos;s conversation around women&apos;s safety technology continually circles back to the same predictable ideas: another mobile app, another phone setting, another software button.
        </p>

        <p>
          <strong>The phone was never the bottleneck.</strong> The bottleneck is the fragile path connecting a moment of terror to an institutional response — a path that currently runs through a screen that may be buried, locked, out of battery, or knocked away.
        </p>

        <div className="workflow-diagram-card agent-flow">
          <code>Device + Resilient Multi-Bearer Networks + Geospatial Intelligence + Secure Backend + Human Responders + Institutional CAD Integration</code>
        </div>

        <p>
          The uncomfortable reality for hardware startups: <strong>the wearable device is merely 20% of the problem, and the easiest 20%.</strong> Everything else is protocol engineering, regulatory certification, operational logistics, and institutional trust.
        </p>
      </section>

      {/* ── Section 24 ──────────────────────────────────────────── */}
      <section id="section-24" className="article-section">
        <div className="section-badge badge-capabilities">RESEARCH HORIZONS (CLEARLY LABELED)</div>
        <h2>Section 24 — The Future (Clearly Labeled as Such)</h2>

        <p>
          Research directions that show immense promise, none of which should be falsely promised in production today:
        </p>

        <ul className="article-bullet-list">
          <li><strong>AI-Assisted Dispatch Triage:</strong> Contextual prioritization of incoming queues based on speed vectors, battery drainage, and environmental noise. Plausible as decision-support tooling for call-takers.</li>
          <li><strong>Multi-Sensor Location Fusion:</strong> Combining GNSS, cellular timing advance, Wi-Fi BSSID beacons, and pedestrian dead-reckoning from IMUs to sustain accurate trails through deep subway tunnels.</li>
          <li><strong>Predictive Bearer Switching:</strong> Local on-device caches of known coverage blackspots pre-positioning the radio to alternate frequencies before signals drop.</li>
          <li><strong>Direct-to-Cell Satellite Fallback:</strong> Leveraging evolving LEO satellite constellations once regulatory GMPCS approvals mature in India.</li>
          <li><strong>Emergency Mesh Relaying:</strong> Short-range BLE/LoRa peer-to-peer relaying between proximate wearables in dense crowds.</li>
        </ul>
      </section>

      {/* ── Section 25 ──────────────────────────────────────────── */}
      <section id="section-25" className="article-section">
        <div className="section-badge badge-conclusion">THE LAST INTERFACE IN PUBLIC SAFETY</div>
        <h2>Section 25 — The Final Question</h2>

        <p>
          Strip away the hardware schematics and the software pipelines, and the problem reduces to a single question:
        </p>

        <div className="article-final-callout">
          <p className="final-question-label">THE FOUNDATIONAL CHALLENGE</p>
          <p className="final-question-text">
            What would India&apos;s public safety infrastructure look like if emergency devices were designed as native elements of the emergency network itself — rather than isolated consumer gadgets hoping to be noticed by it?
          </p>
        </div>

        <p>
          India has already achieved the most difficult infrastructural task: building Dial 112 into a unified nationwide emergency dispatch backbone across all states. The remaining gap is the final interface: <strong>the connection between a frightened human hand and that public system.</strong>
        </p>

        <p>
          Closing that gap requires far less technical novelty than institutional persistence: certification dossiers, state police MoUs, localized LoRa gateways, privacy-preserving telemetry architectures, and honest engineering that promises measurable degradation curves instead of miracles.
        </p>

        <blockquote className="article-callout">
          <p className="callout-heading">Closing Thought</p>
          <p>
            The button is the easy part. The path behind the button is the work. And that work is worth doing in the open, with the institutions that already exist, at the rigorous pace that empirical evidence demands.
          </p>
        </blockquote>
      </section>

      {/* ── Appendix: Evidence Discipline ───────────────────────── */}
      <section id="appendix" className="article-section">
        <div className="section-badge badge-sources">EMPIRICAL CLAIMS AUDIT</div>
        <h2>Appendix — Summary of Evidence Discipline</h2>

        <div className="table-responsive-wrapper">
          <table className="article-table complex-table">
            <thead>
              <tr>
                <th>Specific Claim Category</th>
                <th>Verifiable Status in This Investigation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>112 / ERSS exists nationwide, multi-channel including IoT signals</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (Ministry of Home Affairs / C-DAC)</td>
              </tr>
              <tr>
                <td>Private wearable can push SOS into police PSAPs via open API today</td>
                <td><strong style={{ color: '#f59e0b' }}>Not Documented</strong> — Requires bilateral MoUs &amp; certification</td>
              </tr>
              <tr>
                <td>NB-IoT deployed (Jio/Airtel); LTE-M coverage very limited in India</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (Operator filings &amp; telecom industry reports)</td>
              </tr>
              <tr>
                <td>4G signal detected in ~89% of villages; urban/rural teledensity gap</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (TRAI &amp; Ookla 2025 reports)</td>
              </tr>
              <tr>
                <td>LoRa operates in delicensed 865–867 MHz; zero coverage without local gateways</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (WPC delicensing orders; LoRa Alliance IN865)</td>
              </tr>
              <tr>
                <td>NavIC (IRNSS) Standard Positioning Service accuracy ≤10 m</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (ISRO technical specifications)</td>
              </tr>
              <tr>
                <td>MTCTE certification mandatory for GPS tracking &amp; IoT devices</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (Telecommunication Engineering Centre / TEC)</td>
              </tr>
              <tr>
                <td>M2M SIMs: Entity-issued, restricted endpoints, emergency exemption</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (Department of Telecommunications guidelines)</td>
              </tr>
              <tr>
                <td>DPDP Act 2023 &amp; Rules (Nov 2025), phased enforcement to 2027</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (MeitY gazette notifications)</td>
              </tr>
              <tr>
                <td>CERT-In Directions: 6-hour reporting, 180-day domestic log retention</td>
                <td><strong style={{ color: '#22c55e' }}>Documented</strong> (CERT-In Cyber Security Directions 2022)</td>
              </tr>
              <tr>
                <td>Satellite emergency SOS services in India</td>
                <td><strong style={{ color: '#f59e0b' }}>Regulated / Pending</strong> (IN-SPACe &amp; GMPCS licensing)</td>
              </tr>
              <tr>
                <td>Automatic IMU sensor assault detection from the wrist</td>
                <td><strong style={{ color: '#ef4444' }}>Experimental</strong> — Not promised or relied upon</td>
              </tr>
              <tr>
                <td>Precise police response times and mass production hardware costs</td>
                <td><strong style={{ color: '#64748b' }}>Stated as Unknowns</strong> — Not fabricated</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="article-lead-notice" style={{ marginTop: '2.5rem' }}>
          <p>
            <em>
              This is a conceptual architecture article. It describes no shipping product, no existing government partnership, and no claimed integration with emergency services. All scenarios are illustrative. All institutional requirements should be verified with the relevant authorities before any deployment decision.
            </em>
          </p>
        </div>
      </section>
    </article>
  );
};

export default BeyondThePhone;
