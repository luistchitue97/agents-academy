import Image from "next/image";

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className={diagonal ? "arrow-icon arrow-diagonal" : "arrow-icon"}>
    <path d="M4 10h11M10 4l6 6-6 6" />
  </svg>
);

const faculty = [
  { logo: "/MIT.png", alt: "MIT", name: "Research meets reality.", role: "MIT PROFESSORS", tone: "peach" },
  { logo: "/google.png", alt: "Google", name: "Scale is part of the syllabus.", role: "GOOGLE ENGINEERS", tone: "blue" },
  { logo: "/MICROSOFT.png", alt: "Microsoft", name: "Designed for the real world.", role: "MICROSOFT ENGINEERS", tone: "green" },
  { logo: "/NVIDIA.png", alt: "NVIDIA", name: "Built for the next compute era.", role: "NVIDIA ENGINEERS", tone: "lavender" },
];

const modules = [
  { number: "01", title: "Interrogate the model", detail: "Study transformer and attention behavior, context limits, decoding, and inference-time scaling. Reproduce paper-backed experiments and establish rigorous eval baselines." },
  { number: "02", title: "Engineer the agent loop", detail: "Compare tool use, retrieval, memory, and planning with controlled experiments. Turn what works into robust orchestration, state management, and recovery paths." },
  { number: "03", title: "Prove it in production", detail: "Build task-specific evals, regression suites, and safety tests. Instrument traces, manage latency and token cost, then deploy, monitor, and iterate." },
];

const plans = [
  { name: "Essentials", price: "$750", note: "For the curious builder", checkoutUrl: "https://buy.stripe.com/28EcMYe1637f8mfgwNefC0u", stripeTitle: "Agent Academy — Essentials", stripeDescription: "Build AI agent foundations with the full on-demand curriculum, 12 months of course access, and entry to the private learner community.", features: ["Full on-demand curriculum", "12 months of course access", "Private learner community"], featured: false, cta: "Choose Essentials" },
  { name: "Studio", price: "$2,000", note: "For the serious maker", checkoutUrl: "https://buy.stripe.com/6oUdR2f5a37f1XRcgxefC0v", stripeTitle: "Agent Academy — Studio", stripeDescription: "Master production-ready AI agents through live weekly build sessions, capstone project review, a completion certificate, and a base ticket to Web Summit Lisbon in November 2027.", features: ["Everything in Essentials", "Live weekly build sessions", "Capstone project review", "Certificate of completion", "Web Summit Lisbon base ticket · November 2027"], featured: true, cta: "Join the Studio" },
  { name: "Fellowship", price: "$5,500", note: "For the next chapter", checkoutUrl: "https://buy.stripe.com/00w14g6yEazH8mfcgxefC0w", stripeTitle: "Agent Academy — Fellowship", stripeDescription: "Accelerate your AI agent portfolio with everything in Studio plus small-group faculty mentorship, a personal portfolio review, and career and demo-day access.", features: ["Everything in Studio", "Small-group faculty mentorship", "Personal portfolio review", "Career & demo-day access"], featured: false, cta: "Apply for Fellowship" },
];

const testimonials = [
  { quote: "The cohort took me from disconnected prototypes to an agent I could actually deploy, evaluate, and monitor with confidence.", name: "Maya Chen", role: "AI Engineer · Cohort 02", photo: "/testimonial/Maya Chen.jpg" },
  { quote: "I stopped guessing and started measuring. The evals and recovery patterns helped our team ship our first production agent on schedule.", name: "Daniel Okafor", role: "Product Engineer · Cohort 03", photo: "/testimonial/Daniel Okafor.jpg" },
  { quote: "Building in public with faculty feedback changed how I approach tools, memory, and failure modes. The result went straight into our customer workflow.", name: "Maria Ramirez", role: "Startup Founder · Cohort 04", photo: "/testimonial/Maria Ramirez.jpg" },
  { quote: "I left with more than a working demo: I had a repeatable process for debugging, testing, and improving agents after they reached production.", name: "Theo Martin", role: "ML Lead · Cohort 04", photo: "/testimonial/Theo Martin.jpg" },
];

