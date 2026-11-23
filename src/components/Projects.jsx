import PortfolioButton from "./Buttons.jsx";

const projects = [
  {
    title: "Leafora",
    subtitle: "Indoor Plant Shopping Mobile App",
    description:
      "A mobile plant-shopping experience with product care guidance, streamlined checkout, and order tracking.",
    className: "leafora",
    slug: "leafora",
    tags: ["UI/UX Design", "Mobile App", "E-commerce"],
    preview: ["leafora/home.png", "leafora/product-details.png", "leafora/order-confirmation.png"],
  },
  {
    title: "FixNow",
    subtitle: "Home Services Booking Mobile App",
    description:
      "A mobile home-services booking concept for comparing repair professionals and requesting help with confidence.",
    className: "fixnow",
    slug: "fixnow",
    tags: ["UI/UX Design", "Mobile App", "Figma"],
    preview: ["fixnow/home.png", "fixnow/choose-a-plumber.png", "fixnow/request-sent.png"],
  },
  {
    title: "Tripzy",
    subtitle: "Ride Booking & Driver Onboarding App",
    description:
      "A mobile ride-booking concept with accessible ride options and a guided driver sign-up and verification journey.",
    className: "tripzy",
    slug: "tripzy",
    tags: ["UI/UX Design", "Mobile App", "Accessibility"],
    preview: ["tripzy/ride-home.png", "tripzy/earning-choices.png", "tripzy/driver-checklist.png"],
  },
  {
    title: "Aura",
    subtitle: "Stress Relief & Wellness Platform",
    description:
      "A wearable-connected wellness concept that pairs health signals with calming, personalized activity suggestions.",
    className: "aura",
    slug: "aura",
    tags: ["UI/UX Design", "Mobile App", "Wellness"],
    preview: ["aura/connect-device.png", "aura/mind-aura.png", "aura/insights-recommendations.png"],
  },
  {
    title: "BloomCraft",
    subtitle: "Custom Bouquet E-commerce Website",
    description:
      "A floral shopping website introducing a custom bouquet process, clear pricing options, and simple account entry.",
    className: "bloomcraft",
    slug: "bloomcraft",
    tags: ["UI/UX Design", "Web Design", "E-commerce"],
    preview: ["bloomcraft/home.jpg", "bloomcraft/login.jpg", "bloomcraft/register.jpg"],
    previewLayout: "desktop",
  },
];

const getProjectRoute = (slug) => `${import.meta.env.BASE_URL}#/projects/${slug}`;

function Projects() {
  return (
    <section id="projects" className="projects section-tint">
      <div className="container reveal">
        <div className="projects-heading">
          <div>
            <p className="section-label">Selected Work</p>
            <h2 className="section-title">UI/UX Case Studies</h2>
          </div>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card card" key={project.title}>
              <div
                className={`project-thumb ${project.className}`}
                role="img"
                aria-label={`${project.title} ${project.subtitle} thumbnail`}
              >
                <span className="project-thumb-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")} <span>/</span> SELECTED WORK
                </span>
                {project.preview && (
                  <span className={`project-preview-screens ${project.previewLayout === "desktop" ? "is-desktop" : "is-mobile"}`} aria-hidden="true">
                    {project.preview.map((screen, screenIndex) => (
                      <img
                        className={`project-preview-screen project-preview-screen-${screenIndex + 1}`}
                        src={`${import.meta.env.BASE_URL}${screen}`}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        key={screen}
                      />
                    ))}
                  </span>
                )}
              </div>
              <div className="project-body">
                <div className="project-title-group">
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>
                <p className="project-description">{project.description}</p>
                {project.tags && (
                  <ul className="project-tags" aria-label={`${project.title} project tags`}>
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                )}
                {project.slug ? (
                  <PortfolioButton href={getProjectRoute(project.slug)} variant="secondary">
                    View Case Study
                  </PortfolioButton>
                ) : (
                  <span className="project-link-disabled">Coming Soon</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
