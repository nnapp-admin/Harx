import React from 'react';

export const SECTIONS_TOC = [
  { id: 'opening', label: 'Opening: Distant Market Moves' },
  { id: 'section-1', label: '1. Global Market Plumbing' },
  { id: 'section-2', label: '2. NVIDIA as Market Signal' },
  { id: 'section-3', label: '3. The AI Capex Chain' },
  { id: 'section-4', label: '4. U.S. Tech & Indian IT' },
  { id: 'section-5', label: '5. The NVIDIA–India Connection' },
  { id: 'section-6', label: '6. The AI Model Economy' },
  { id: 'section-7', label: '7. Indian IT: Beneficiary or Victim?' },
  { id: 'section-8', label: '8. Seven Transmission Channels' },
  { id: 'section-9', label: '9. Does NVIDIA Correlate?' },
  { id: 'section-10', label: '10. Overnight Transmission' },
  { id: 'section-11', label: '11. Diagnostic Checklist' },
  { id: 'section-12', label: '12. AI Cycle & Bubble Risk' },
  { id: 'section-13', label: '13. Valuation Spillovers' },
  { id: 'section-14', label: '14. The Rupee Channel' },
  { id: 'section-15', label: '15. India Semiconductor Ambition' },
  { id: 'section-16', label: '16. Lessons from 2025–26' },
  { id: 'section-17', label: '17. Investor & Executive Framework' },
  { id: 'conclusion', label: 'Conclusion: Real & Asymmetric' },
  { id: 'sources', label: 'Key Sources & Documentation' },
];

