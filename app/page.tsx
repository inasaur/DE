import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio | Senior Product Designer and Design Engineer",
  description:
    "A thoughtful portfolio for a Senior Product Designer evolving into a Design Engineer.",
};

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experiments", href: "#experiments" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const principles = [
  "Product thinking before interface polish",
  "Systems over isolated screens",
  "Trade-offs and constraints made visible",
  "Working prototypes as proof of direction",
];

const featuredProjects = [
  {
    title: "[Placeholder] Complex Product Case Study",
    signal: "Product thinking, complex UX, systems thinking",
    summary:
      "Use this slot for a project that explains the business problem, user constraints, decision-making process, solution, impact, and reflection.",
    details: [
      "Problem: [Placeholder for the product or business problem]",
      "Role: [Placeholder for your ownership and collaborators]",
      "Impact: [Placeholder for measured or qualitative outcome]",
    ],
  },
  {
    title: "[Placeholder] Design System or Workflow Case Study",
    signal: "Design systems, technical collaboration",
    summary:
      "Use this slot for work that shows how you reduced complexity, improved consistency, or helped design and engineering move faster together.",
    details: [
      "Constraint: [Placeholder for technical, team, or timeline constraint]",
      "Key decision: [Placeholder for one important trade-off]",
      "Reflection: [Placeholder for what changed in your thinking]",
    ],
  },
  {
    title: "[Placeholder] AI-Assisted Product Build",
    signal: "AI workflows, rapid prototyping, design engineering",
    summary:
      "Use this slot for an AI-assisted project with a clear split between what AI generated, what you designed, and what you built yourself.",
    details: [
      "AI tools used: [Placeholder]",
      "What AI generated: [Placeholder]",
      "What you built: [Placeholder]",
    ],
  },
];

const workflow = [
  {
    step: "01",
    title: "Frame the problem",
    text: "Start with the product, audience, constraint, and hiring-relevant question the work needs to answer.",
  },
  {
    step: "02",
    title: "Map the system",
    text: "Show relationships between users, flows, edge cases, data, teams, and implementation constraints.",
  },
  {
    step: "03",
    title: "Prototype the decision",
    text: "Use AI and code to turn direction into something testable without pretending the prototype is the final product.",
  },
  {
    step: "04",
    title: "Reflect honestly",
    text: "Explain what worked, what did not, what changed, and what should happen next.",
  },
];

const experience = [
  {
    label: "Chapter 1",
    title: "Designed complex product experiences for years",
    body: "[Placeholder for companies, domains, product types, and responsibilities.]",
  },
  {
    label: "Chapter 2",
    title: "Became increasingly interested in implementation",
    body: "[Placeholder for the shift toward technical collaboration, prototyping, or systems work.]",
  },
  {
    label: "Chapter 3",
    title: "Started building real products with AI",
    body: "[Placeholder for AI-assisted workflows, prototypes, experiments, or shipped tools.]",
  },
  {
    label: "Today",
    title: "Operate at the intersection of design and engineering",
    body: "Senior Product Designer evolving into a Design Engineer, focused on product thinking, UX strategy, interaction design, design systems, AI-assisted product development, rapid prototyping, and design engineering.",
  },
];

const caseStudyTemplate = [
  "Overview",
  "Problem",
  "Constraints",
  "My Role",
  "Discovery",
  "Design Process",
  "Key Decisions",
  "Solution",
  "Impact",
  "Reflection",
];

