import Image from "next/image";
import { projects } from "@/lib/portfolio";
import { Guide, Portrait } from "./interactive";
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
              ["#e6e4d9", "#f5b49c", "#e57c59", "#c93416", "#82260d"][
                Math.min(4, Number(n))
              ]
            }
          >
            <title>
              {String(date) + " · " + n + " contributions"}
            </title>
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
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          className="resume"
          href="https://drive.google.com/uc?export=download&amp;id=1DQ8i00qHOc0eTo3d591cN4ioKoJkVEQU"
        >
          Résumé ↓
        </a>
      </header>
      <main id="top" tabIndex={-1}>
        <section className="hero">
          <div className="copy">
            <small>
              <i></i> Full-stack developer
            </small>
            <h1>
              MD Taslim<span>.</span>
            </h1>
            <p>
              I build web apps that bring complex tools to more people, from
              crop disease detection in a browser to real-time fundraising.
            </p>
            <div className="actions">
              <Guide />
              <a href="#work">Explore work ↓</a>
            </div>
          </div>
          <Portrait />
        </section>
        <section id="work">
          <small>01 / Portfolio</small>
          <h2>Selected work</h2>
          <div id="cards">
            {projects.map(
              (
                [name, , problem, solution, result, stack, repo, img, demo],
                i,
              ) => (
                <details key={repo} id={"project" + i}>
                  <summary>
                    {img ? (
                      <Image src={"/" + img} width={860} height={465} alt="" />
                    ) : (
                      <Leaf />
                    )}
                    {name}
                  </summary>
                  <p>
                    <strong>Problem</strong> {problem}
                  </p>
                  <p>{solution}</p>
                  <p>
                    <strong>Result</strong> {result}
                  </p>
                  <p>{stack}</p>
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
            <div>
              <h3>Computer science, 2023–27</h3>
              <p>
                I’m studying for a B.Tech at ABES Engineering College in
                Ghaziabad. At Enigma Programming Club, I’ve helped organize
                coding contests and worked through algorithms with peers. I also
                participated in NexHack.
              </p>
              <h3>Beyond the classroom</h3>
              <p>
                60+ LeetCode problems · 200+ CodeChef problems · 100 Days of
                Code badge · 1★ on CodeChef and HackerRank
              </p>
            </div>
            <div>
              <h3>My toolkit</h3>
              <p>
                React, Next.js, JavaScript, HTML and CSS for interfaces.
                Express, MongoDB and SQL for data and APIs. Python, Flask and
                TensorFlow.js for applied AI.
              </p>
              <p>I also work with C, C++, Git, GitHub, VS Code and Canva.</p>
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
            Let’s talk<span>.</span>
          </h2>
          <a href="mailto:mdtaslimtk786@gmail.com">mdtaslimtk786@gmail.com ↗</a>
          <p>
            <a href="https://github.com/taslimzafar">GitHub ↗</a>　
            <a href="https://www.linkedin.com/in/md-taslim-developer/">
              LinkedIn ↗
            </a>
            　
            <a href="https://drive.google.com/file/d/1DQ8i00qHOc0eTo3d591cN4ioKoJkVEQU/view?usp=sharing">
              View résumé ↗
            </a>
          </p>
        </footer>
      </main>
    </>
  );
}
