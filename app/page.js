import Image from "next/image";
import Lessons from "../components/Lessons";
import { WhatsAppIcon, EmailIcon } from "../components/Icons";

const EMAIL = "neerajgangoti@gmail.com";
const WA = "919023952258";
const waLink = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

const courses = [
  { icon: "🐘", name: "PHP & Advanced PHP", level: "Beginner to Advanced", dur: "3 months", points: ["Core PHP, OOP, sessions", "Forms, file upload, AJAX", "Mini CMS project"] },
  { icon: "🔺", name: "Laravel Framework", level: "Intermediate", dur: "3 months", points: ["MVC, routing, Eloquent", "Auth, REST API", "Deploy a full app"] },
  { icon: "🅆", name: "WordPress & WooCommerce", level: "Beginner", dur: "2 months", points: ["Themes & plugins", "Build an online store", "Payments & shipping"] },
  { icon: "⚛️", name: "JavaScript, React.js & Next.js", level: "Beginner to Advanced", dur: "4 months", points: ["Modern JavaScript", "React hooks & state", "Next.js full-stack site"] },
  { icon: "🐍", name: "Python Basic to Advanced", level: "Beginner to Advanced", dur: "3 months", points: ["Syntax, OOP, DSA", "File & API handling", "Automation projects"] },
  { icon: "🤖", name: "Machine Learning & AI", level: "Intermediate", dur: "4 months", points: ["Pandas, NumPy, scikit-learn", "Model training & testing", "Real-world AI projects"] },
  { icon: "🗄️", name: "MySQL & Advanced SQL", level: "Beginner to Advanced", dur: "1.5 months", points: ["Database design", "Joins, indexing, transactions", "Query optimisation"] },
  { icon: "🔐", name: "Security, Git & GitHub", level: "All levels", dur: "1 month", points: ["SQL injection prevention", "Performance tuning", "Team workflow with Git"] },
];

const lessons = [
  { title: "How the web works", time: "45 min", topics: ["Browser, server and HTTP", "Frontend vs backend", "Setting up VS Code, Node 24 and Git"] },
  { title: "HTML essentials", time: "1.5 hr", topics: ["Page structure and semantic tags", "Links, images, lists, tables", "Forms and inputs"] },
  { title: "CSS and responsive layout", time: "2 hr", topics: ["Selectors, box model, colours", "Flexbox and Grid", "Media queries for mobile"] },
  { title: "JavaScript basics", time: "2.5 hr", topics: ["Variables, functions, arrays, objects", "DOM and events", "Fetch API and JSON"] },
  { title: "Module 1 project", time: "2 hr", topics: ["Build a responsive portfolio page", "Publish it with GitHub Pages", "Review and feedback live in class"] },
];