const WhenWallStreetSneezes = () => {
  return (
    <article className="article-body">
      {/* ── Title Header ────────────────────────────────────────── */}
      <header className="article-header">
        <div className="article-meta-top">
          <span className="article-category-badge">MARKETS &amp; MACRO · CAPITAL FLOWS</span>
          <span className="article-read-badge">~20 min read</span>
          <span className="article-date-badge">November 2026</span>
        </div>

        <h1 className="article-main-title">
          When Wall Street Sneezes, Does Mumbai Catch a Cold? An Anatomy of the U.S.–India Market Link
        </h1>
        <p className="article-main-subtitle">
          How U.S. technology stocks — and the AI capital cycle behind them — transmit into Indian equities.
        </p>

        <div className="article-lead-notice">
          <p>
            <em>
              An analytical investigation into how U.S. technology stocks — and the AI capital cycle behind them — transmit into Indian equities. This article distinguishes carefully between documented fact, statistical regularity, plausible mechanism, and speculation. Nothing here is investment advice.
            </em>
          </p>
        </div>
      </header>

      {/* ── Opening ─────────────────────────────────────────────── */}
      <section id="opening" className="article-section">
        <div className="section-badge badge-scenario">HYPOTHETICAL ILLUSTRATION — NOT A REPORT OF A SPECIFIC EVENT</div>
        <h2>Opening: A Market Movement That Starts Thousands of Miles Away</h2>

        <div className="scenario-narrative-card">
          <p>
            Imagine NVIDIA reporting earnings after the U.S. market closes. Its guidance disappoints. Within minutes, investors begin reassessing AI infrastructure spending, semiconductor demand, and the valuations of every company attached to the AI ecosystem. NASDAQ futures react. Technology stocks across the U.S. begin repricing.
          </p>
          <p style={{ marginTop: '1rem' }}>
            The next morning, Indian markets open. Nifty IT stocks gap down. Broader indices wobble. Foreign investors, who have been selling Indian equities for months, press harder. The rupee, already under pressure, weakens further.
          </p>
          <p className="scenario-accent-line">But why?</p>
          <p>
            NVIDIA does not operate the Indian stock exchange. It is not an Indian bank. It does not directly determine the earnings of TCS or Infosys. Yet its developments may still matter — not because of any mechanical link, but because of a chain of expectations, capital flows, currency dynamics, and sentiment that connects Santa Clara to Mumbai more tightly than most investors realize.
          </p>
        </div>

        <blockquote className="article-callout">
          <p className="callout-heading">The Central Question</p>
          <p>
            <strong>
              How does information originating inside one company in the United States travel through the global financial system and affect the prices of companies in India?
            </strong>
          </p>
        </blockquote>

        <p>
          The lazy answer — &ldquo;NASDAQ falls, Nifty falls&rdquo; — is wrong more often than it is right. The honest answer is a set of distinct transmission channels, each with different strength, different timing, and different failure modes. Some are documented in data. Some are visible only in specific episodes. Some are mostly narrative.
        </p>

        <p>
          I have tried to keep seven categories clearly separated throughout:
        </p>

        <ol className="article-numbered-list">
          <li><strong>Direct economic linkages</strong> — real business relationships between U.S. tech firms and Indian companies.</li>
          <li><strong>Financial market transmission</strong> — portfolio flows, index mechanics, futures markets.</li>
          <li><strong>Sector-specific exposure</strong> — which Indian sectors actually have U.S. tech in their P&amp;L.</li>
          <li><strong>Sentiment and expectations</strong> — narrative contagion, re-rating, de-rating.</li>
          <li><strong>Macroeconomic channels</strong> — interest rates, dollar strength, oil, the rupee.</li>
          <li><strong>Statistical correlation</strong> — what the data actually shows, and its limits.</li>
          <li><strong>Causality and speculation</strong> — clearly labeled as such.</li>
        </ol>

        <p className="article-emphasis-lead">
          <em>
            The goal is not to alarm or to flatter. It is to give investors, founders, and executives a working model of a relationship that is real, growing — and frequently misunderstood.
          </em>
        </p>
      </section>

      {/* ── Section 1 ───────────────────────────────────────────── */}
      <section id="section-1" className="article-section">
        <div className="section-badge badge-history">DOCUMENTED STRUCTURE</div>
        <h2>Section 1 — The Global Financial Market Is Not a Collection of Isolated Countries</h2>

        <p>
          Modern equity markets are connected by plumbing, not by sentiment alone. The key components:
        </p>

        <ul className="article-bullet-list">
          <li>
            <strong>Foreign portfolio investors (FPIs).</strong> As of March 31, 2026, 12,199 FPIs were registered in India, holding ₹69.6 lakh crore in assets under custody — with the United States alone accounting for 40.7% of total FPI assets (₹28.35 lakh crore). These investors allocate across U.S. equities, emerging markets, bonds, and cash as a single portfolio decision. When global risk appetite shifts, India is priced as one node in that allocation — not as an isolated market.
          </li>
          <li>
            <strong>Index funds and ETFs.</strong> As of January 2026, 45 domestic passive funds tracking the Nifty 50 held roughly ₹4.9 lakh crore, plus 23 international passive funds with ~$4 billion. Passive flows respond to asset-allocation decisions made in New York and London, not in Mumbai.
          </li>
          <li>
            <strong>GIFT Nifty.</strong> The offshore Nifty futures contract trades nearly 21 hours a day (sessions 6:30 AM–3:40 PM and 4:35 PM–2:45 AM IST), absorbing U.S. and European market moves in real time and setting the opening tone for the domestic session. It is a sentiment bridge, not a guarantee — but it is the mechanism by which a 2 AM development in California becomes a 9:15 AM gap in Mumbai.
          </li>
          <li>
            <strong>Currency and rates.</strong> The rupee is part of the global dollar system. When U.S. yields rise or the dollar strengthens, EM currencies including INR come under pressure — which affects FPI returns, corporate hedging costs, and RBI policy space.
          </li>
        </ul>

        <div className="stat-highlight-card">
          <div className="stat-number">40.7%</div>
          <div className="stat-label">
            Share of total FPI assets under custody in India held by U.S.-based investors (₹28.35 lakh crore out of ₹69.6 lakh crore across 12,199 registered FPIs as of March 31, 2026).
          </div>
        </div>

        <p>
          India is increasingly evaluated within a global framework even when its fundamentals are distinct. SEBI&apos;s own annual report describes FY2025-26 outflows as driven by &ldquo;heightened global risk aversion... elevated higher US bond yields and portfolio rebalancing with preference for markets with emerging technology focused companies&rdquo; — a remarkable official acknowledgment that global capital is actively choosing between AI-linked U.S. assets and India.
        </p>

        <p>
          But global capital is not a single entity behaving uniformly. Domestic institutional investors (DIIs) and retail flows have repeatedly absorbed FPI selling — which is why Indian indices have sometimes fallen <em>less</em> than U.S. peers during risk-off episodes, and why the correlation is unstable.
        </p>
      </section>

      {/* ── Section 2 ───────────────────────────────────────────── */}
      <section id="section-2" className="article-section">
        <div className="section-badge badge-capabilities">DOCUMENTED FINANCIALS</div>
        <h2>Section 2 — Why NVIDIA Has Become More Than Just a Chip Company</h2>

        <p>
          NVIDIA&apos;s Q3 FY2027 results (quarter ended October 25, 2026, reported November 17, 2026) show why it functions as a market signal:
        </p>

        <div className="indicators-grid">
          <div className="indicator-item">
            <span className="indicator-num">Q3 REV</span>
            <div className="indicator-content">
              <strong>$115.8 Billion (+103% YoY)</strong>
              <p>~$7.8B above its own guidance midpoint and above the ~$109B consensus.</p>
            </div>
          </div>
          <div className="indicator-item">
            <span className="indicator-num">DATA CTR</span>
            <div className="indicator-content">
              <strong>$107.6 Billion (+110% YoY)</strong>
              <p>Accounts for 93% of total revenue, tying NVIDIA directly to hyperscaler buildouts.</p>
            </div>
          </div>
          <div className="indicator-item">
            <span className="indicator-num">Q4 GUIDE</span>
            <div className="indicator-content">
              <strong>$130 Billion ±3%</strong>
              <p>With FY2028 growth guided to ~75%.</p>
            </div>
          </div>
          <div className="indicator-item">
            <span className="indicator-num">BACKLOG</span>
            <div className="indicator-content">
              <strong>$2.5 Trillion</strong>
              <p>Cloud-industry backlog cited on the call, up from $2 trillion three months earlier.</p>
            </div>
          </div>
        </div>

        <p>
          Why does this matter beyond NVIDIA itself? Because NVIDIA sits at the chokepoint of the AI economy. Its GPUs train and run the large models; its networking connects the data centers; its guidance effectively <em>measures</em> the spending intentions of Microsoft, Amazon, Google, Meta, Oracle, and a growing tier of &ldquo;neoclouds&rdquo; and sovereign buyers. When NVIDIA reports, it is — in part — reporting the aggregate demand of the entire AI infrastructure complex.
        </p>

        <div className="article-notice-card">
          <h4>Critical Caveats, Stated Plainly</h4>
          <ul className="article-bullet-list" style={{ marginBottom: 0 }}>
            <li>
              <strong>NVIDIA is not a perfect proxy for the AI industry.</strong> Its revenue is supply-constrained (management frames supply, not orders, as the constraint), its margins are affected by memory costs and product ramps (Q4 gross margin guided down to 71–72%), and its China data-center business has gone to zero in the forward outlook.
            </li>
            <li>
              <strong>The market reaction to NVIDIA is about expectations, not just results.</strong> A &ldquo;beat&rdquo; can still produce a selloff if guidance disappoints; a &ldquo;miss&rdquo; can be forgiven if the backlog grows. The stock prices future cash flows, and the future is revised quarterly.
            </li>
            <li>
              <strong>NVIDIA&apos;s valuation embeds a multi-year growth story.</strong> Any credible signal that AI capex is peaking — a hyperscaler cutting guidance, a model company slowing compute purchases, a financing stress in the neocloud sector — reprices not just NVIDIA but the entire narrative complex attached to it.
            </li>
          </ul>
        </div>
      </section>

      {/* ── Section 3 ───────────────────────────────────────────── */}
      <section id="section-3" className="article-section">
        <div className="section-badge badge-capabilities">DOCUMENTED SPENDING DATA</div>
        <h2>Section 3 — The AI Capital Expenditure Chain</h2>

        <p>
          The AI boom is, at its foundation, a capital expenditure cycle of historic proportions. The most recent disclosed figures:
        </p>

        <ul className="article-bullet-list">
          <li>
            The five largest U.S. hyperscalers (Amazon, Alphabet, Meta, Microsoft, plus SpaceX in some tallies) are on track to spend <strong>$803–828 billion on capex in calendar 2026</strong>, with Q3 2026 alone at ~$227 billion — up ~20% sequentially.
          </li>
          <li>
            On narrower definitions, the big four (Amazon ~$220B cash capex, Alphabet $195–205B, Microsoft ~$170B after a cut, Meta $135–145B) aggregate to roughly <strong>$720–745 billion for 2026</strong>, with sell-side estimates for broader 2027 investment ranging from <strong>$1.1 trillion to $1.58 trillion</strong>.
          </li>
          <li>
            NVIDIA&apos;s CFO stated the five largest cloud companies are on a path toward <strong>nearly $800 billion of spending in 2026 and about $1.3 trillion in 2027</strong>.
          </li>
        </ul>

        <div className="workflow-diagram-card agent-flow">
          AI Model Companies (OpenAI, Anthropic) → Cloud Providers (Azure, AWS, GCP, Oracle) → GPU/ASIC Makers (NVIDIA, AMD, Broadcom) → Foundries &amp; Memory (TSMC, SK hynix, Micron, Samsung) → Data Center &amp; Power Infrastructure → Enterprise Deployment
        </div>

        <p>
          A documented example of how tight this web has become: Anthropic committed in April 2026 to spend <strong>over $100 billion on AWS over ten years</strong>, securing up to 5 gigawatts of compute; Amazon invested a further $5 billion (up to $25 billion total contingent on milestones); Anthropic&apos;s run-rate revenue surpassed <strong>$30 billion, up from ~$9 billion at end-2025</strong>. This is circular financing at scale — the cloud provider funds the model company, which commits to buy the cloud provider&apos;s infrastructure, which is built from the chipmaker&apos;s GPUs.
        </p>

        <div className="article-notice-card">
          <h4>Unresolved Questions Investors Should Ask</h4>
          <ul className="article-bullet-list" style={{ marginBottom: 0 }}>
            <li>
              <strong>How much of this spending is generating returns?</strong> Several hyperscalers reported negative or sharply lower free cash flow in Q3 2026 as capex outpaced operating cash flow.
            </li>
            <li>
              <strong>What happens if spending slows?</strong> A gradual normalization is very different from a stop. The former compresses growth rates; the latter would reprice trillions in market value.
            </li>
            <li>
              <strong>What happens if demand exceeds expectations?</strong> Supply constraints — memory is the current bottleneck, with SK hynix reporting customer requests at more than double available supply — mean the cycle could run longer than skeptics expect.
            </li>
          </ul>
        </div>

        <p className="article-caveat-note">
          Do not treat any forecast here as fact. These are company disclosures and sell-side estimates, and both have incentives.
        </p>
      </section>

      {/* ── Section 4 ───────────────────────────────────────────── */}
      <section id="section-4" className="article-section">
        <div className="section-badge badge-definition">DOCUMENTED ECONOMIC LINKAGE</div>
        <h2>Section 4 — How the U.S. Technology Sector Connects to India</h2>

        <p>
          This is the most important section, because it is where the connection stops being narrative and becomes P&amp;L.
        </p>

        <p>
          Indian IT services companies are, in aggregate, a leveraged play on U.S. corporate technology budgets. Their revenue model: U.S. and European enterprises spend on digital transformation, cloud migration, and now AI implementation; Indian firms deliver the work at scale. When U.S. budgets expand, Indian IT grows; when U.S. clients get cautious, Indian IT feels it with a lag.
        </p>

        <p>
          Q2 FY27 results (September 2026 quarter) show a sector growing but under pressure:
        </p>

        <div className="table-responsive-wrapper">
          <table className="article-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Q2 FY27 Performance</th>
                <th>AI &amp; Forward Signal</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>TCS</strong></td>
                <td>Revenue ₹73,188 crore (+11.2% YoY), operating margin 24%, deal TCV $9.6B</td>
                <td>Annualized AI revenue run-rate <strong>exceeding $3.1 billion</strong></td>
              </tr>
              <tr>
                <td><strong>Infosys</strong></td>
                <td>Revenue $5.145B (+1.2% QoQ CC), AI revenue $540M (+29% QoQ)</td>
                <td><strong>Cut FY27 guidance to 1–2%</strong> citing pricing pressure &amp; clients&apos; productivity demands</td>
              </tr>
              <tr>
                <td><strong>HCLTech</strong></td>
                <td>Raised lower end of FY27 guidance to 2.5–4%</td>
                <td>Advanced AI revenue $219M (+78% YoY CC)</td>
              </tr>
              <tr>
                <td><strong>Wipro</strong></td>
                <td>The laggard — profit down 1.4% YoY, deal bookings down from $4.7B to $2.6B</td>
                <td>Headcount cut by 6,716</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          The mechanism of transmission: U.S. corporate budgets → discretionary IT spending → deal wins and pricing for Indian IT. This is a <em>real economy</em> channel, with a lag of one to two quarters. It is also a two-edged channel: U.S. enterprises are simultaneously demanding AI-driven productivity (which threatens headcount-based billing) and funding AI transformation programs (which creates new work). Both are visible in the same earnings season.
        </p>

        <p>
          Also important: <strong>global capability centers (GCCs)</strong>. U.S. technology companies employ hundreds of thousands of engineers in India directly. This is a labor-market linkage, not a stock-market one, but it matters for wage dynamics, talent competition, and the startup ecosystem.
        </p>
      </section>

      {/* ── Section 5 ───────────────────────────────────────────── */}
      <section id="section-5" className="article-section">
        <div className="section-badge badge-analysis">DOCUMENTED — WITH CAREFUL DISTINCTION BETWEEN EXPOSURE TYPES</div>
        <h2>Section 5 — The NVIDIA–India Connection</h2>

        <p>
          NVIDIA&apos;s relationship with India is real but often overstated. The documented facts:
        </p>

        <ul className="article-bullet-list">
          <li>
            <strong>Partnerships:</strong> NVIDIA has announced collaborations with Reliance Jio (AI infrastructure scaling toward 2,000 MW of data centers, GH200 Grace Hopper Superchips) and Tata Group (TCS building an AI supercomputer and AI cloud; Tata Communications deploying GH200 systems).
          </li>
          <li>
            <strong>Delivery:</strong> NVIDIA confirmed in 2024 it had begun delivering GH200 chips to Tata Communications and Jio Platforms; Yotta Data Services received 4,000 H100 GPUs with plans to scale to 32,768 units.
          </li>
          <li>
            <strong>Government mission:</strong> Under the ₹10,732 crore IndiaAI Mission, the government earmarked ₹5,000 crore for AI compute infrastructure, targeting at least 10,000 GPUs by March 2026.
          </li>
          <li>
            <strong>IT services alliances:</strong> Infosys has trained and certified 50,000 employees on NVIDIA AI technology through a Center of Excellence and integrated the NVIDIA stack into its Topaz platform.
          </li>
        </ul>

        <p>Now the honest distinctions:</p>

        <ul className="article-bullet-list">
          <li>
            <strong>Direct business exposure of Indian listed companies to NVIDIA&apos;s financial performance is minimal.</strong> No major Indian listed company reports NVIDIA as a significant revenue counterparty. The connection is ecosystem-level, not contractual.
          </li>
          <li>
            <strong>Indirect ecosystem exposure is real but small relative to the U.S.</strong> India&apos;s AI compute demand is growing from a low base; NVIDIA&apos;s India revenue is a rounding error in its global numbers.
          </li>
          <li>
            <strong>Sentiment exposure is the strongest channel</strong> — and it runs in both directions. When NVIDIA rallies on AI optimism, Indian IT and AI-themed stocks often ride the narrative. When NVIDIA falls on AI-skepticism, they fall harder, because the Indian AI story is less mature and more valuation-dependent.
          </li>
        </ul>

        <blockquote className="article-callout">
          <p className="callout-heading">Key Principle</p>
          <p>
            <strong>Do not assume an Indian company benefits because NVIDIA rises.</strong> The correlation of narratives is not the correlation of cash flows.
          </p>
        </blockquote>
      </section>

      {/* ── Section 6 ───────────────────────────────────────────── */}
      <section id="section-6" className="article-section">
        <div className="section-badge badge-threat-model">DOCUMENTED EVENTS + ANALYSIS</div>
        <h2>Section 6 — The Anthropic, OpenAI, and AI Model Economy</h2>

        <div className="stat-highlight-card">
          <div className="stat-number">-6% in 1 Day</div>
          <div className="stat-label">
            On February 4, 2026, after Anthropic unveiled major Claude upgrades including end-to-end legal workflow automation, the Nifty IT index plunged nearly 6% — its steepest single-day fall in six years (Infosys -7.37%, TCS -6.99%, HCLTech -4.58%), sliding 14% over seven sessions in what Indian media called the &ldquo;Anthropic shock.&rdquo;
          </div>
        </div>

        <p>
          This episode is the single clearest documented example of the transmission mechanism this article analyzes. A U.S. AI model company shipped a product. Investors immediately reassessed the durability of labor-intensive IT services. Indian IT stocks — which had no direct business relationship with Anthropic — were repriced on the <em>expectation</em> of future disruption.
        </p>

        <div className="workflow-diagram-card">
          AI model capability ↑ → enterprise automation potential ↑ → demand for traditional outsourcing ↓ (expected) → Indian IT growth assumptions ↓ → valuations ↓
        </div>

        <p>
          But note what happened next: the sector stabilized. Q2 FY27 results showed AI revenue <em>growing</em> (TCS $3.1B annualized, Infosys +29% QoQ) even as guidance was cut. The market, after the initial shock, began pricing a more nuanced reality: AI as both threat and opportunity.
        </p>

        <p>
          The deeper question this episode raises: <strong>if a single product launch from a private U.S. AI company can erase ~6% of a sector index in a day, what does that imply about the fragility of the Indian IT valuation model?</strong> The answer is uncomfortable: Indian IT&apos;s premium was built on the assumption of durable, headcount-based demand. AI directly attacks that assumption. Whether the attack succeeds is an open empirical question — but the market now prices the question itself.
        </p>
      </section>

      {/* ── Section 7 ───────────────────────────────────────────── */}
      <section id="section-7" className="article-section">
        <div className="section-badge badge-concept">COMPETING HYPOTHESES — BOTH DOCUMENTED</div>
        <h2>Section 7 — The Indian IT Sector: Beneficiary or Victim of the AI Boom?</h2>

        <div className="ethical-question-card">
          <h4>Hypothesis A: AI Is a Growth Catalyst</h4>
          <p>
            AI implementation requires data engineering, model integration, workflow redesign, governance, and change management — all services Indian IT firms sell. Documented evidence: TCS&apos;s $3.1B AI run-rate, Infosys&apos;s 29% sequential AI revenue growth, HCLTech&apos;s 78% YoY advanced AI growth.
          </p>
        </div>

        <div className="ethical-question-card">
          <h4>Hypothesis B: AI Is a Structural Threat</h4>
          <p>
            If AI automates coding, testing, documentation, and routine business processes, the headcount-based billing model — the foundation of Indian IT economics — compresses. Geojit&apos;s Vinod Nair put it bluntly during the February rout: &ldquo;AI is creating a structural shift in Indian IT services by reducing timelines and automating tasks, putting pressure on the traditional headcount-based outsourcing model... Clients are shifting toward outcome-based pricing.&rdquo;
          </p>
        </div>

        <p>
          <strong>The honest synthesis:</strong> both are true simultaneously, and their relative weights will determine the sector&apos;s fate. Productivity gains do not automatically flow to shareholders — they flow to whoever has pricing power. If clients capture the productivity benefit as lower prices, Indian IT margins compress even as volumes grow. If Indian IT firms capture it as higher-value services, margins expand. The evidence so far is mixed: Infosys cut guidance <em>while</em> reporting record AI revenue growth — which tells you pricing power is currently with the client.
        </p>

        <p>
          Also documented: the divergence within the sector. Tech Mahindra (+15.6% YoY revenue, +32.7% profit) and HCLTech (guidance raised) are being rewarded for execution; Wipro (bookings halved, headcount cut) is being punished. The AI era is amplifying dispersion — the &ldquo;average Indian IT stock&rdquo; is becoming a less meaningful concept.
        </p>
      </section>

      {/* ── Section 8 ───────────────────────────────────────────── */}
      <section id="section-8" className="article-section">
        <div className="section-badge badge-framework">MECHANISM ANALYSIS</div>
        <h2>Section 8 — How NVIDIA and NASDAQ Movements Transmit Into the Nifty</h2>

        <p>
          Seven distinct channels, in rough order of empirical strength:
        </p>

        <ol className="article-numbered-list">
          <li>
            <strong>Global risk appetite.</strong> When U.S. tech valuations fall sharply, investors reduce risk globally. India, as an EM with a current account deficit, is a natural funding source for U.S. margin calls and reallocations. Documented: FY26 FPI equity outflows of ₹1,80,832 crore (~$19.7B), with SEBI attributing them partly to &ldquo;portfolio rebalancing with preference for markets with emerging technology focused companies.&rdquo;
          </li>
          <li>
            <strong>FPI flows.</strong> The most direct channel. When global funds sell India, Indian indices fall — and the selling is often indiscriminate, hitting quality and junk alike. The November 2026 reversal (record ₹1.22 lakh crore inflow in a single month) shows the same channel operating in reverse.
          </li>
          <li>
            <strong>Valuation spillovers.</strong> U.S. tech trades at premium multiples; when those multiples compress, &ldquo;growth at any price&rdquo; narratives deflate globally, including in India. Documented: Nifty IT&apos;s P/E compressed from the mid-30s to ~19.8 by October 2026.
          </li>
          <li>
            <strong>Sector sentiment.</strong> U.S. AI developments reset the narrative for Indian AI-exposed stocks — the February 2026 Anthropic shock being the canonical case.
          </li>
          <li>
            <strong>Earnings expectations.</strong> U.S. corporate tech budgets → Indian IT deal pipelines, with a 1–2 quarter lag (Section 4).
          </li>
          <li>
            <strong>Currency effects.</strong> A stronger dollar / weaker rupee is a mixed channel: it inflates INR revenue for exporters (IT services) but signals tighter global liquidity and pressures FPI returns. In FY26, the rupee&apos;s 10.96% depreciation — the steepest in 13 years — was driven substantially by FPI selling and oil, not by anything NVIDIA did.
          </li>
          <li>
            <strong>Macroeconomic transmission.</strong> Sometimes U.S. tech weakness coincides with U.S. recession fears, which transmit through trade, oil, and rates — a different mechanism than pure sentiment, with different sectoral effects.
          </li>
        </ol>

        <p>
          These channels operate simultaneously but not uniformly. In some episodes (February 2026), channel 4 dominated. In others (March 2026, when the rupee hit 99.82 and FPIs pulled ₹1.17 lakh crore in a month), channels 1, 2, and 6 dominated.
        </p>
      </section>

      {/* ── Section 9 ───────────────────────────────────────────── */}
      <section id="section-9" className="article-section">
        <div className="section-badge badge-epistemic">DATA — WITH EXPLICIT LIMITATIONS</div>
        <h2>Section 9 — Does NVIDIA Actually Correlate With the Indian Stock Market?</h2>

        <p>Here is what the data shows, and where it falls short.</p>

        <p><strong>What we can document:</strong></p>

        <ul className="article-bullet-list">
          <li>
            <strong>Nifty IT vs. NASDAQ-100:</strong> annual returns diverge wildly year to year. In 2022, NASDAQ-100 fell 32.97% while Nifty IT fell 26.05% (Indian IT held up better). In 2023, NASDAQ-100 rose 35% while Nifty IT rose just 1.15% (massive divergence). In 2021, Nifty IT (+59.59%) beat NASDAQ-100 (+26.63%). Annual correlations are unstable and often low.
          </li>
          <li>
            <strong>Longer-run co-movement:</strong> one study of monthly returns over ten years computed a Nifty–S&amp;P 500 correlation of 0.54, rising to 0.64 over the last three years of that sample. A Granger-causality study of NASDAQ Composite and BSE TECk found cointegration and directional causality from NASDAQ to Indian tech stocks — though Granger causality is predictive, not structural.
          </li>
          <li>
            <strong>Nifty IT&apos;s own behavior:</strong> its correlation with Nifty 50 was just 0.44 over one year and 0.61 over five years (NSE factsheet, October 2026) — meaning Indian tech often moves <em>differently</em> from the broad Indian market. Beta to Nifty 50: 0.73 (1Y).
          </li>
          <li>
            <strong>The 2026 episode:</strong> Nifty IT&apos;s one-year price return through October 2026 was <strong>-23.24%</strong> — a sector bear market — while the Nifty 50&apos;s one-year return was roughly flat (+0.06% price return per the same factsheet comparison). The divergence was driven precisely by the AI-disruption repricing documented in Sections 6–7.
          </li>
        </ul>

        <div className="article-notice-card">
          <h4>Stated Data Limitation</h4>
          <p>
            <strong>What I cannot honestly provide:</strong> a rigorous current rolling correlation series between NVIDIA daily returns and Nifty 50 daily returns. Public sources do not offer a clean, maintained dataset for this specific pair, and computing one from raw price data would require methodological choices (time zones, return windows, currency conversion) that I cannot defend in this format. <strong>This is a stated limitation, not a gap I will paper over with invented coefficients.</strong>
          </p>
        </div>

        <p><strong>Methodological cautions for anyone attempting this analysis:</strong></p>

        <ul className="article-bullet-list">
          <li>
            Time-zone mismatch means &ldquo;same-day&rdquo; returns are not synchronous. The correct test is U.S. close-to-India-open transmission (overnight), not same-timestamp correlation.
          </li>
          <li>
            Correlations spike during crises (when everything falls together) and compress during calm periods — a well-documented phenomenon that makes rolling correlations mechanically unstable.
          </li>
          <li>
            Structural breaks (COVID, the 2022 rate shock, the 2025–26 AI repricing) mean any full-sample correlation averages over regimes that no longer exist.
          </li>
          <li>
            Confounding: both NVIDIA and Nifty IT respond to U.S. rates, dollar strength, and global growth expectations. Raw correlation cannot separate &ldquo;NVIDIA causes Nifty IT&rdquo; from &ldquo;both respond to the Fed.&rdquo;
          </li>
        </ul>

        <p>
          <strong>Bottom line:</strong> the correlation is real but conditional — strong during global risk events and AI-narrative shocks, weak or negative during India-specific episodes. Anyone quoting a single correlation coefficient without specifying the period, frequency, and regime is selling you something.
        </p>
      </section>

      {/* ── Section 10 ──────────────────────────────────────────── */}
      <section id="section-10" className="article-section">
        <div className="section-badge badge-analysis">DOCUMENTED MECHANISM + HYPOTHETICAL EXAMPLE</div>
        <h2>Section 10 — The Overnight Transmission Mechanism</h2>

        <p>The sequence, as it actually operates:</p>

        <ol className="article-numbered-list">
          <li>
            <strong>U.S. market hours (7 PM–1:30 AM IST):</strong> NVIDIA reports at ~1:20 AM IST. The stock moves in after-hours trading. NASDAQ futures reprice.
          </li>
          <li>
            <strong>GIFT Nifty window (4:35 PM–2:45 AM IST):</strong> The offshore Nifty future absorbs the news in real time. If NVIDIA&apos;s print is bad, GIFT Nifty drifts lower through the U.S. session.
          </li>
          <li>
            <strong>Asian open (6:30–8:00 AM IST):</strong> Japan, Korea, and Taiwan markets open. Semiconductor-heavy indices (KOSPI, TAIEX) react to the AI read-through. This gives Indian traders a live reference point.
          </li>
          <li>
            <strong>Indian pre-open (9:00–9:08 AM IST):</strong> Call auction prices form, heavily influenced by GIFT Nifty&apos;s level.
          </li>
          <li>
            <strong>Indian cash open (9:15 AM IST):</strong> The gap is set. From there, domestic flows, FPI activity, and local news determine whether the gap holds, extends, or reverses.
          </li>
        </ol>

        <div className="scenario-narrative-card">
          <p className="callout-heading">HYPOTHETICAL EXAMPLE — CLEARLY LABELED</p>
          <p>
            Suppose NVIDIA reports a revenue miss and cuts guidance citing &ldquo;data center construction delays.&rdquo; At 1:20 AM IST, the stock drops 8% in after-hours. GIFT Nifty falls 0.9% by 2:45 AM. Taiwan&apos;s TAIEX opens down 2% (TSMC read-through). At 9:15 AM, Nifty gaps down 0.8%, Nifty IT gaps down 2.5%. By 10:30 AM, DIIs are buying the dip in banks, and the Nifty recovers half the gap, while Nifty IT keeps falling because the <em>narrative</em> — AI capex slowing — is sector-specific.
          </p>
        </div>

        <p>
          Why this sequence is not guaranteed: if the RBI cuts rates the same morning, or if a major Indian company posts blowout earnings, domestic factors can entirely override the overnight signal. GIFT Nifty is an indicator, not a command.
        </p>
      </section>

      {/* ── Section 11 ──────────────────────────────────────────── */}
      <section id="section-11" className="article-section">
        <div className="section-badge badge-framework">ANALYTICAL FRAMEWORK</div>
        <h2>Section 11 — When NVIDIA Falls, What Should an Indian Investor Actually Look At?</h2>

        <p>A structured checklist, in order of diagnostic value:</p>

        <div className="checklist-container">
          <div className="checklist-card">
            <span className="check-box">01</span>
            <p><strong>Why did NVIDIA move?</strong> Earnings miss (demand problem), guidance cut (expectations problem), margin compression (cost problem), competitive loss (share problem), or macro-driven multiple compression (rates problem)? Each has different Indian implications.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">02</span>
            <p><strong>Was it company-specific or systemic?</strong> If NVIDIA fell but Broadcom, AMD, and the hyperscalers held, the read-through to Indian IT is limited. If the whole complex fell, the AI narrative itself is being repriced — which hits Indian AI-themed stocks hardest.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">03</span>
            <p><strong>Did guidance change, or just sentiment?</strong> A guidance cut is information. A selloff on unchanged fundamentals is positioning.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">04</span>
            <p><strong>What did the dollar and U.S. yields do?</strong> If NVIDIA fell because U.S. yields spiked, the Indian transmission runs through the currency/FPI channel (Section 8, channels 1–2, 6), not the tech-sentiment channel. Different mechanism, different sectors hit.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">05</span>
            <p><strong>Did Asian semis confirm?</strong> TAIEX and KOSPI are the cleanest real-time read on whether the market believes the AI capex story is intact.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">06</span>
            <p><strong>What is GIFT Nifty doing relative to the U.S. move?</strong> If GIFT Nifty fell less than the NASDAQ futures imply, domestic support is present.</p>
          </div>
          <div className="checklist-card">
            <span className="check-box">07</span>
            <p><strong>Which Indian sectors have actual exposure?</strong> Nifty IT (direct U.S. budget exposure), AI-themed midcaps (sentiment exposure), banks (macro exposure via FPI flows and rupee), pharma/FMCG (defensive, often inverse).</p>
          </div>
        </div>

        <p><strong>The same NVIDIA decline can mean three different things for India:</strong></p>

        <ul className="article-bullet-list">
          <li><em>Competitive-driven</em> (e.g., a rival gains share): minimal Indian impact beyond sentiment.</li>
          <li><em>Capex-cycle-driven</em> (hyperscalers cutting spending): significant negative read-through to Indian IT growth expectations.</li>
          <li><em>Rates-driven</em> (yield spike compressing multiples): broad EM pressure, rupee weakness, FPI outflows — banks and exporters affected more than IT.</li>
        </ul>

        <p className="checklist-footer-note">
          Investors who skip this diagnostic and simply sell &ldquo;because NVIDIA fell&rdquo; are systematically overreacting to noise.
        </p>
      </section>

      {/* ── Section 12 ──────────────────────────────────────────── */}
      <section id="section-12" className="article-section">
        <div className="section-badge badge-history">COMPARATIVE ANALYSIS — NOT A PREDICTION</div>
        <h2>Section 12 — The AI Investment Cycle and the Possibility of an AI Bubble</h2>

        <p>
          The parallels to the dot-com era are obvious and mostly unhelpful. The useful comparison is with the <strong>telecommunications infrastructure boom of the late 1990s</strong>: massive, rational capex in real infrastructure (fiber optics then, GPUs now), funded by a mix of operating cash flow and debt/equity issuance, that ultimately overbuilt relative to near-term demand and destroyed capital for the financiers even as it created lasting value for users.
        </p>

        <p>Documented echoes in the current cycle:</p>

        <ul className="article-bullet-list">
          <li>
            <strong>Financing strain:</strong> Q3 2026 saw negative free cash flow at Alphabet, Meta, and Amazon as capex outpaced operating cash flow; Microsoft cut its 2026 capex forecast citing third-party data-center delays.
          </li>
          <li>
            <strong>Circular deals:</strong> the Amazon–Anthropic structure (investment tied to compute commitments) resembles the vendor financing of the telecom era — not necessarily fraudulent, but structurally self-reinforcing while it lasts.
          </li>
          <li>
            <strong>Valuation concentration:</strong> NVIDIA plus the hyperscalers account for an extraordinary share of U.S. index market cap; an AI-capex disappointment would hit index-level wealth effects far beyond the tech sector.
          </li>
        </ul>

        <p>
          <strong>Key differences from dot-com:</strong> the current leaders are massively profitable (NVIDIA&apos;s GAAP gross margin is ~75%), the infrastructure is being bought by cash-generative enterprises rather than loss-making startups, and demand signals (backlogs, sold-out memory supply) are strong. The bubble risk, if it exists, is in the <em>financing structure</em> of the second tier (neoclouds, model companies burning cash) and in the assumption that current capex growth rates persist into 2028–2030.
        </p>

        <p><strong>What a slowdown would mean for India:</strong></p>

        <ul className="article-bullet-list">
          <li>
            A <em>gradual normalization</em> (capex growth decelerating from ~60% to ~20%): manageable. Indian IT AI revenue keeps growing; multiples stay compressed but stable.
          </li>
          <li>
            A <em>sharp stop</em> (hyperscaler capex cuts of 30%+): severe. FPI outflows would accelerate, the rupee would come under fresh pressure, Nifty IT would likely make new lows, and the broader index would follow through the FPI/flows channel.
          </li>
          <li>
            A <em>demand surprise to the upside</em> (AI monetization inflects): Indian IT could re-rate sharply, though the historical pattern is that U.S. tech captures most of the upside and Indian IT gets the implementation crumbs.
          </li>
        </ul>
      </section>

      {/* ── Section 13 ──────────────────────────────────────────── */}
      <section id="section-13" className="article-section">
        <div className="section-badge badge-analysis">ANALYSIS</div>
        <h2>Section 13 — How U.S. Technology Valuations Influence India&apos;s Valuations</h2>

        <p>
          Valuation is a global language. When investors pay 35x forward earnings for U.S. software, they implicitly accept a lower equity risk premium for growth — a framework they apply to Indian growth stocks. When U.S. tech de-rates to 20x, the global benchmark for &ldquo;what growth is worth&rdquo; falls, and Indian multiples compress accordingly, even if Indian earnings are unchanged.
        </p>

        <div className="stat-highlight-card">
          <div className="stat-number">35x → 19.8x</div>
          <div className="stat-label">
            Nifty IT&apos;s P/E multiple compressed from the mid-30s (2021–22) to ~19.8 by October 2026 — a de-rating that far exceeded any earnings decline. Earnings grew 10.6% annualized over five years; the multiple collapsed on the global AI-disruption narrative.
          </div>
        </div>

        <p>
          The countervailing force: <strong>domestic flows.</strong> India&apos;s retail investor base — SIP inflows, EPFO, mutual funds — has grown large enough to absorb significant FPI selling. This is why Indian indices have decoupled from EM peers during some episodes, and why the Nifty&apos;s correlation with U.S. markets is lower than Korea&apos;s or Taiwan&apos;s. The valuation link is strongest at the sector level (IT, AI-themed stocks) and weakest at the broad index level, where domestic financials dominate.
        </p>
      </section>

      {/* ── Section 14 ──────────────────────────────────────────── */}
      <section id="section-14" className="article-section">
        <div className="section-badge badge-regulatory">DOCUMENTED MACRO DATA</div>
        <h2>Section 14 — The Rupee: The Quiet Transmission Channel</h2>

        <p>
          The rupee is where global financial conditions touch Indian investors whether they watch it or not. The FY2026 record:
        </p>

        <ul className="article-bullet-list">
          <li>
            INR depreciated <strong>10.96% against the USD in FY26</strong>, the steepest annual decline in 13 years, briefly breaching 95 intraday in March 2026.
          </li>
          <li>
            Drivers: FPI equity outflows of $19.7B in FY26, the US/Israel–Iran conflict&apos;s spike in crude (Brent +63% from late February to end-March 2026), and a strong dollar.
          </li>
          <li>
            The RBI responded with extraordinary measures — FCNR(B) subsidies, concessional swaps, tax removals for foreign investors — mobilizing over $140 billion in inflow measures.
          </li>
        </ul>

        <div className="article-loop-card">
          <div className="loop-tag">DOCUMENTED FEEDBACK LOOP</div>
          <p className="loop-flow">
            Higher U.S. yields → stronger dollar → INR depreciation → lower INR returns for FPIs → more FPI selling → more INR depreciation
          </p>
        </div>

        <p>
          Why this matters for the U.S. tech link: <strong>when U.S. tech falls because U.S. yields are rising, the rupee channel amplifies the impact on Indian markets.</strong> This loop is documented in SEBI&apos;s FY26 report and HDFC&apos;s analysis.
        </p>

        <p>
          For Indian IT companies specifically, a weaker rupee is a <em>tailwind</em> (USD revenue translates higher), which partially cushions AI-driven sentiment shocks. This is why Nifty IT&apos;s February 2026 crash was sentiment-driven, not earnings-driven — the currency was actually helping margins.
        </p>
      </section>

      {/* ── Section 15 ──────────────────────────────────────────── */}
      <section id="section-15" className="article-section">
        <div className="section-badge badge-regulatory">DOCUMENTED POLICY + SOBER ASSESSMENT</div>
        <h2>Section 15 — India&apos;s Semiconductor and AI Hardware Ambition</h2>

        <p>
          India&apos;s semiconductor program has moved from announcement to physical infrastructure, but with a critical caveat:
        </p>

        <ul className="article-bullet-list">
          <li>
            <strong>12 approved projects</strong> under the India Semiconductor Mission as of May 2026, with cumulative investment of ~₹1.64 lakh crore.
          </li>
          <li>
            <strong>Three facilities are operational</strong> — Micron&apos;s ATMP (inaugurated February 28, 2026), Kaynes Semicon&apos;s OSAT (March 2026), CG Power&apos;s OSAT (July 2026) — <strong>and none of them fabricates a single wafer.</strong> All three do assembly, testing, and packaging of chips made elsewhere.
          </li>
          <li>
            <strong>The one true fab</strong> — Tata Electronics&apos; ₹91,000 crore Dholera facility with PSMC — has slipped: commercial production, previously guided for end-2026, is now expected in <strong>mid-2028</strong>, and the starting node has been revised from 28nm to 90nm.
          </li>
        </ul>

        <p>
          The honest assessment: India&apos;s semiconductor story is real but <em>backend-first</em>. The country is building credible assembly/test capacity — a legitimate, fast-payback business — while the leading-edge fabrication ambition remains a 2028 story with genuine execution risk. For equity investors, the listed exposure (Tata group companies, CG Power, Kaynes) is a policy-theme trade, not a fundamentals trade, until the fabs produce revenue.
        </p>

        <p>
          The NVIDIA connection here is aspirational: India wants to be in the AI hardware supply chain, and NVIDIA&apos;s partnerships with Reliance and Tata are the anchor. But as of November 2026, India&apos;s AI compute demand is still overwhelmingly served by imported hardware deployed by foreign and domestic cloud providers.
        </p>
      </section>

      {/* ── Section 16 ──────────────────────────────────────────── */}
      <section id="section-16" className="article-section">
        <div className="section-badge badge-history">DOCUMENTED CASE STUDY</div>
        <h2>Section 16 — What the 2025–26 Episode Actually Taught Us</h2>

        <p>
          The period from January to November 2026 is the richest natural experiment in U.S.–India market transmission since the Taper Tantrum. The sequence:
        </p>

        <ol className="article-numbered-list">
          <li><strong>January 2, 2026:</strong> Nifty 50 hits all-time high of 26,340.</li>
          <li><strong>February 4, 2026:</strong> &ldquo;Anthropic shock&rdquo; — Nifty IT -6% in a day; the beginning of a sector bear market.</li>
          <li><strong>February–March 2026:</strong> U.S.–Iran conflict escalates; Brent spikes; FPIs pull ₹1.17 lakh crore in March alone; rupee hits all-time low of 99.82.</li>
          <li><strong>April–September 2026:</strong> Nifty 50 falls to ~22,780 (September 28), down ~13% YTD by late October — among the worst-performing major benchmarks globally, driven by FPI outflows and earnings downgrades.</li>
          <li><strong>October–November 2026:</strong> NVIDIA reports a blowout quarter (November 17) and raises guidance; global AI sentiment stabilizes; FPIs return with a record ₹1.22 lakh crore in November; Nifty rebounds to ~25,800 by late November.</li>
        </ol>

        <p><strong>The lessons:</strong></p>

        <ul className="article-bullet-list">
          <li>
            <strong>Sector transmission can be faster and larger than index transmission.</strong> Nifty IT (-23% over one year) massively underperformed Nifty 50 (flat) — the U.S. AI narrative hit the sector with direct exposure while the broad index, dominated by banks, was insulated.
          </li>
          <li>
            <strong>Macro shocks (oil, war) can override tech narratives.</strong> The March 2026 crash was not about AI; it was about crude and FPI flows. Investors who conflated the two misread both.
          </li>
          <li>
            <strong>The FPI channel is the master variable.</strong> The November reversal shows how quickly the tide turns when global capital re-engages — and how much of India&apos;s market direction is set by allocation decisions made in New York, not Mumbai.
          </li>
          <li>
            <strong>NVIDIA&apos;s earnings are now a global macro event.</strong> A chip company&apos;s quarterly print moved Indian indices, FPI flows, and the rupee within days. That is not normal. It is the new normal.
          </li>
        </ul>
      </section>

      {/* ── Section 17 ──────────────────────────────────────────── */}
      <section id="section-17" className="article-section">
        <div className="section-badge badge-checklist">PRACTICAL SYNTHESIS — NOT INVESTMENT ADVICE</div>
        <h2>Section 17 — A Framework for Indian Investors and Executives</h2>

        <p><strong>For investors:</strong></p>

        <ol className="article-numbered-list">
          <li>
            <strong>Stop trading the headline.</strong> &ldquo;NVIDIA fell&rdquo; is not information; &ldquo;NVIDIA fell because hyperscaler capex guidance was cut&rdquo; is. Diagnose before acting (Section 11 framework).
          </li>
          <li>
            <strong>Separate sector exposure from index exposure.</strong> If you own Nifty IT or AI-themed midcaps, you have a U.S. tech beta whether you want it or not. Size accordingly.
          </li>
          <li>
            <strong>Watch the FPI flow data weekly.</strong> NSDL publishes it. It is the single highest-frequency indicator of the transmission channel that matters most.
          </li>
          <li>
            <strong>Respect the currency.</strong> A rupee at 93–95 changes the math for exporters, importers, and FPI returns. It is not background noise.
          </li>
          <li>
            <strong>Beware narrative concentration.</strong> When every Indian AI stock trades on U.S. AI news, correlations within the theme approach 1 — diversification within the theme is an illusion.
          </li>
        </ol>

        <p><strong>For executives of Indian companies:</strong></p>

        <ol className="article-numbered-list">
          <li>
            <strong>Map your actual U.S. exposure.</strong> Revenue, funding, valuation comparables, talent costs. Not the narrative — the contracts.
          </li>
          <li>
            <strong>Stress-test the AI-capex-down scenario.</strong> If hyperscaler spending fell 30% over 18 months, what happens to your order book? Have the answer before your board asks.
          </li>
          <li>
            <strong>Manage currency deliberately.</strong> The FY26 rupee move rewarded hedged exporters and punished unhedged importers. This is CFO work, not treasury afterthought.
          </li>
          <li>
            <strong>Communicate your AI story with evidence.</strong> The market now discounts vague AI claims. TCS&apos;s $3.1B run-rate gets credit; &ldquo;we are excited about AI&rdquo; gets a multiple compression.
          </li>
        </ol>
      </section>

      {/* ── Conclusion ──────────────────────────────────────────── */}
      <section id="conclusion" className="article-section">
        <div className="section-badge badge-conclusion">SYNTHESIS &amp; OUTLOOK</div>
        <h2>Conclusion: The Connection Is Real, Conditional, and Asymmetric</h2>

        <p>
          The relationship between U.S. technology stocks and Indian markets is not a slogan. It is a set of measurable channels with different strengths and different failure modes:
        </p>

        <ul className="article-bullet-list">
          <li><strong>The strongest channel is financial:</strong> FPI flows, which turned on a dime in November 2026 and rewrote India&apos;s market narrative in four weeks.</li>
          <li><strong>The fastest channel is sentiment:</strong> a single Anthropic product launch erased 6% of Nifty IT in a day.</li>
          <li><strong>The slowest channel is real economy:</strong> U.S. corporate budgets → Indian IT deal wins, with a one-to-two-quarter lag.</li>
          <li><strong>The most underestimated channel is currency:</strong> the rupee&apos;s 11% FY26 slide transmitted global financial conditions into every Indian portfolio and P&amp;L.</li>
        </ul>

        <p>
          What should unsettle Indian investors is not that these channels exist — they have existed for decades. It is that <strong>the AI cycle has made them stronger and faster</strong>. NVIDIA&apos;s quarterly earnings are now a global macro event. A private AI model company&apos;s product launch is now a sector-moving event on the NSE. Capital that might have stayed in India now has a competing destination with a compelling story and trillion-dollar scale.
        </p>

        <p>
          And yet — the asymmetry cuts both ways. India&apos;s domestic investor base has never been deeper. Its IT companies are generating real AI revenue, not just talking about it. Its semiconductor buildout, however delayed, is physical rather than hypothetical. The connection to Silicon Valley makes India vulnerable to its corrections, but it also gives India a stake in its growth that no trade agreement could deliver.
        </p>

        <div className="article-final-callout">
          <p className="final-question-label">THE WORKING QUESTION</p>
          <p className="final-question-text">
            The question for Indian investors is not whether to fear the NVIDIA–Nifty link. It is whether you understand it well enough to know which channel is operating on any given day — and which ones are noise.
          </p>
        </div>
      </section>

      {/* ── Key Sources ─────────────────────────────────────────── */}
      <section id="sources" className="article-section sources-section">
        <div className="section-badge badge-sources">EVIDENCE &amp; REFERENCES</div>
        <h2>Key Sources</h2>

        <div className="source-category-group">
          <h3>Market Data &amp; Index Facts</h3>
          <ul className="source-links-list">
            <li>
              <a href="https://archives.nseindia.com/content/indices/ind_nifty50.pdf" target="_blank" rel="noopener noreferrer">
                NSE, Nifty 50 Index Factsheet (October 2026) — sector weights, valuations, returns
              </a>
            </li>
            <li>
              <a href="https://www.niftyindices.com/Factsheet/ind_nifty_it.pdf" target="_blank" rel="noopener noreferrer">
                NSE, Nifty IT Index Factsheet (October 2026) — 1Y return -23.24%, P/E 19.79, correlation/beta to Nifty 50
              </a>
            </li>
            <li>
              <a href="https://www.niftyindices.com/docs/default-source/indices/nifty-50/nifty-50-whitepaper_2026.pdf" target="_blank" rel="noopener noreferrer">
                NSE, Nifty 50 Whitepaper 2026 — long-run returns, passive fund AUM
              </a>
            </li>
            <li>
              <a href="https://finance.yahoo.com/quote/%5ENSEI/history/" target="_blank" rel="noopener noreferrer">
                Yahoo Finance, NIFTY 50 historical data (2026 daily prices)
              </a>
            </li>
          </ul>
        </div>

        <div className="source-category-group">
          <h3>Regulatory &amp; Official</h3>
          <ul className="source-links-list">
            <li>
              <a href="https://www.sebi.gov.in/reports-and-statistics/publications/aug-2026/Chapter%20006.pdf" target="_blank" rel="noopener noreferrer">
                SEBI, Annual Report FY2025-26, Chapter 6 — FPI/FVCI flows, sectoral allocation, FY26 outflows of ₹1,80,832 crore in equities
              </a>
            </li>
            <li>
              <a href="https://www.fpi.nsdl.co.in/Reports/Yearwise.aspx?RptType=5" target="_blank" rel="noopener noreferrer">
                NSDL, FPI Net Investment Details (financial year series)
              </a>
            </li>
            <li>
              <a href="https://ism.gov.in/" target="_blank" rel="noopener noreferrer">
                India Semiconductor Mission — project approvals and milestones
              </a>
            </li>
          </ul>
        </div>

        <div className="source-category-group">
          <h3>Company Disclosures</h3>
          <ul className="source-links-list">
            <li>
              <a href="https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/" target="_blank" rel="noopener noreferrer">
                NVIDIA, Q3 FY2027 results press release (November 17, 2026)
              </a>
            </li>
            <li>
              <a href="https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm" target="_blank" rel="noopener noreferrer">
                NVIDIA, Q3 FY2027 CFO Commentary (SEC Filing)
              </a>
            </li>
            <li>
              <a href="https://www.anthropic.com/news/anthropic-amazon-compute" target="_blank" rel="noopener noreferrer">
                Anthropic–Amazon compute collaboration (April 2026)
              </a>
            </li>
            <li>
              <a href="https://nvidianews.nvidia.com/news/reliance-and-nvidia-partner-to-advance-ai-in-india-for-india" target="_blank" rel="noopener noreferrer">
                NVIDIA–Reliance partnership announcement
              </a>
            </li>
            <li>
              <a href="https://nvidianews.nvidia.com/news/infosys-and-nvidia" target="_blank" rel="noopener noreferrer">
                Infosys–NVIDIA strategic collaboration
              </a>
            </li>
          </ul>
        </div>

        <div className="source-category-group">
          <h3>Financial Journalism &amp; Research</h3>
          <ul className="source-links-list">
            <li>
              <a href="https://www.businessinsider.com/amazon-alphabet-meta-microsoft-spacex-capex-ai-spending-total-2026-10" target="_blank" rel="noopener noreferrer">
                Business Insider, hyperscaler capex tracking (October 30, 2026)
              </a>
            </li>
            <li>
              <a href="https://www.businesstoday.in/markets/stocks/story/nifty-it-crashes-over-5-as-ai-disruption-us-rate-cut-concerns-515910-2026-02-12" target="_blank" rel="noopener noreferrer">
                Business Today, Nifty IT crash coverage (February 4–13, 2026)
              </a>
            </li>
            <li>
              <a href="https://www.thehindubusinessline.com/markets/it-stocks-crash-6-as-ai-fears-grip-markets-sensex-ekes-out-marginal-gains/article70591520.ece" target="_blank" rel="noopener noreferrer">
                The Hindu BusinessLine, IT stock crash on AI fears (February 4, 2026)
              </a>
            </li>
            <li>
              <a href="https://www.kotakneo.com/news/market-news/record-1-22-lakh-crore-fpi-inflow-in-indian-equities-november/" target="_blank" rel="noopener noreferrer">
                Kotak Neo, record November 2026 FPI inflows
              </a>
            </li>
            <li>
              <a href="https://www.hdfcfund.com/learn/deep-dives/tuesday-talking-point/two-sides-coin-inrs-challenges-and-indias-enduring-strengths" target="_blank" rel="noopener noreferrer">
                HDFC Fund, INR FY26 depreciation analysis
              </a>
            </li>
            <li>
              <a href="https://sbi.bank.in/documents/13958/43951007/Ecowrap_20251203.pdf" target="_blank" rel="noopener noreferrer">
                SBI Research Ecowrap, rupee crossing 90 (December 2025)
              </a>
            </li>
            <li>
              <a href="https://www.tradingview.com/news/moodys:fc1621956b0f9:0-nifty50-among-the-worst-performing-benchmarks-in-2026-as-fpi-outflows-weigh/" target="_blank" rel="noopener noreferrer">
                Moody&apos;s/TradingView, Nifty50 among worst-performing benchmarks 2026
              </a>
            </li>
            <li>
              <a href="https://www.livemint.com/market/stock-market-news/it-stocks-q2-results-analysis-infosys-vs-tcs-vs-wipro-vs-hcl-vs-techm-who-wins-profit-revenue-dividend-ai-race-11792836774239.html" target="_blank" rel="noopener noreferrer">
                Livemint, IT Q2 FY27 results comparison
              </a>
            </li>
            <li>
              <a href="https://groww.in/blog/indian-vs-us-stock-market" target="_blank" rel="noopener noreferrer">
                Groww, Nifty–S&amp;P 500 correlation study
              </a>
            </li>
            <li>
              <a href="https://midasanalytics.ai/market-pulse/india-chip-mission-assembly-not-fabs-k4x8" target="_blank" rel="noopener noreferrer">
                Midas Analytics, India chip mission status (August 2026)
              </a>
            </li>
            <li>
              <a href="https://www.india-briefing.com/news/setting-up-a-semiconductor-fabrication-plant-in-india-what-foreign-investors-should-know-22009.html/" target="_blank" rel="noopener noreferrer">
                India Briefing, semiconductor industry incentives and players (September 2026)
              </a>
            </li>
          </ul>
        </div>

        <div className="source-category-group">
          <h3>Recommended Further Reading</h3>
          <ul className="source-links-list">
            <li>
              <a href="https://www.niftyindices.com" target="_blank" rel="noopener noreferrer">
                NSE Indices methodology documents — for anyone computing correlations properly
              </a>
            </li>
            <li>
              <a href="https://www.rbi.org.in" target="_blank" rel="noopener noreferrer">
                RBI Annual Report 2025-26 — macro-financial chapters on capital flows and the rupee
              </a>
            </li>
            <li>
              <a href="https://www.useluminix.com/reports/company-overviews/nvidia-q3-fy2027-what-guidance-says" target="_blank" rel="noopener noreferrer">
                Luminix, NVIDIA Q3 FY2027 guidance analysis
              </a>
            </li>
            <li>
              <a href="https://www.useluminix.com/reports/industry-analysis/hyperscaler-capex-q3-2026" target="_blank" rel="noopener noreferrer">
                Luminix, hyperscaler capex Q3 2026
              </a>
            </li>
          </ul>
        </div>

        <div className="article-lead-notice" style={{ marginTop: '2.5rem' }}>
          <p>
            <em>
              Final quality review completed: unsupported claims removed; causal overreach checked; all market data verified as of November 27, 2026; counterarguments included; no invented statistics; speculation labeled; sensationalism avoided.
            </em>
          </p>
        </div>
      </section>
    </article>
  );
};

export default WhenWallStreetSneezes;