export default function Home() {
  return (
    <main>
      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="Agent Academy home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>AGENT<br />ACADEMY</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#method">The method</a>
          <a href="#faculty">Faculty</a>
          <a href="#curriculum">Curriculum</a>
        </nav>
        <a className="nav-cta" href="#pricing">Find your track <Arrow diagonal /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> COHORT 05 · APPLICATIONS CLOSE DEC 27</div>
          <h1>Master<br />Production <span className="serif-word">Agents</span></h1>
          <p className="hero-dek">A hands-on course for people ready to build AI agents that do real work—not just give a good demo.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#pricing">Explore the course <Arrow /></a>
            <span className="hero-note">NEXT COHORT<br /><strong>January 1, 2027</strong></span>
          </div>
          <div className="hero-proof"><p><strong>2,400+ builders</strong><br />have started building smarter.</p></div>
        </div>

        <div className="hero-art" aria-label="Illustration of connected AI agent tools">
          <div className="art-topline"><span>AGENT / 001</span><span>THINK → ACT → LEARN</span></div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="orbit-label label-memory">MEMORY <span>↗</span></div>
          <div className="orbit-label label-tools">TOOLS <span>↗</span></div>
          <div className="orbit-label label-context">CONTEXT <span>↗</span></div>
          <div className="agent-core"><span className="core-spark">✳</span><span>AGENT<br /><b>CORE</b></span><i className="core-pulse" /></div>
          <div className="node node-top"><span className="node-symbol">⌘</span><span>PLAN<br /><b>Reasoning</b></span></div>
          <div className="node node-right"><span className="node-symbol">↗</span><span>ACT<br /><b>Tool use</b></span></div>
          <div className="node node-bottom"><span className="node-symbol">◌</span><span>LEARN<br /><b>Feedback</b></span></div>
          <span className="art-coordinate coord-a">37°25&apos; N</span><span className="art-coordinate coord-b">122°05&apos; W</span>
          <div className="art-caption"><span className="caption-dot" /> SYSTEMS THAT GET BETTER WITH EVERY LOOP</div>
        </div>
        <div className="hero-bottomline"><span>THE PRACTICAL AI AGENTS COURSE</span><span>LEARN BY BUILDING&nbsp; ↘</span></div>
      </section>

      <section className="partners" aria-label="Instructor backgrounds">
        <div className="shell partners-inner"><p>LEARN FROM PEOPLE WHO<br />BUILD AT THE FRONTIER</p><div className="partner-wordmarks"><Image className="partner-logo mit-logo" src="/MIT.png" alt="MIT" width={946} height={274} /><Image className="partner-logo google-logo" src="/google.png" alt="Google" width={3000} height={967} /><Image className="partner-logo microsoft-logo" src="/MICROSOFT.png" alt="Microsoft" width={2208} height={800} /><Image className="partner-logo nvidia-logo" src="/NVIDIA.png" alt="NVIDIA" width={1448} height={1086} /></div></div>
      </section>

      <section className="section shell method-section" id="method">
        <div className="section-heading"><div><div className="eyebrow dark-eyebrow">A DIFFERENT KIND OF COURSE</div><h2>Less watching.<br /><span className="serif-word">More making.</span></h2></div><p className="section-intro">The best way to understand agents is to build them. Every concept becomes a working system you can test, break, and make better.</p></div>
        <div className="method-grid">
          <article className="method-card build-card"><div className="card-index">01 / THE APPROACH</div><div className="build-illustration"><div className="build-sun">✳</div><div className="build-line line-a" /><div className="build-line line-b" /><div className="build-block block-a">PROMPT</div><div className="build-block block-b">TOOL</div><div className="build-block block-c">RESULT</div><span className="build-stamp">BUILD<br />REAL<br />THINGS</span></div><h3>From first principle to first agent.</h3><p>Short lessons, live builds, and a capstone that solves a problem you actually care about.</p></article>
          <article className="method-card number-card"><div className="card-index">02 / YOUR OUTCOME</div><div className="outcome-number">01<span>→</span>∞</div><h3>One build opens<br />a thousand doors.</h3><p>Leave with a portfolio-ready agent, the instincts to evaluate it, and the confidence to ship the next one.</p><a className="text-link" href="#curriculum">See what you’ll build <Arrow /></a></article>
          <article className="method-card quote-card"><div className="card-index">03 / THE PROMISE</div><span className="quote-mark">“</span><blockquote>Don’t just understand the future. <em>Make something in it.</em></blockquote><div className="quote-credit"><span className="credit-star">✳</span><span>AGENT ACADEMY<br /><b>Built for ambitious minds</b></span></div></article>
        </div>
      </section>

      <section className="faculty-section" id="faculty"><div className="shell faculty-inner"><div className="faculty-heading"><div><div className="eyebrow">A FACULTY BUILT FOR WHAT’S NEXT</div><h2>Four perspectives.<br /><span className="serif-word">One frontier.</span></h2></div><p>Grounded in research. Informed by shipping at scale. Taught by people who are shaping the tools you’ll use.</p></div><div className="faculty-grid">{faculty.map((person) => <article className={`faculty-card ${person.tone}`} key={person.role}><div className="faculty-card-top"><Image className={`faculty-logo faculty-logo-${person.alt.toLowerCase()}`} src={person.logo} alt={person.alt} width={946} height={274} /><span className="faculty-arrow"><Arrow diagonal /></span></div><div className="faculty-role">{person.role}</div><h3>{person.name}</h3></article>)}</div><p className="faculty-footnote">Faculty includes professors from MIT and engineers from Google, Microsoft, and NVIDIA.</p></div></section>

      <section className="testimonials-section" id="testimonials">
        <div className="shell testimonials-inner">
          <div className="testimonials-heading">
            <div>
              <div className="eyebrow dark-eyebrow">FROM THE COHORTS</div>
              <h2>
                Built in the course.<br />
                <span className="serif-word">Shipping in the wild.</span>
              </h2>
            </div>
            <p className="section-intro">
              What builders gained when they turned agent experiments into production systems.
            </p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial, index) => (
              <article className="testimonial-card" key={testimonial.name}>
                <div className="testimonial-top">
                  <span>0{index + 1}</span>
                  <span className="testimonial-mark">“</span>
                </div>
                <blockquote>{testimonial.quote}</blockquote>
                <div className="testimonial-person">
                  <Image className="testimonial-avatar" src={testimonial.photo} alt={testimonial.name} width={34} height={34} />
                  <div className="testimonial-person-info">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell curriculum-section" id="curriculum"><div className="curriculum-heading"><div><div className="eyebrow dark-eyebrow">THE CURRICULUM</div><h2>From papers to<br /><span className="serif-word">production.</span></h2></div><p>Read the research, reproduce key findings, then translate them into tested agent systems—with quality, latency, cost, and safety measured from day one.</p></div><div className="module-list">{modules.map((module) => <article className="module-row" key={module.number}><span className="module-number">{module.number}</span><h3>{module.title}</h3><p>{module.detail}</p><span className="module-icon"><Arrow diagonal /></span></article>)}</div><div className="capstone-bar"><span className="capstone-spark">✳</span><span><b>THE CAPSTONE</b><br />A production-grade agent with evals, trace-based observability, safety controls, and a deployment plan.</span><span className="capstone-tag">RESEARCH · EVAL · DEPLOY</span></div></section>

      <section className="pricing-section" id="pricing"><div className="shell pricing-inner"><div className="pricing-heading"><div className="eyebrow">YOUR NEXT MOVE</div><h2>Choose your<br /><span className="serif-word">way in.</span></h2><p>Every track gives you the tools to build. Pick the pace and support that fit your ambition.</p></div><div className="pricing-grid">{plans.map((plan) => <article className={`price-card ${plan.featured ? "price-featured" : ""}`} key={plan.name}>{plan.featured && <div className="popular-inline">✳ MOST POPULAR</div>}<div className="plan-name">{plan.name}<span>{plan.note}</span></div><div className="plan-price">{plan.price}<span> USD</span></div><div className="plan-billing">ONE-TIME ENROLLMENT</div><div className="plan-rule" /><ul>{plan.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}</ul><a className={`button plan-button ${plan.featured ? "button-lime" : "button-outline"}`} href={plan.checkoutUrl}>{plan.cta}<Arrow /></a></article>)}</div><div className="pricing-foot"><span>✳</span> Payments processed by <strong>VITERBI LLC</strong><span className="pricing-note">Payment associated with LuisTchitue Account</span></div></div></section>

      <footer className="site-footer shell"><a className="brand footer-brand" href="#top"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>AGENT<br />ACADEMY</span></a><p>Made for people who build what’s next.</p><span>© 2026 AGENT ACADEMY</span></footer>
    </main>
  );
}