const learn = [
  { icon: "💻", t: "Web Development", d: "PHP, Advanced PHP, Laravel, WordPress, WooCommerce, JavaScript, React.js & Next.js." },
  { icon: "🐍", t: "Python & AI", d: "Python basic to advanced, OOP, DSA, Machine Learning, AI & real-world projects." },
  { icon: "🗄️", t: "Database & Backend", d: "MySQL, database design, advanced SQL, joins, indexing, transactions & API integration." },
  { icon: "🔐", t: "Development & Security", d: "Website security, SQL injection prevention, performance optimisation, Git & GitHub." },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand"><Image src="/logo.png" alt="NCoreDev" width={170} height={52} priority /></a>
        <nav>
          <a href="#learn">What you learn</a>
          <a href="#courses">Courses</a>
          <a href="#module-1">Module 1</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn sm" href={waLink("Hi Neeraj, I want to join a course at NCoreDev.")}><WhatsAppIcon size={18} /> WhatsApp us</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="tag">Hindi + English · Live coding</p>
            <h1>Welcome to Code With Neeraj</h1>
            <p className="lead">Learn programming, web development, Python, AI and machine learning through practical tutorials and real-world projects. Beginner, student or working developer, there is a batch for you.</p>
            <div className="cta">
              <a className="btn" href="#courses">See all courses</a>
              <a className="btn ghost" href="#module-1">Preview Module 1</a>
            </div>
            <p className="motto">Learn. Code. Build. Grow.</p>
          </div>
          <div className="code" aria-hidden="true">
            <div className="dots"><i /><i /><i /></div>
            <pre>{`// your first full-stack page
export default function Home() {
  const skills = ["PHP", "React", "Python", "AI"];

  return (
    <Course name="NCoreDev">
      {skills.map(s => <Learn key={s} />)}
    </Course>
  );
}`}</pre>
            <div className="chips"><span>Code</span><span>Learn</span><span>Build</span><span>Deploy</span></div>
          </div>
        </section>

        <section id="learn" className="sec">
          <h2>What you will learn</h2>
          <p className="sub">Four tracks that take you from the first line of code to a deployed project.</p>
          <div className="grid4">
            {learn.map((x) => (
              <article key={x.t} className="card">
                <div className="ico">{x.icon}</div>
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="courses" className="sec alt">
          <h2>Course list</h2>
          <p className="sub">Every course includes live classes, assignments and a final project.</p>
          <div className="grid4 courses">
            {courses.map((c) => (
              <article key={c.name} className="course">
                <div className="ico">{c.icon}</div>
                <h3>{c.name}</h3>
                <p className="meta">{c.level} · {c.dur}</p>
                <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <a className="ask" href={waLink(`Hi Neeraj, please share details for the ${c.name} course.`)}><WhatsAppIcon size={18} /> Ask about this course</a>
              </article>
            ))}
          </div>
        </section>

        <section id="module-1" className="sec module">
          <div>
            <h2>Module 1: Web Development Foundations</h2>
            <p className="sub">The starting point for every web track. No prior coding experience needed.</p>
            <dl className="facts">
              <div><dt>Duration</dt><dd>2 weeks</dd></div>
              <div><dt>Lessons</dt><dd>5</dd></div>
              <div><dt>Project</dt><dd>Portfolio page</dd></div>
              <div><dt>Language</dt><dd>Hindi + English</dd></div>
            </dl>
            <a className="btn" href={waLink("Hi Neeraj, I want to enrol for Module 1.")}><WhatsAppIcon /> Enrol in Module 1</a>
          </div>
          <Lessons lessons={lessons} />
        </section>

        <section className="sec mission">
          <h2>Our mission</h2>
          <p>Making programming easy through practical tutorials, live coding and real-world projects, so you can build things that work.</p>
        </section>

        <section id="contact" className="sec contact">
          <h2>Talk to Neeraj</h2>
          <p className="sub">Ask about batches, fees and start dates. Replies usually come the same day.</p>
          <div className="cta">
            <a className="btn" href={waLink("Hi Neeraj, I have a question about NCoreDev courses.")}><WhatsAppIcon /> WhatsApp +91 90239 52258</a>
            <a className="btn ghost" href={`mailto:${EMAIL}`}><EmailIcon /> {EMAIL}</a>
          </div>
        </section>
      </main>

      <a className="wa-float" href={waLink("Hi Neeraj, I have a question about NCoreDev courses.")} aria-label="Chat on WhatsApp"><WhatsAppIcon size={30} /></a>

      <footer className="foot">
        <Image src="/logo.png" alt="NCoreDev" width={130} height={40} />
        <p className="flinks"><a href={waLink("Hi Neeraj")}><WhatsAppIcon size={16} /> +91 90239 52258</a><a href={`mailto:${EMAIL}`}><EmailIcon size={16} /> {EMAIL}</a></p>
        <p>Code · Learn · Build · Deploy</p>
        <p>© {new Date().getFullYear()} NCoreDev – Code With Neeraj</p>
      </footer>
    </>
  );
}
