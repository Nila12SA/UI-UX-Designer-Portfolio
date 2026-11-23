import { ArrowRight, Check, Compass } from "lucide-react";
import Header from "../components/Header.jsx";
import PortfolioButton from "../components/Buttons.jsx";
import { createCaseStudyNavLinks } from "../components/caseStudyNavigation.js";

const auraAssetBase = `${import.meta.env.BASE_URL}aura/`;
const figmaUrl = "https://www.figma.com/design/7rpj37IThAXHlIgLJpGXV9/IX_006_UI_Builders?node-id=0-1&t=XmCJtvr585oIB5TJ-1";

const auraNavLinks = createCaseStudyNavLinks({
  overview: "aura-overview",
  journey: "aura-experience",
  screens: "aura-ui",
  visualSystem: "aura-system",
});

const journey = [
  ["01", "Connect", "Explain wearable setup and show compatible devices before connection."],
  ["02", "Check in", "Present a heart-rate reading and calm status in the Mind-Aura view."],
  ["03", "Understand", "Pair a stress signal with a concise, approachable insight."],
  ["04", "Take a moment", "Offer breathing, meditation, nature sounds, and yoga as optional activities."],
];

const screenGroups = [
  {
    number: "01",
    title: "Start with sign-in and device setup",
    description: "The login screen opens the experience. Device setup explains continuous monitoring, lists compatible wearables, and shows connection status.",
    screens: [["login.png", "Aura login screen"], ["connect-device.png", "Connect a wearable device"]],
  },
  {
    number: "02",
    title: "Turn signals into a useful next step",
    description: "The Mind-Aura view surfaces a heart-rate reading and calm-mode action. The insights screen highlights a stress signal and offers relaxation activities.",
    screens: [["mind-aura.png", "Mind-Aura visualization with heart-rate reading"], ["insights-recommendations.png", "Stress insight and wellness recommendations"]],
  },
];

const decisions = [
  ["Explain setup before connection", "A dedicated device-connection screen explains continuous monitoring and lists compatible devices before the user starts a search."],
  ["Make the signal quick to scan", "A single BPM value and calm status make the Mind-Aura reading quick to scan in the visualization screen."],
  ["Pair insight with an optional action", "The insights screen pairs a stress message with one prominent breathing exercise and keeps other activities available as alternatives."],
  ["Keep wellness claims in context", "The concept presents wellness prompts and relaxation activities; the supplied screens do not claim diagnosis or treatment outcomes."],
];

const visualElements = [
  ["Primary accent", "Violet actions and highlights"],
  ["Soft surfaces", "Lavender and white screen backgrounds"],
  ["Information", "Dark, readable interface typography"],
  ["Signal cues", "Color used to distinguish wellness states"],
];

const learnings = [
  "Understanding unfamiliar technology is an important first step in designing around it.",
  "Technical concepts need simplification and careful communication to feel approachable.",
  "Personalization depends on building trust through clarity, not complexity.",
  "Exploratory concepts still need to help people act with confidence and understand their limits.",
];