export default function Home() {
  return (
    <main id="home">
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <header className="site-header" aria-label="Primary navigation">
        <a className="wordmark" href="#home" aria-label="Portfolio home">
          <span className="wordmark-mark" aria-hidden="true">
            P
          </span>
          <span>[Name Placeholder]</span>
        </a>
        <nav>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section className="hero section" id="content" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Senior Product Designer &gt; Design Engineer</p>
          <h1 id="hero-title">
            I design complex product experiences and turn ambiguous ideas into
            working prototypes.
          </h1>
          <p className="hero-text">
            I sit between product design and implementation: shaping strategy,
            mapping systems, designing interactions, and using modern AI tools
            to make ideas concrete.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button primary" href="#projects">
              View featured work
            </a>
            <a className="button secondary" href="#contact">
              Contact
            </a>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Portfolio promise">
          <p className="panel-kicker">This portfolio should prove</p>
          <ul>
            {principles.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="section intro" aria-labelledby="positioning-title">
        <div>
          <p className="eyebrow">Positioning</p>
          <h2 id="positioning-title">Not only interfaces. Not only code.</h2>
        </div>
        <p>
          The work is positioned around product thinking, UX strategy,
          interaction design, design systems, AI-assisted product development,
          rapid prototyping, and design engineering. The goal is to help hiring
          managers quickly understand how decisions are made, not just what the
          final screens look like.
        </p>
      </section>

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="eyebrow">Featured Projects</p>
          <h2 id="projects-title">Case studies that explain the thinking.</h2>
          <p>
            The PRD asks for quality over quantity, so these are structured
            placeholders for the strongest future stories rather than invented
            portfolio content.
          </p>
        </div>

        <div className="project-grid">
          {featuredProjects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <p className="project-signal">{project.signal}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <ul>
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              <a href="#case-study-template" aria-label={`${project.title} structure`}>
                View case study structure
              </a>
            </article>
          ))}
        </div>
      </section>

      <section
        className="section design-engineering"
        id="experiments"
        aria-labelledby="experiments-title"
      >
        <div className="section-heading">
          <p className="eyebrow">AI & Design Engineering</p>
          <h2 id="experiments-title">A practical workflow for learning by building.</h2>
          <p>
            AI-assisted work should be specific about the initial idea, problem,
            tools, workflow, generated output, hand-designed decisions, built
            pieces, challenges, and lessons.
          </p>
        </div>

        <div className="workflow-grid">
          {workflow.map((item) => (
            <article className="workflow-item" key={item.step}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="section experience"
        aria-labelledby="experience-title"
      >
        <div className="section-heading">
          <p className="eyebrow">Selected Experience</p>
          <h2 id="experience-title">One clear narrative arc.</h2>
        </div>

        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.label}>
              <p>{item.label}</p>
              <h3>{item.title}</h3>
              <span>{item.body}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section about" id="about" aria-labelledby="about-title">
        <div>
          <p className="eyebrow">About</p>
          <h2 id="about-title">Calm, thoughtful, technical, human.</h2>
        </div>
        <div className="about-copy">
          <p>
            This portfolio is designed to communicate strong product thinking,
            engineering empathy, clear communication, and careful visual taste.
            It avoids buzzwords and relies on plain English, hierarchy, and
            specific placeholders that can be replaced with real evidence.
          </p>
          <p>
            Role focus: <strong>[Placeholder for target role titles]</strong>.
            Location, availability, and preferred company stage should be added
            when ready.
          </p>
        </div>
      </section>

      <section
        className="section template-section"
        id="case-study-template"
        aria-labelledby="template-title"
      >
        <div className="section-heading">
          <p className="eyebrow">Case Study Template</p>
          <h2 id="template-title">Every project should answer the same core questions.</h2>
        </div>
        <div className="template-list" aria-label="Case study sections">
          {caseStudyTemplate.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="section resume-contact" aria-label="Resume and contact">
        <div className="resume-box" id="resume">
          <p className="eyebrow">Resume</p>
          <h2>Make the next step easy.</h2>
          <p>
            Add a real resume file before enabling this download. Until then,
            this control is intentionally marked as a placeholder.
          </p>
          <button className="button disabled" type="button" disabled>
            [Resume PDF Placeholder]
          </button>
        </div>

        <div className="contact-box" id="contact">
          <p className="eyebrow">Contact</p>
          <h2>Open to thoughtful product and design engineering roles.</h2>
          <p>
            Add your preferred email, LinkedIn, and portfolio review contact
            details here.
          </p>
          <a className="button primary" href="mailto:email-placeholder@example.com">
            [Email Placeholder]
          </a>
        </div>
      </section>
    </main>
  );
}
