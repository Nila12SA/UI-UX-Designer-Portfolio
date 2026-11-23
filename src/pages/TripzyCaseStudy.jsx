import { Compass } from "lucide-react";
import Header from "../components/Header.jsx";
import PortfolioButton from "../components/Buttons.jsx";
import { createCaseStudyNavLinks } from "../components/caseStudyNavigation.js";

const tripzyAssetBase = `${import.meta.env.BASE_URL}tripzy/`;
const figmaUrl = "https://www.figma.com/design/SZxD2Qzp0LHcGvDeMa3fe6/Tripzy-Group-?node-id=0-1&t=8qAIDdgBjgBFiPWr-1";

const tripzyNavLinks = createCaseStudyNavLinks({
  overview: "tripzy-overview",
  journey: "tripzy-user-flow",
  screens: "tripzy-ui",
  visualSystem: "tripzy-visual-system",
});

const improvementPoints = [
  "Clearer navigation to reduce confusion in a transportation booking flow.",
  "Larger, more readable elements to make the interface easier to scan.",
  "Simplified actions to reduce cognitive load and improve confidence.",
  "More consistent hierarchy and spacing to keep the experience less visually overwhelming.",
];

const learningPoints = [
  "Studying familiar product patterns helped me understand what users expect in a transportation app.",
  "Informal feedback from friends showed me how accessibility issues can be identified early in the process.",
  "Simplifying an interface can make it more useful for a wider range of users.",
  "Good design is not only about adding features, but also about reducing friction and improving clarity.",
];

const tripzyScreenGroups = [
  {
    number: "01",
    title: "Start with the ride experience",
    detail: "The welcome screen introduces Tripzy, followed by ride categories and special features for older adults and disabled people.",
    screens: [["ride-loading.png", "Tripzy welcome screen"], ["ride-home.png", "Rides home screen"]],
  },
  {
    number: "02",
    title: "Make room for different ways to earn",
    detail: "The driver pathway begins with a profile area, then lets people choose a vehicle and earning option that matches their situation.",
    screens: [["driver-profile.png", "Tripzy user profile"], ["earning-choices.png", "Driver earning choices"]],
  },
  {
    number: "03",
    title: "Explain the next steps to drivers",
    detail: "The onboarding checklist shows the documents still needed, while the earning form collects location and an optional referral code.",
    screens: [["earn-with-tripzy.png", "Earn with Tripzy form"], ["driver-checklist.png", "Driver onboarding checklist"]],
  },
  {
    number: "04",
    title: "Guide profile verification",
    detail: "The profile photo screen explains how the image will be checked and gives practical guidance before the person takes a photo.",
    screens: [["verify-profile.png", "Profile photo verification guidance"], ["driver-step-one.png", "Driver onboarding with a recommended next step"]],
  },
];

const tripzyComponents = [
  ["Navigation", "Compact back headers and a persistent bottom tab bar keep key destinations within reach."],
  ["Ride options", "Soft-surface cards and distinct illustrations make transport categories easier to scan."],
  ["Primary action", "A full-width blue button makes the next step easy to identify."],
  ["Accessibility choices", "Dedicated options give older adults and disabled riders a clear place in the journey."],
];

