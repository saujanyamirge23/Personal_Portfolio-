const { useEffect, useMemo, useState } = React;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          gsap.to(e.target, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function ThemeToggle() {
  const [light, setLight] = useState(document.documentElement.classList.contains('light'));
  const toggle = () => {
    const isLight = document.documentElement.classList.toggle('light');
    setLight(isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  };
  return (
    <button className="toggle" onClick={toggle} aria-label="Toggle theme">
      {light ? '🌙 Dark' : '☀️ Light'}
    </button>
  );
}

function Badge({ children }) { return <span className="badge">{children}</span>; }

function Section({ id, title, children }) {
  return (
    <section id={id} className="section container">
      <div className="panel card reveal">
        <h2>{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner container">
        <nav style={{display:'flex', alignItems:'center', gap:12, marginLeft:'auto'}}>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#certificates">Certificates</a>
          <a href="#achievements">Achievements</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

function Hero({ data }) {
  useReveal();
  return (
    <section id="home" className="section container">
      <div className="hero panel card reveal">
        <div>
          <h1 className="title">{data.name}</h1>
          <p className="subtitle" style={{fontSize: 'clamp(16px, 2.8vw, 20px)'}}>{data.role}</p>
          <p className="subtitle" style={{fontSize: 'clamp(16px, 2.6vw, 18px)'}}>{data.summary}</p>
          <div className="cta" style={{marginBottom: 8}}>
            { (data.cv?.download || data.cv?.pdf) && (
              <a className="btn" href={data.cv?.download || data.cv?.pdf} target="_blank" rel="noreferrer">Download CV</a>
            )}
          </div>
          <div className="badges">
            {(data.skills || []).slice(0,6).map((s, i) => <Badge key={i}>{s}</Badge>)}
          </div>
        </div>
        <div>
          <div className="panel" style={{height: 260, display:'grid', placeItems:'center'}}>
            <div className="avatar-wrap">
              {data.photo ? (
                <img
                  alt="Profile"
                  className="avatar"
                  src={data.photo}
                  onError={(e)=>{
                    const d=document.createElement('div');
                    d.style.cssText='display:grid;place-items:center;height:100%;color:var(--muted)';
                    d.textContent='No photo';
                    e.currentTarget.replaceWith(d);
                  }}
                />
              ) : (
                <div style={{display:'grid', placeItems:'center', height:'100%', color:'var(--muted)'}}>No photo</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects({ projects }) {
  useReveal();
  return (
    <Section id="projects" title="Projects">
      <div className="grid">
        {(projects || []).map((p, i) => (
          <article key={i} className="panel card reveal" style={{gridColumn: 'span 12'}}>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <div className="badges">{(p.tech||[]).map((t, j) => <Badge key={j}>{t}</Badge>)}</div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Skills({ skills }) {
  useReveal();
  return (
    <Section id="skills" title="Skills">
      <div className="badges">{(skills||[]).map((s, i) => <Badge key={i}>{s}</Badge>)}</div>
    </Section>
  );
}

function Education({ items }) {
  useReveal();
  return (
    <Section id="education" title="Education">
      <div className="grid">
        {(items||[]).map((e, i) => (
          <div key={i} className="panel card reveal" style={{gridColumn: 'span 12'}}>
            <h3>{e.degree}</h3>
            <p>{e.school} • {e.years} • {e.score}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Certificates({ items }) {
  useReveal();
  return (
    <Section id="certificates" title="Certificates">
      <ul>
        {(items||[]).map((c, i) => (<li key={i} style={{marginBottom: 8}}>{c.title} — {c.org} ({c.year})</li>))}
      </ul>
    </Section>
  );
}

function Achievements({ items }) {
  useReveal();
  return (
    <Section id="achievements" title="Achievements">
      <ul>
        {(items||[]).map((a, i) => (<li key={i} style={{marginBottom: 8}}>{a}</li>))}
      </ul>
    </Section>
  );
}

// Contact section removed; actions presented in Hero.

function CVViewer({ cv }) {
  if (!cv) return null;
  useReveal();
  return (
    <Section id="cv" title="CV / Resume">
      <div className="panel card" style={{padding:0, overflow:'hidden'}}>
        <iframe title="CV" src={cv.preview || cv.pdf} style={{width: '100%', height: '720px', border: 0}} />
      </div>
      <div className="cta" style={{marginTop: 12}}>
        <a className="btn" href={cv.download || cv.pdf} target="_blank" rel="noreferrer">Download CV</a>
      </div>
    </Section>
  );
}

function Footer({ data }) {
  return (
    <footer className="footer">
      <div className="contact-bar">
        {data.email && (
          <a className="btn icon" href={`mailto:${data.email}`}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z"/></svg>
            Email
          </a>
        )}
        {data.github && (
          <a className="btn secondary icon" href={data.github} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.78.42-1.3.77-1.6-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.24 2.87.12 3.17.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.47 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .5Z"/></svg>
            GitHub
          </a>
        )}
        {data.linkedin && (
          <a className="btn secondary icon" href={data.linkedin} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17.34V9.86H6.16v7.48h2.18ZM7.25 8.84a1.27 1.27 0 1 0 0-2.54 1.27 1.27 0 0 0 0 2.54ZM18 17.34v-4.06c0-2.17-1.16-3.18-2.71-3.18-1.25 0-1.81.69-2.13 1.17v-1.01h-2.16v7.08h2.16v-3.93c0-1.03.2-2.03 1.47-2.03 1.25 0 1.27 1.17 1.27 2.1v3.86H18Z"/></svg>
            LinkedIn
          </a>
        )}
        {data.leetcode && (
          <a className="btn secondary icon" href={data.leetcode} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 3.5 5 12l8.5 8.5 1.4-1.4L8.8 12l6.1-6.1-1.4-1.4Zm3.5 3.5-1.4 1.4L18.2 12l-2.6 3.6 1.4 1.4L21 12l-4-5Z"/></svg>
            LeetCode
          </a>
        )}
        {data.phone && (
          <a className="btn secondary icon" href={`tel:${data.phone}`}>
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V21a1 1 0 0 1-1 1C10.07 22 2 13.93 2 3a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.2 2.2Z"/></svg>
            {data.phone}
          </a>
        )}
      </div>
      © {new Date().getFullYear()} {data.name}. Built with HTML, CSS, JavaScript, and React.
    </footer>
  );
}

function App() {
  const data = window.PORTFOLIO_DATA || {};
  useReveal();
  return (
    <>
      <Navbar />
      <Hero data={data} />
      <Projects projects={data.projects} />
      <Skills skills={data.skills} />
      <Education items={data.education} />
      <Certificates items={data.certificates} />
      <Achievements items={data.achievements} />
      {/* CV viewer removed per request */}
      <Footer data={data} />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
