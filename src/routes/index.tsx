import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

const CONTACT = "julian@cshic.org";

function Mark({ dark = false }: { dark?: boolean }) {
  return (
    <img
      className={`mark${dark ? " mark-dark" : ""}`}
      src="/logo/cshic-logo.svg"
      alt="CSHIC logo"
      aria-hidden="true"
      width={212}
      height={256}
      decoding="async"
    />
  );
}

function LinkedInLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      className="member-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                  </svg>
                  LinkedIn
                </a>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  function sendMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const role = String(data.get("role") || "").trim();
    const msg = String(data.get("msg") || "").trim();
    if (!name || !email || !msg) {
      setError("Please add your name, email, and a short message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("That email doesn't look complete.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`CSHIC inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nReaching out as: ${role || "—"}\n\n${msg}`,
    );
    window.location.href = `mailto:${CONTACT}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <header>
        <div className="wrap">
          <nav>
            <a href="#top" className="brand" aria-label="CSHIC home">
              <Mark />
              <span className="brand-text">
                <b>CSHIC</b>
                <small className="brand-sub">Constitution State Housing Initiative Coalition</small>
              </span>
            </a>
            <div className={`navlinks${menuOpen ? " open" : ""}`} id="navlinks">
              <a href="#mission" onClick={closeMenu}>Mission</a>
              <a href="#approach" onClick={closeMenu}>Our Approach</a>
              <a href="#pillars" onClick={closeMenu}>Our Impact</a>
              <a href="#impact" onClick={closeMenu}>Why It Matters</a>
              <a href="#leadership" onClick={closeMenu}>Leadership</a>
              <a href="#partner" onClick={closeMenu}>Partners</a>
              <a href="#contact" className="nav-cta" onClick={closeMenu}>Get Involved</a>
            </div>
            <button
              className={`burger${menuOpen ? " open" : ""}`}
              id="burger"
              aria-label={menuOpen ? "Close menu" : "Menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </nav>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow anim d1">Constitution State Housing Initiative Coalition</div>
            <h1 className="anim d2">
              Building pathways to <em>attainable homeownership</em> across Connecticut.
            </h1>
            <p className="lead anim d3">
              CSHIC is a Connecticut nonprofit dedicated to developing, preserving, and stewarding homes
              that working families can actually afford to own — strengthening communities one neighborhood
              at a time.
            </p>
            <div className="hero-actions anim d4">
              <a href="#contact" className="btn btn-primary">
                Partner with us <span className="arrow">→</span>
              </a>
              <a href="#approach" className="btn btn-ghost">See our approach</a>
            </div>
          </div>
          <div className="hero-art anim d5">
            <div className="key-card">
              <div className="kc-pair">
                <div className="kc-item">
                  <h3 className="kc-label">Our Mission</h3>
                  <p>
                    To expand attainable homeownership pathways for Connecticut, advancing affordability
                    and stronger communities.
                  </p>
                </div>
                <div className="kc-item">
                  <h3 className="kc-label">Our Vision</h3>
                  <p>
                    Connecticut communities where missing-middle families and essential workers own quality
                    homes, build lasting equity, and help create more resilient neighborhoods.
                  </p>
                </div>
              </div>
            </div>
            <div className="floater">
              <span className="dot" />
              <span>A Connecticut nonstock corporation organized for charitable purposes.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mission" id="mission">
        <div className="wrap">
          <div className="sec-head reveal">
            <h2>Core Values</h2>
            <p>These values guide how we pursue our mission and move toward our vision.</p>
          </div>
          <div className="values reveal">
            <div className="value">
              <div className="vnum">01</div>
              <h3>Equity</h3>
              <p>We deliberately expand access by removing barriers, ensuring missing-middle households and essential workers have a fair chance at homeownership and the stability it brings.</p>
            </div>
            <div className="value">
              <div className="vnum">02</div>
              <h3>Opportunity</h3>
              <p>We create real, practical pathways to ownership that help families build lasting equity and improve their lives.</p>
            </div>
            <div className="value">
              <div className="vnum">03</div>
              <h3>Quality</h3>
              <p>We pursue high-quality homes and processes because ownership should strengthen both individual households, as well as the neighborhoods they live in.</p>
            </div>
            <div className="value">
              <div className="vnum">04</div>
              <h3>Partnership</h3>
              <p>We work collaboratively with municipalities, employers, lenders, and community organizations because lasting results require shared effort.</p>
            </div>
            <div className="value">
              <div className="vnum">05</div>
              <h3>Stewardship</h3>
              <p>We manage resources, relationships, and opportunities responsibly so that the pathways we open remain sustainable for future families.</p>
            </div>
            <div className="value">
              <div className="vnum">06</div>
              <h3>Resilience</h3>
              <p>By supporting homes and communities, we help families stay housed to strengthen neighborhoods over time.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="approach">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="eyebrow">How we work</div>
            <h2>A practical, layered approach to getting homes built.</h2>
            <p>
              Attainable housing is difficult because financing, site control, and municipal approvals all have to
              align. We bring those pieces together.
            </p>
          </div>
          <div className="approach-grid">
            <div className="app-card reveal">
              <div className="ico">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5" />
                </svg>
              </div>
              <h3>Smart use of state policy</h3>
              <p>
                We align projects with Connecticut's housing framework — the §8-30g affordable housing
                appeals procedure and the 2025 Housing Growth Act (HB 8002 / Public Act 25-1) — to help
                unlock viable sites and meet municipal housing goals.
              </p>
              <span className="tag">§8-30g · HB 8002</span>
            </div>
            <div className="app-card reveal">
              <div className="ico">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2v20M5 7h9a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h11" />
                </svg>
              </div>
              <h3>Responsible, layered financing</h3>
              <p>
                We combine the state and federal programs that make attainable homes possible — sources such
                as Community Investment Fund, DOH FLEX, HOME, and the Housing Tax Credit Contribution — so projects pencil out
                without cutting corners on quality.
              </p>
              <span className="tag">CIF · FLEX · HOME · HTCC</span>
            </div>
            <div className="app-card reveal">
              <div className="ico">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM3 21v-2a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v2" />
                </svg>
              </div>
              <h3>Experienced development partners</h3>
              <p>
                We build alongside proven developers who specialize in attainably priced, transit-oriented
                homes — pairing nonprofit mission with on-the-ground delivery capacity.
              </p>
              <span className="tag">Co-development model</span>
            </div>
            <div className="app-card reveal">
              <div className="ico">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 11l3 3 8-8M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <h3>Buyers set up to succeed</h3>
              <p>
                Homes are paired with homebuyer readiness — education and savings pathways — so new owners
                can secure sustainable mortgages and stay in their homes for the long term.
              </p>
              <span className="tag">Homeownership readiness</span>
            </div>
          </div>
        </div>
      </section>

      <section className="pillars" id="pillars">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="eyebrow">Our programs</div>
            <h2>How We Create Impact</h2>
            <p>We organize our work around five focused program pillars.</p>
          </div>
          <div className="pillar-grid">
            <article className="pillar-card reveal">
              <div className="pnum" aria-hidden="true">1.</div>
              <h3><span className="sr-only">1. </span>Homeownership Pathways</h3>
              <p>This is the heart of our work.</p>
              <p>
                We create practical pathways: supporting households through the purchase process, building strong
                pipelines of mortgage-ready buyers, and developing partnerships that open real ownership opportunities.
              </p>
            </article>
            <article className="pillar-card reveal">
              <div className="pnum" aria-hidden="true">2.</div>
              <h3><span className="sr-only">2. </span>Education &amp; Financial Empowerment</h3>
              <p>
                We prepare people for successful homeownership through education, financial coaching, and
                credit-building support.
              </p>
              <p>
                Our goal is simple: help households become ready to buy—and stay ready—so they can move confidently
                into ownership.
              </p>
            </article>
            <article className="pillar-card reveal">
              <div className="pnum" aria-hidden="true">3.</div>
              <h3><span className="sr-only">3. </span>Advocacy &amp; Systems Awareness</h3>
              <p>We work to improve the larger conditions that make homeownership possible.</p>
              <p>
                By engaging decision-makers, employers, and community leaders, we expand awareness to the barriers
                forming Connecticut’s housing crisis.
              </p>
              <p>
                Then, we support solutions that remove these barriers to increase attainable ownership opportunities
                across Connecticut.
              </p>
            </article>
            <article className="pillar-card reveal">
              <div className="pnum" aria-hidden="true">4.</div>
              <h3><span className="sr-only">4. </span>Support &amp; Retention Services</h3>
              <p>Buying a home is only the beginning.</p>
              <p>
                We provide post-purchase support and early assistance so new homeowners can stay successfully housed,
                protect their investment, and continue building equity over time.
              </p>
            </article>
            <article className="pillar-card reveal">
              <div className="pnum" aria-hidden="true">5.</div>
              <h3><span className="sr-only">5. </span>Workforce Partnerships &amp; Training</h3>
              <p>
                We partner with essential work employers to create clear referral pathways into our education and
                ownership programs.
              </p>
              <p>
                These partnerships help connect the people who keep our communities running with real opportunities to
                own a home.
              </p>
            </article>
          </div>
          <div className="measure reveal">
            <h3>How We Measure Success</h3>
            <div className="measure-copy">
              <p>We track clear results under each pillar.</p>
              <p>
                By measuring the strength of our partnerships, defining our progress in raising awareness, and
                quantifying the systems that affect attainable homeownership, we are able to clearly define our
                impact.
              </p>
              <p>
                Every program dollar is directed toward our pillars. This focused approach helps us stay
                accountable to the families we serve, our partners, and the communities we work in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="impact" id="impact">
        <div className="wrap">
          <div className="reveal">
            <div className="eyebrow">Why it matters</div>
            <h2>Across Connecticut, families who work here increasingly can't afford to own here.</h2>
            <p className="sub">
              Rising costs have priced a generation of households out of homeownership. Closing that gap takes
              durable, attainable supply — and the patient, mission-driven capital to build it.
            </p>
          </div>
          <div className="stats reveal">
            <div className="stat">
              <div className="num">
                100<em>+</em>
              </div>
              <div className="lab">priced-out buyers waiting for every attainably priced home that gets built.</div>
            </div>
            <div className="stat">
              <div className="num">
                140,000<em>+</em>
              </div>
              <div className="lab">new housing units Connecticut is estimated to need.</div>
            </div>
            <div className="stat">
              <div className="num">
                40<em>yr</em>
              </div>
              <div className="lab">affordability horizon CSHIC targets, keeping homes attainable for the long run.</div>
            </div>
          </div>
          <p className="src">
            Buyer-demand figure adapted from the{" "}
            <a href="https://www.jchs.harvard.edu/" target="_blank" rel="noopener noreferrer">
              Joint Center for Housing Studies of Harvard University
            </a>
            ; 10-year statewide target of 143,784 new units across all price points per the{" "}
            <a
              href="https://ctmaps.maps.arcgis.com/sharing/rest/content/items/ef8ac1082ee54a05b2673d43ee9a8e69/data"
              target="_blank"
              rel="noopener noreferrer"
            >
              Connecticut Office of Policy and Management’s 2026 Regional Housing Needs Program Report
            </a>
            .
          </p>
        </div>
      </section>

      <section id="leadership">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="eyebrow">Who we are</div>
            <h2>Leadership & advisors.</h2>
            <p>
              CSHIC brings together public-sector entrepreneurship, legislative experience, and land-use
              expertise to move projects from vision to reality.
            </p>
          </div>
          <div className="team-grid">
            <article className="member reveal">
              <div className="avatar">
                <img
                  className="initials photo"
                  src="/team/julian-yuliawan.svg"
                  alt="Julian Yuliawan"
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mbody">
                <h3>Julian Yuliawan</h3>
                <div className="role">Founder &amp; Executive Director</div>
                <p>
                  A public-sector entrepreneur who founded CSHIC to advance
                  attainable homeownership and community development across Connecticut.
                </p>
                <LinkedInLink href="https://www.linkedin.com/in/julianyuliawan/" label="Julian Yuliawan on LinkedIn" />
              </div>
            </article>
            <article className="member reveal">
              <div className="avatar">
                <img
                  className="initials photo"
                  src="/team/james-amann.svg"
                  alt="James A. Amann"
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mbody">
                <h3>James A. Amann</h3>
                <div className="role">Board of Directors</div>
                <p>
                  Former Speaker of the Connecticut House of Representatives. Brings deep familiarity with
                  Connecticut's legislative and policy landscape to the board,
                  helping guide CSHIC's strategy and stakeholder engagement.
                </p>
                <LinkedInLink
                  href="https://www.linkedin.com/in/james-amann-a7aa4921/"
                  label="James A. Amann on LinkedIn"
                />
              </div>
            </article>
            <article className="member reveal">
              <div className="avatar">
                <img
                  className="initials photo"
                  src="/team/carol-cruz.svg"
                  alt="Carol Cruz"
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mbody">
                <h3>Carol Cruz</h3>
                <div className="role">Board of Directors</div>
                <p>
                  Carol’s nonprofit experience includes founding the R.E.A.C.H. OUT Project (Recovery,
                  Education, Advocacy, Community, and Hope) in 2014, a community-based organization established
                  to assist individuals and families affected by substance use disorder and mental health
                  challenges.
                </p>
                <LinkedInLink href="https://www.linkedin.com/in/carollcruz/" label="Carol Cruz on LinkedIn" />
              </div>
            </article>
            <article className="member reveal">
              <div className="avatar">
                <img
                  className="initials photo"
                  src="/team/ralph-piselli.svg"
                  alt="Ralph Piselli"
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mbody">
                <h3>Ralph Piselli</h3>
                <div className="role">Planning & Zoning Advisor</div>
                <p>
                  Advises CSHIC on planning, zoning, and land-use strategy — helping navigate municipal
                  approvals to identify viable, community-aligned sites.
                </p>
                <LinkedInLink
                  href="https://www.linkedin.com/in/ralph-piselli-2021/"
                  label="Ralph Piselli on LinkedIn"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="partner" id="partner">
        <div className="wrap">
          <div className="sec-head reveal">
            <div className="eyebrow">Building together</div>
            <h2>Our development partner.</h2>
            <p>We deliver with experienced builders who share our commitment to attainable, community-rooted homeownership.</p>
          </div>
          <div className="partner-box reveal">
            <div className="partner-mark">
              <span>
                Cornerstone
                <br />
                Bridge
                <small>Development Partner</small>
              </span>
            </div>
            <div>
              <div className="plabel">Development Partner</div>
              <h3>Cornerstone Bridge Development</h3>
              <p>
                Cornerstone Bridge builds pathways to attainably priced condominiums — thoughtfully designed,
                durable, transit-rich homes for the "missing middle." Their listen-first model and
                homebuyer-education programs help residents move into ownership and begin building generational
                wealth, strengthening communities one home at a time.
              </p>
              <a href="https://www.cornerstonebridge.com/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Visit Cornerstone Bridge <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="wrap">
          <div className="contact-grid">
            <div className="contact-info reveal">
              <div className="eyebrow">Get involved</div>
              <h2>Help build Connecticut's housing future.</h2>
              <p className="lead">
                Whether you're a municipal leader, landowner, funder, or neighbor who believes families
                should be able to own a home where they work — we'd like to hear from you.
              </p>
              <div className="cinfo-row">
                <svg className="ci-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 4h16v16H4z" />
                  <path d="M4 6l8 6 8-6" />
                </svg>
                <div>
                  <div className="ci-k">Email</div>
                  <a className="ci-v" href={`mailto:${CONTACT}`}>{CONTACT}</a>
                </div>
              </div>
              <div className="cinfo-row">
                <svg className="ci-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div>
                  <div className="ci-k">Registered office</div>
                  <div className="ci-v">Milford, Connecticut</div>
                </div>
              </div>
              <div className="cinfo-row">
                <svg className="ci-ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 11l3 3 8-8" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
                <div>
                  <div className="ci-k">Status</div>
                  <div className="ci-v">CT nonstock corporation · 501(c)(3) in process</div>
                </div>
              </div>
            </div>

            <div className="cform reveal">
              {sent ? (
                <div className="form-ok">
                  <h3>Your email app should open.</h3>
                  <p>If it didn't, write us directly at {CONTACT}. We typically respond within a few business days.</p>
                </div>
              ) : (
                <form onSubmit={sendMessage} noValidate>
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="Your name" autoComplete="name" />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="you@email.com" autoComplete="email" />
                  </div>
                  <div className="field">
                    <label htmlFor="role">I'm reaching out as a…</label>
                    <input type="text" id="role" name="role" placeholder="Funder, town official, landowner, neighbor…" />
                  </div>
                  <div className="field">
                    <label htmlFor="msg">Message</label>
                    <textarea id="msg" name="msg" placeholder="Tell us how you'd like to get involved." />
                  </div>
                  {error ? <p className="form-error" role="alert">{error}</p> : null}
                  <button type="submit" className="btn btn-primary">
                    Send message <span className="arrow">→</span>
                  </button>
                  <p className="note">This form opens your email client. We typically respond within a few business days.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="foot-top">
            <div>
              <div className="foot-brand">
                <Mark dark />
                <span className="brand-text">
                  CSHIC
                  <small className="brand-sub">Constitution State Housing Initiative Coalition</small>
                </span>
              </div>
              <p className="foot-blurb">
                Building stronger communities across Connecticut.
              </p>
            </div>
            <div className="foot-col">
              <h4>Explore</h4>
              <a href="#mission">Mission</a>
              <a href="#approach">Our Approach</a>
              <a href="#pillars">Our Impact</a>
              <a href="#impact">Why It Matters</a>
              <a href="#leadership">Leadership</a>
            </div>
            <div className="foot-col">
              <h4>Connect</h4>
              <a href="#partner">Partners</a>
              <a href="#contact">Get involved</a>
              <a href={`mailto:${CONTACT}`}>{CONTACT}</a>
              <a href="https://www.cornerstonebridge.com/" target="_blank" rel="noopener noreferrer">
                Cornerstone Bridge
              </a>
            </div>
          </div>
          <div className="foot-legal">
            <p>© {new Date().getFullYear()} Constitution State Housing Initiative Coalition. Milford, Connecticut.</p>
            <span className="badge">CT nonstock corporation · 501(c)(3) application in process</span>
          </div>
        </div>
      </footer>
    </>
  );
}