function TripzyCaseStudy() {
  return (
    <>
      <Header
        actionHref={`${import.meta.env.BASE_URL}#projects`}
        actionLabel="Back to Projects"
        activeId="tripzy-overview"
        links={tripzyNavLinks}
      />
      <main className="case-study-shell tripzy-shell">
        <section className="case-study-hero tripzy-real-hero" id="tripzy-overview">
          <div className="case-study-copy">
            <p className="case-study-kicker">Tripzy</p>
            <h1>Ride booking and driver onboarding designed for clarity and access.</h1>
            <p className="case-study-lead">
              Tripzy brings passenger ride options together with a guided driver sign-up journey, helping people understand how to request a ride or begin driving with the service.
            </p>

            <div className="case-study-project-meta">
              <div>
                <span>Role</span>
                <strong>UI/UX Designer</strong>
              </div>
              <div>
                <span>Tools</span>
                <strong>Figma</strong>
              </div>
              <div>
                <span>Project type</span>
                <strong>Ride and driver app concept</strong>
              </div>
            </div>
          </div>

          <div className="tripzy-real-screens" aria-label="Tripzy screens: passenger home, earning choices, and driver verification">
            <figure className="tripzy-real-screen tripzy-real-screen-back"><img src={`${tripzyAssetBase}earning-choices.png`} alt="" fetchPriority="high" /></figure>
            <figure className="tripzy-real-screen tripzy-real-screen-main"><img src={`${tripzyAssetBase}ride-home.png`} alt="" fetchPriority="high" /></figure>
            <figure className="tripzy-real-screen tripzy-real-screen-front"><img src={`${tripzyAssetBase}verify-profile.png`} alt="" fetchPriority="high" /></figure>
          </div>
        </section>

        <section className="case-study-section tripzy-section" id="tripzy-overview-details">
          <div className="section-heading"><span className="section-number">01</span><h2>Project overview</h2></div>
          <div className="case-study-two-col">
            <div className="case-study-copy-block">
              <p>The supplied Tripzy screens cover both a passenger ride-discovery experience and a driver onboarding journey. Riders can explore ride and delivery options, including features presented for older adults and disabled people.</p>
              <p>For prospective drivers, the screens show earning choices, vehicle eligibility information, a document checklist, and profile-photo verification guidance.</p>
            </div>
            <div className="tripzy-journey-summary">
              <article><span>Passenger</span><strong>Explore ride options and trip services</strong></article>
              <article><span>Driver</span><strong>Choose an earning path and complete setup</strong></article>
            </div>
          </div>
        </section>

        <section className="case-study-section tripzy-section" id="tripzy-challenge">
          <div className="section-heading"><span className="section-number">02</span><h2>Making two journeys clear and accessible</h2></div>
          <div className="tripzy-challenge-grid">
            <article className="tripzy-challenge-card">
              <span>Reference analysis</span>
              <p>I studied familiar transportation patterns, including booking, location selection, and trip actions. This helped shape a recognizable experience while leaving room to make it simpler and more accessible.</p>
            </article>
            <article className="tripzy-challenge-card">
              <span>Informal feedback</span>
              <p>Conversations with friends highlighted that complex navigation could be difficult, especially for older adults and people with disabilities.</p>
            </article>
          </div>
          <div className="tripzy-problem-callout">
            <p>The design opportunity was to reduce friction and make the experience easier to understand while preserving the functionality needed to book, select a ride, and manage a trip.</p>
          </div>
          <div className="comparison-grid">
            <article className="comparison-card">
              <h3>Initial approach</h3>
              <p>Many screens were functional, but some parts of the flow felt more complex than necessary.</p>
            </article>
            <article className="comparison-card emphasis">
              <h3>Accessibility opportunity</h3>
              <p>Make the system easier to understand and navigate, and less visually overwhelming for a broader set of users.</p>
            </article>
          </div>
        </section>

        <section className="case-study-section tripzy-section" id="tripzy-user-flow">
          <div className="section-heading"><span className="section-number">03</span><h2>A journey from ride discovery to confirmation</h2></div>
          <div className="user-flow-grid">
            <div className="user-flow-card"><span>01</span><h3>Open app</h3><p>The user lands on a focused ride-booking screen with essential actions visible.</p></div>
            <div className="user-flow-card"><span>02</span><h3>Select trip</h3><p>Pickup and destination details are presented in a simple, easy-to-scan layout.</p></div>
            <div className="user-flow-card"><span>03</span><h3>Choose option</h3><p>Ride types and accessibility choices are clearly separated and readable.</p></div>
            <div className="user-flow-card"><span>04</span><h3>Confirm trip</h3><p>The final steps stay concise so users can complete the action confidently.</p></div>
          </div>
          <p className="tripzy-driver-journey">The parallel driver journey covers choosing an earning path, providing documents, and verifying a profile.</p>
        </section>

        <section className="case-study-section tripzy-section" id="tripzy-ui">
          <div className="section-heading">
            <span className="section-number">04</span>
            <h2>Passenger and driver screens</h2>
          </div>

          <div className="tripzy-screen-groups">
            {tripzyScreenGroups.map(({ number, title, detail, screens }) => (
              <article className="tripzy-screen-group" key={number}>
                <div className="tripzy-screen-copy"><span>{number}</span><h3>{title}</h3><p>{detail}</p></div>
                <div className={`tripzy-screen-gallery ${screens.length === 1 ? "is-single" : ""}`}>
                  {screens.map(([file, caption]) => <figure key={file}><img src={`${tripzyAssetBase}${file}`} alt={`Tripzy ${caption}`} loading="lazy" decoding="async" /><figcaption>{caption}</figcaption></figure>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="case-study-section tripzy-section" id="tripzy-decisions">
          <div className="section-heading"><span className="section-number">05</span><h2>Key UX decisions</h2></div>
          <div className="case-study-copy-block wide-copy">
            <p>The design focuses on simpler hierarchy, readable content, and clear navigation so actions are easier to recognize at a glance.</p>
          </div>
          <div className="tripzy-decision-grid">
            {improvementPoints.map((item, index) => (
              <article key={item}><span>0{index + 1}</span><p>{item}</p></article>
            ))}
          </div>
        </section>

        <section className="case-study-section tripzy-section" id="tripzy-visual-system">
          <div className="section-heading">
            <span className="section-number">06</span>
            <h2>A clear, high-contrast visual system</h2>
          </div>
          <div className="tripzy-style-panel">
            <div className="tripzy-style-intro">
              <p className="case-study-kicker">Visual system</p>
              <h3>Simple surfaces keep the ride choices in focus.</h3>
              <p>The supplied screens pair black typography with white space, soft gray option cards, and blue actions. Colorful ride illustrations help distinguish transport and accessibility choices.</p>
            </div>
            <div className="tripzy-palette" aria-label="Approximate palette based on the supplied screens">
              <div><span className="tripzy-swatch tripzy-swatch-ink" /><strong>Olive ink</strong></div>
              <div><span className="tripzy-swatch tripzy-swatch-paper" /><strong>Portfolio olive</strong></div>
              <div><span className="tripzy-swatch tripzy-swatch-surface" /><strong>Warm gold</strong></div>
              <div><span className="tripzy-swatch tripzy-swatch-blue" /><strong>Warm paper</strong></div>
            </div>
          </div>
          <div className="tripzy-component-grid">
            {tripzyComponents.map(([title, detail]) => (
              <article key={title}><h3>{title}</h3><p>{detail}</p></article>
            ))}
          </div>
        </section>

        <section className="case-study-section tripzy-section tripzy-reflection" id="tripzy-learnings">
          <div className="section-heading">
            <span className="section-number">07</span>
            <h2>Design reflection</h2>
          </div>

          <ul className="design-list">
            {learningPoints.map((item) => (
              <li key={item}>
                <Compass size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-study-footer tripzy-footer">
          <div><p className="case-study-kicker">Keep exploring</p><h2>More product design work</h2><p>Return to the project collection or view Leafora, another mobile app concept.</p></div>
          <div className="tripzy-footer-actions">
            <PortfolioButton href={figmaUrl} target="_blank">View Figma Design</PortfolioButton>
            <PortfolioButton href={`${import.meta.env.BASE_URL}#projects`} variant="secondary">Back to Projects</PortfolioButton>
          </div>
        </section>
      </main>
    </>
  );
}

export default TripzyCaseStudy;
