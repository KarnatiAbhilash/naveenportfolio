import { profile, stats, expertise, skills, training, contact } from "./data.js";

const Card = ({ icon, title, text }) => (
  <div className="card">
    <i>{icon}</i>
    <h3>{title}</h3>
    <p>{text}</p>
  </div>
);

export default function App() {
  const links = [
    contact.email && { label: "Email Me", href: `mailto:${contact.email}` },
    contact.linkedin && { label: "LinkedIn", href: contact.linkedin },
    contact.github && { label: "GitHub", href: contact.github },
  ].filter(Boolean);

  return (
    <>
      <div className="wrap">
        <nav>
          <b>NK<span className="dot">.</span></b>
          <div>
            {["about", "expertise", "skills", "training", "contact"].map((id) => (
              <a key={id} href={`#${id}`}>{id[0].toUpperCase() + id.slice(1)}</a>
            ))}
          </div>
        </nav>

        <header className="hero">
          <div>
            <span className="tag">{profile.badge}</span>
            <h1>Hi, I’m <span className="grad">{profile.name}</span></h1>
            <p className="role">{profile.role}</p>
            <div className="btns">
              <a className="p" href="#contact">Let’s Work Together</a>
              <a className="s" href="#expertise">View Expertise</a>
            </div>
          </div>
          <div className="photo"><img src={profile.photo} alt={`Portrait of ${profile.name}`} /></div>
        </header>

        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}><b>{s.value}</b><small>{s.label}</small></div>
          ))}
        </div>

        <section id="about">
          <h2>About Me</h2>
          <p className="sub wide">{profile.about}</p>
        </section>

        <section id="expertise">
          <h2>What I Do Best</h2>
          <p className="sub">Building reliable systems that scale with the business.</p>
          <div className="grid">{expertise.map((e) => <Card key={e.title} {...e} />)}</div>
        </section>

        <section id="skills">
          <h2>Skills &amp; Technologies</h2>
          <p className="sub">The toolbox behind the work.</p>
          {skills.map((g) => (
            <div className="group" key={g.group}>
              <h4>{g.group}</h4>
              <div className="chips">{g.items.map((i) => <span key={i}>{i}</span>)}</div>
            </div>
          ))}
        </section>

        <section id="training">
          <h2>Training &amp; Mentorship</h2>
          <p className="sub wide">{training.text}</p>
          <div className="grid">{training.cards.map((c) => <Card key={c.title} {...c} />)}</div>
        </section>

        <section id="contact">
          <div className="contact">
            <h2>Let’s Build Something Great</h2>
            <p>Looking for a technical consultant for your next enterprise platform, API ecosystem or AI-driven solution? Let’s talk.</p>
            {links.length ? links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>) : <p><em>Add your email and LinkedIn in src/data.js</em></p>}
          </div>
        </section>
      </div>
      <footer>© {new Date().getFullYear()} {profile.name}. All rights reserved.</footer>
    </>
  );
}
