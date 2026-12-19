import Image from "next/image";
import { projects } from "@/lib/portfolio";
import { Guide, ProjectFilters } from "./interactive";
import { Sketch } from "./sketch";
import activity from "@/lib/activity.json";
function Activity() {
  const count = activity.reduce((n, day) => n + Number(day[1]), 0);
  return (
    <>
      <small>
        {count} contributions · {activity[0][0]} – {activity.at(-1)?.[0]}
      </small>
      <svg
        role="img"
        aria-label="GitHub contribution snapshot over 26 weeks"
        viewBox="0 0 312 84"
      >
        {activity.map(([date, n], i) => (
          <rect
            key={date}
            width="10"
            height="10"
            rx="2"
            x={Math.floor(i / 7) * 12}
            y={(i % 7) * 12}
            fill={
              ["#202a33", "#245065", "#23867c", "#38c89c", "#76fcd2"][
                Math.min(4, Number(n))
              ]
            }
          >
            <title>{String(date) + " · " + n + " contributions"}</title>
          </rect>
        ))}
      </svg>
    </>
  );
}
function Leaf() {
  return (
    <div className="leaf">
      <svg viewBox="0 0 560 300" aria-hidden="true">
        <g
          fill="none"
          stroke="currentColor"
          transform="translate(280 150) rotate(38)"
        >
          {Array.from({ length: 25 }, (_, i) => (
            <path
              key={i}
              d={`M0 -123 Q${i * 6} 0 0 123 Q-${i * 6} 0 0 -123Z`}
            />
          ))}
        </g>
        <text x="24" y="270" fontSize="22" fill="currentColor">
          AgriFarm
        </text>
      </svg>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <header>
        <a className="logo" href="#top" aria-label="MD Taslim home">
          <svg width="49" height="34" viewBox="0 0 49 34" aria-hidden="true">
            <path
              fill="currentColor"
              d="M0 31 8 3h7l3 13L28 3h21l-2 7h-7l-6 21h-8l6-21-16 20-4-13-4 14Z"
            />
          </svg>
          <span>
            taslim<span className="accent">.dev</span>
          </span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="resume"
          href="/MD-Taslim-Resume.pdf"
          download="MD-Taslim-Resume.pdf"
        >
          Résumé <span>↗</span>
        </a>
      </header>
      <main id="top" tabIndex={-1}>
        <section className="hero">
          <div className="copy">
            <div className="byline">
              <Image
                src="/portrait.webp"
                alt="MD Taslim"
                width={52}
                height={52}
                className="portrait"
                preload
              />
              <span>Hi, I’m</span>
            </div>
            <h1>
              MD Taslim<span className="accent">.</span>
            </h1>
            <div className="role">Software Developer</div>
            <p>
              I build full-stack applications and AI tools that help teams find
              answers in documents and growers identify crop diseases.
            </p>
            <div className="actions">
              <Guide />
              <a href="#work">
                View projects <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <Sketch />
        </section>
        <section id="work">
          <div className="section-title">
            <div>
              <small>01 / Projects</small>
              <h2>
                Selected work<span className="accent">.</span>
              </h2>
            </div>
            <ProjectFilters />
          </div>
          <div id="cards">
            {projects.map(
              (
                [name, , problem, solution, result, stack, repo, img, demo],
                i,
              ) => (
                <details
                  data-type={i < 2 ? "ai" : "frontend"}
                  key={repo}
                  id={"project" + i}
                >
                  <summary>
                    {img ? (
                      <Image src={"/" + img} width={860} height={465} alt="" />
                    ) : (
                      <Leaf />
                    )}
                    <span className="card-title">
                      {name}
                      <span aria-hidden="true">+</span>
                    </span>
                    <span className="stack">{stack}</span>
                  </summary>
                  <p>
                    <strong>Challenge</strong> {problem}
                  </p>
                  <p>
                    <strong>Approach</strong> {solution}
                  </p>
                  <p>
                    <strong>Result</strong> {result}
                  </p>

                  <a href={"https://github.com/taslimzafar/" + repo}>
                    Source ↗
                  </a>
                  {demo && (
                    <>
                      　　 <a href={demo}>Live site ↗</a>
                    </>
                  )}
                </details>
              ),
            )}
          </div>
        </section>
        <section id="about">
          <small>02 / Background</small>
          <h2>About me</h2>
          <div className="bio">
            <Image
              className="profile"
              src="/portrait.webp"
              width={440}
              height={500}
              alt="Portrait of MD Taslim"
            />
            <div>
              <h3>Computer science, 2023–27</h3>
              <p>
                I’m studying for a B.Tech at ABES Engineering College in
                Ghaziabad. From 2023 to 2025, I helped Enigma Programming Club organize
                coding contests and practiced algorithms with peers. I also
                participated in NexHack.
              </p>
              <h3>Beyond the classroom</h3>
              <p>
                70+ LeetCode problems · 200+ CodeChef problems · 100 Days of
                Code badge · 1★ on CodeChef and HackerRank
              </p>
            </div>
            <div>
              <h3>My toolkit</h3>
              <p>
                React, Next.js, JavaScript, HTML and CSS for interfaces.
                Python, FastAPI, Flask and Express for APIs. I use PostgreSQL,
                pgvector and MongoDB for data, and LangGraph and TensorFlow.js
                for AI applications.
              </p>
              <p>I also work with SQL, C, C++, Firebase, Git, GitHub, Docker,
                Alembic, Vercel, VS Code and Canva.</p>
              <a href="https://github.com/taslimzafar">GitHub activity ↗</a>
              <div className="graph">
                <Activity />
              </div>
            </div>
          </div>
        </section>
        <footer id="contact">
          <small>03 / Contact</small>
          <h2>
            Let’s talk<span className="accent">.</span>
          </h2>
          <a href="mailto:mdtaslimtk786@gmail.com">mdtaslimtk786@gmail.com ↗</a>
          <p>
            <a href="https://github.com/taslimzafar">GitHub ↗</a>　
            <a href="https://www.linkedin.com/in/md-taslim-developer/">
              LinkedIn ↗
            </a>
            　
            <a href="/MD-Taslim-Resume.pdf">
              View résumé ↗
            </a>
          </p>
          <a className="back" href="#top">
            Back to top ↑
          </a>
        </footer>
      </main>
    </>
  );
}
