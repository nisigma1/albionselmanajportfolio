import { SiteNavigation } from "@/components/site-navigation";
import {
  ArrowDownRight,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "@/components/icons";
import { Antigravity } from "@/components/antigravity";
import { Tilt } from "@/components/core/tilt";
import { metadataContent, portfolio } from "@/data/portfolio";

function SectionIntro({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="section-intro">
      <div className="section-kicker">
        <span>{number}</span>
        <span>{label}</span>
      </div>
      <div>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </header>
  );
}

export default function Home() {
  const [firstName, ...lastNameParts] = portfolio.person.name.split(" ");
  const lastName = lastNameParts.join(" ");
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.person.name,
    url: metadataContent.siteUrl,
    image: `${metadataContent.siteUrl}/albion-selmanaj-portrait-2026.jpg`,
    jobTitle: portfolio.person.title,
    email: `mailto:${portfolio.person.email}`,
    telephone: portfolio.person.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Prishtinë",
      addressCountry: "XK",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: portfolio.education.institution,
    },
    knowsAbout: portfolio.expertise.flatMap((group) =>
      group.items.map((item) => item.name),
    ),
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteNavigation />

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="antigravity-field">
            <Antigravity
              count={150}
              magnetRadius={14}
              ringRadius={12}
              waveSpeed={1}
              waveAmplitude={1.9}
              particleSize={2}
              lerpSpeed={0.1}
              autoAnimate={false}
              particleVariance={1}
              rotationSpeed={0}
              depthFactor={1}
              pulseSpeed={3}
              particleShape="capsule"
              fieldStrength={10}
            />
          </div>
          <div className="container hero-grid">
            <div className="hero-identity">
              <p className="eyebrow">
                <span aria-hidden="true" />
                {portfolio.hero.eyebrow}
              </p>
              <h1 id="hero-title">
                <span>{firstName}</span>
                <span>{lastName}</span>
              </h1>
              <div className="hero-role">
                <span>Professional field</span>
                <strong>{portfolio.person.title}</strong>
              </div>
            </div>

            <Tilt
              className="portrait-tilt"
              rotationFactor={4}
              isReverse
            >
              <figure className="portrait-visual">
                <div className="portrait-frame">
                  <picture>
                    <source srcSet="/albion-selmanaj-portrait-2026.webp" type="image/webp" />
                    <img
                      src="/albion-selmanaj-portrait-2026.jpg"
                      width="960"
                      height="960"
                      alt={`Portrait of ${portfolio.person.name}`}
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                      sizes="(max-width: 860px) calc(100vw - 36px), 500px"
                    />
                  </picture>
                  <div className="portrait-wash" aria-hidden="true" />
                  <div className="portrait-index" aria-hidden="true">
                    <span>01</span>
                    <span>Portfolio / Professional profile</span>
                  </div>
                </div>
                <figcaption>
                  <div>
                    <span>Based in</span>
                    <strong>{portfolio.person.locationShort}</strong>
                  </div>
                  <div>
                    <span>Working environment</span>
                    <strong>U.S. GAAP</strong>
                  </div>
                </figcaption>
              </figure>
            </Tilt>

            <div className="hero-narrative">
              <p className="hero-statement">{portfolio.hero.statement}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#experience">
                  View experience
                  <ArrowDownRight />
                </a>
                <a className="button button-secondary" href="#contact">
                  Contact Albion
                  <ArrowRight />
                </a>
              </div>
              <div className="hero-details">
                <div className="hero-location">
                  <MapPin />
                  <span>{portfolio.person.location}</span>
                </div>
                <div>
                  <span>Primary focus</span>
                  <strong>Accounts Payable</strong>
                </div>
              </div>
            </div>
          </div>
          <div className="container hero-expertise" aria-label="Selected expertise">
            <span className="hero-expertise-label">Selected expertise</span>
            {portfolio.hero.visualLabels.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
        </section>

        <section className="section profile-section" id="profile">
          <div className="container">
            <SectionIntro
              number="01"
              label="Profile"
              title={portfolio.profile.heading}
            />
            <div className="profile-grid">
              <div className="profile-copy">
                {portfolio.profile.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <dl className="professional-summary">
                {portfolio.profile.summary.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="container">
            <SectionIntro
              number="02"
              label="Experience"
              title="A practical foundation in finance operations."
              description="Experience spanning banking administration, financial documentation, and Accounts Payable workflows in a U.S. GAAP environment."
            />
            <div className="timeline">
              {portfolio.experience.map((entry) => (
                <article className="timeline-entry" key={entry.company}>
                  <div className="timeline-marker" aria-hidden="true">
                    <span />
                  </div>
                  <div className="timeline-meta">
                    <p>{entry.period}</p>
                  </div>
                  <div className="timeline-content">
                    <h3>{entry.company}</h3>
                    <div className="role-list">
                      {entry.roles.map((role, roleIndex) => (
                        <div
                          className={role.responsibilities.length ? "role" : "role role-summary"}
                          key={role.title}
                        >
                          <div className="role-heading">
                            <span aria-hidden="true">
                              {String(roleIndex + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h4>{role.title}</h4>
                              {"specialization" in role ? (
                                <p>{role.specialization}</p>
                              ) : null}
                            </div>
                          </div>
                          {role.responsibilities.length > 0 ? (
                            <ul>
                              {role.responsibilities.map((responsibility) => (
                                <li key={responsibility}>{responsibility}</li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="container">
            <SectionIntro
              number="03"
              label="Core expertise"
              title="Structured capability, grounded in accurate work."
              description="A focused toolkit for maintaining clear records, supporting close processes, and keeping financial operations organized."
            />
            <div className="expertise-groups">
              {portfolio.expertise.map((group) => (
                <article className="expertise-group" key={group.category}>
                  <header>
                    <span>{group.index}</span>
                    <h3>{group.category}</h3>
                  </header>
                  <div className="expertise-items">
                    {group.items.map((item) => (
                      <div className="expertise-item" key={item.name}>
                        <h4>{item.name}</h4>
                        <p>{item.description}</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section education-section" id="education">
          <div className="container">
            <SectionIntro
              number="04"
              label="Education & development"
              title="Academic grounding. Continued professional development."
            />
            <div className="credentials-grid">
              <article className="education-card">
                <div className="credential-label">
                  <span>Education</span>
                  <span>{portfolio.education.period}</span>
                </div>
                <div className="credential-body">
                  <p>{portfolio.education.degree}</p>
                  <h3>{portfolio.education.institution}</h3>
                  <div>
                    <span>{portfolio.education.faculty}</span>
                    <span>{portfolio.education.department}</span>
                  </div>
                </div>
              </article>
              <div className="certification-list">
                <div className="credential-label">
                  <span>Professional development</span>
                  <span>02 credentials</span>
                </div>
                {portfolio.certifications.map((certification) => (
                  <article
                    className="certification-row"
                    key={certification.institution}
                  >
                    <div>
                      <p>{certification.period}</p>
                      {certification.ongoing ? <span>In progress</span> : null}
                    </div>
                    <div>
                      <h3>{certification.institution}</h3>
                      <p>{certification.program}</p>
                      {"detail" in certification ? (
                        <span>{certification.detail}</span>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section languages-section" id="languages" aria-labelledby="languages-title">
          <div className="container compact-grid">
            <div>
              <div className="section-kicker">
                <span>05</span>
                <span>Languages</span>
              </div>
              <h2 id="languages-title">Clear communication across contexts.</h2>
              <dl className="language-list">
                {portfolio.languages.map((item) => (
                  <div key={item.language}>
                    <dt>{item.language}</dt>
                    <dd>{item.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="interests-panel">
              <p className="panel-label">Professional interests</p>
              <ul>
                {portfolio.interests.map((interest, index) => (
                  <li key={interest}>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <div className="contact-heading">
              <div className="section-kicker section-kicker-light">
                <span>06</span>
                <span>Contact</span>
              </div>
              <h2>{portfolio.contact.heading}</h2>
              <p>{portfolio.contact.supporting}</p>
            </div>
            <address className="contact-list">
              <a
                href={portfolio.person.emailHref}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-icon">
                  <Mail />
                </span>
                <span>
                  <small>Email</small>
                  <strong>{portfolio.person.email}</strong>
                </span>
                <ArrowDownRight />
              </a>
              <a href={portfolio.person.phoneHref}>
                <span className="contact-icon">
                  <Phone />
                </span>
                <span>
                  <small>Phone</small>
                  <strong>{portfolio.person.phoneDisplay}</strong>
                </span>
                <ArrowDownRight />
              </a>
              <div>
                <span className="contact-icon">
                  <MapPin />
                </span>
                <span>
                  <small>Location</small>
                  <strong>{portfolio.person.location}</strong>
                </span>
              </div>
            </address>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div>
            <p>
              <strong>{portfolio.person.name}</strong>
              <span>{portfolio.person.title}</span>
            </p>
          </div>
          <p>{portfolio.person.locationShort}</p>
          <a href="#top">Back to top ↑</a>
          <p className="footer-credit">
            Designed &amp; developed by{" "}
            <a href="https://www.malera.studio/">Malera Studio</a>
          </p>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <span className="visually-hidden">{metadataContent.description}</span>
    </>
  );
}
