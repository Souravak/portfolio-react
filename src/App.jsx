import Navbar from './components/Navbar';
import Contact from './components/Contact';
import portrait from './assets/portrait-1100.webp';
import portraitSmall from './assets/portrait-640.webp';
import { profile, experience, projects, skills, socials } from './data';

const external = { target: '_blank', rel: 'noreferrer' };

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <section id="home" className="hero wrap">
          <div className="hero-copy">
            <h1>
              I'm <span className="accent">Sourav</span>, a <span className="nowrap">full-stack</span> developer.
            </h1>
            <p className="hero-stack">React on the front, Django on the back.</p>
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <a
                className="button primary"
                href={`mailto:${profile.email}?subject=${encodeURIComponent('Job Opportunity')}`}
              >
                Hire me
              </a>
              <a className="button" href={profile.resume} {...external}>Resume</a>
            </div>
          </div>
          <div className="portrait">
            <img
              src={portrait}
              srcSet={`${portraitSmall} 640w, ${portrait} 1100w`}
              sizes="(max-width: 860px) 92vw, 560px"
              width="1100"
              height="966"
              alt="Sourav in a grey hoodie and black glasses, holding up a wristwatch"
              fetchPriority="high"
            />
          </div>
        </section>

        <section id="experience" className="wrap">
          <h2>Experience</h2>
          <ol className="jobs">
            {experience.map((job) => (
              <li key={job.company} className="job">
                <div className="job-side">
                  <img src={job.logo} alt="" width="360" height="122" loading="lazy" />
                  <span>{job.dates}</span>
                </div>
                <div>
                  <h3>{job.company}</h3>
                  <p className="role">{job.role}</p>
                  <p>{job.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="wrap">
          <h2>Projects</h2>
          <div className="projects">
            {projects.map((project) => (
              <article key={project.title} className="project">
                <h3>{project.title}</h3>
                <p className="role">{project.subtitle}</p>
                <p>{project.text}</p>
                <p className="tech">{project.tech.join(', ')}</p>
                <a href={project.link.href} {...external} aria-label={`${project.link.label}: ${project.title}`}>
                  {project.link.label}
                </a>
              </article>
            ))}
          </div>
          <a className="button" href="https://github.com/souravak" {...external}>See more on GitHub</a>
        </section>

        <section id="skills" className="wrap">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map(({ group, items }) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Contact />
      </main>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <ul>
          {socials.map((s) => (
            <li key={s.label}><a href={s.href} {...external}>{s.label}</a></li>
          ))}
        </ul>
      </footer>
    </>
  );
}