function AuraCaseStudy() {
  return (
    <>
      <Header actionHref={`${import.meta.env.BASE_URL}#projects`} actionLabel="Back to Projects" activeId="aura-overview" links={auraNavLinks} />
      <main className="case-study-shell aura-shell">
        <section className="case-study-hero leafora-hero aura-case-hero" id="aura-overview">
          <div className="case-study-copy">
            <p className="case-study-kicker">Mobile Wellness · UI/UX Design</p>
            <h1>Aura — Turning wellness signals into calmer next steps.</h1>
            <p className="case-study-lead">A wearable-connected wellness concept that pairs health signals with a Mind-Aura visualization and guided relaxation activities.</p>
            <div className="case-study-project-meta">
              <div><span>Platform</span><strong>Mobile app concept</strong></div>
              <div><span>Product</span><strong>Wearable-connected wellness</strong></div>
              <div><span>Design tool</span><strong>Figma</strong></div>
            </div>
            <div className="leafora-hero-actions"><a className="leafora-inline-link" href="#aura-ui">Explore the screens <ArrowRight size={16} aria-hidden="true" /></a></div>
          </div>
          <div className="aura-real-screens" aria-label="Aura screens: wearable connection, wellness visualization, and recommendations">
            <figure className="aura-real-screen aura-real-screen-back"><img src={`${auraAssetBase}connect-device.png`} alt="" fetchPriority="high" /></figure>
            <figure className="aura-real-screen aura-real-screen-main"><img src={`${auraAssetBase}insights-recommendations.png`} alt="" fetchPriority="high" /></figure>
            <figure className="aura-real-screen aura-real-screen-front"><img src={`${auraAssetBase}mind-aura.png`} alt="" fetchPriority="high" /></figure>
          </div>
        </section>

        <section className="case-study-section leafora-section aura-case-section" id="aura-overview-details">
          <div className="section-heading"><span className="section-number">01</span><h2>Project overview</h2></div>
          <div className="case-study-two-col">
            <div className="case-study-copy-block">
              <p>Aura is a wearable-connected wellness concept. The supplied screens show device setup, a heart-rate reading with a calm status, a stress insight, and relaxation activities.</p>
              <p>The interface explores how connected-device signals could lead into approachable wellness guidance, while keeping the user’s next choices clear.</p>
            </div>
            <dl className="leafora-details-list aura-details-list">
              <div><dt>Project type</dt><dd>Wellness app concept</dd></div>
              <div><dt>Platform</dt><dd>Mobile</dd></div>
              <div><dt>Design tool</dt><dd>Figma</dd></div>
              <div><dt>Product focus</dt><dd>Wearable signals and relaxation</dd></div>
              <div><dt>Screens presented</dt><dd>Login, device setup, insight, and activities</dd></div>
            </dl>
          </div>
        </section>

        <section className="case-study-section leafora-section aura-case-section" id="aura-challenge">
          <div className="section-heading"><span className="section-number">02</span><h2>Making wellness signals easier to understand</h2></div>
          <div className="leafora-problem-panel aura-problem-panel"><span className="leafora-mark"><Compass size={20} aria-hidden="true" /></span><p>People need clear context for wearable signals and simple options for what they might do next.</p></div>
          <p className="leafora-evidence-note">This design challenge is inferred from the supplied concept screens. They do not represent formal medical research or a validated health product.</p>
          <div className="comparison-grid aura-comparison-grid">
            <article className="comparison-card"><h3>Challenge</h3><p>The concept combines unfamiliar connected-device technology with sensitive wellness information.</p></article>
            <article className="comparison-card emphasis"><h3>Design direction</h3><p>Keep the information approachable, explain device setup, and present relaxation activities as optional next steps.</p></article>
          </div>
        </section>

        <section className="case-study-section leafora-section aura-case-section" id="aura-experience">
          <div className="section-heading"><span className="section-number">03</span><h2>A journey from connection to a calmer next step</h2></div>
          <div className="leafora-journey-grid aura-journey-grid">
            {journey.map(([number, title, detail], index) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p>{index < journey.length - 1 && <ArrowRight size={18} aria-hidden="true" />}</article>)}
          </div>
          <p className="leafora-section-intro">The supplied screens suggest a sequence from connecting a wearable, to viewing a heart-rate and calm-state visualization, to reviewing an insight and choosing a relaxation activity.</p>
        </section>

        <section className="case-study-section leafora-section aura-case-section" id="aura-ui">
          <div className="section-heading"><span className="section-number">04</span><h2>The Aura screens</h2></div>
          <p className="leafora-section-intro">The screens are arranged from account entry and wearable setup into wellness information and activity suggestions.</p>
          <div className="leafora-screen-groups aura-screen-groups">
            {screenGroups.map(({ number, title, description, screens }) => <article className="leafora-screen-group aura-screen-group" key={number}>
              <div className="leafora-screen-copy"><span>{number}</span><h3>{title}</h3><p>{description}</p></div>
              <div className={`leafora-screen-gallery aura-screen-gallery ${screens.length > 1 ? "is-multi" : ""}`}>
                {screens.map(([file, caption]) => <figure key={file}><img src={`${auraAssetBase}${file}`} alt={`Aura ${caption}`} loading="lazy" decoding="async" /><figcaption>{caption}</figcaption></figure>)}
              </div>
            </article>)}
          </div>
        </section>

        <section className="case-study-section leafora-section aura-case-section" id="aura-decisions">
          <div className="section-heading"><span className="section-number">05</span><h2>Key UX decisions</h2></div>
          <div className="leafora-decision-grid aura-decision-grid">
            {decisions.map(([title, detail]) => <article key={title}><Check size={22} aria-hidden="true" /><h3>{title}</h3><p>{detail}</p></article>)}
          </div>
        </section>

        <section className="case-study-section leafora-section aura-case-section" id="aura-system">
          <div className="section-heading"><span className="section-number">06</span><h2>A calm, signal-led visual language</h2></div>
          <div className="leafora-style-panel aura-style-panel">
            <div className="leafora-style-intro"><p className="case-study-kicker">Visual system</p><h3>Quiet surfaces keep wellness information in focus.</h3><p>The supplied screens use soft lavender and white surfaces, dark readable text, and violet accents to distinguish key actions and signals.</p></div>
            <div className="aura-palette" aria-label="Visual elements observed in the supplied Aura screens">
              <div><span className="aura-swatch aura-swatch-violet" /><strong>Olive ink</strong></div>
              <div><span className="aura-swatch aura-swatch-lavender" /><strong>Portfolio olive</strong></div>
              <div><span className="aura-swatch aura-swatch-ink" /><strong>Warm gold</strong></div>
              <div><span className="aura-swatch aura-swatch-white" /><strong>Warm paper</strong></div>
            </div>
          </div>
          <div className="leafora-component-grid aura-component-grid">
            {visualElements.map(([title, detail]) => <article key={title}><span><Compass size={17} aria-hidden="true" /></span><div><h3>{title}</h3><p>{detail}</p></div></article>)}
          </div>
        </section>

        <section className="case-study-section leafora-section leafora-reflection aura-case-section aura-reflection" id="aura-reflection">
          <div className="section-heading"><span className="section-number">07</span><h2>Design reflection</h2></div>
          <p>Aura explores how wearable signals can lead into clear, approachable wellness choices. The screens emphasize simple setup, readable information, and optional relaxation activities. The concept also reinforced the importance of explaining unfamiliar technology carefully and keeping health-related claims within the limits of the design.</p>

        </section>

        <section className="case-study-footer leafora-footer aura-footer">
          <div><p className="case-study-kicker">Keep exploring</p><h2>More product design work</h2><p>Return to the project collection or view BloomCraft, a floral commerce concept.</p></div>
          <div className="leafora-footer-actions aura-footer-actions">
            <PortfolioButton href={figmaUrl} target="_blank">View Figma Design</PortfolioButton>
            <PortfolioButton href={`${import.meta.env.BASE_URL}#projects`} variant="secondary">Back to Projects</PortfolioButton>
          </div>
        </section>
      </main>
    </>
  );
}

export default AuraCaseStudy;
