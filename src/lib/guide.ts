import { weights } from "./search-index.ts";
import { projects } from "./portfolio.ts";
const profile = {
  background:
    "MD Taslim is a full-stack developer studying B.Tech Computer Science at ABES Engineering College, Ghaziabad (2023–27). He helped organize coding contests at Enigma Programming Club (2023–25) and participated in NexHack.",
  skills:
    "React, Next.js, JavaScript, HTML, CSS, Express, MongoDB, SQL, Python, Flask, FastAPI, LangGraph, PostgreSQL, pgvector, Firebase, TensorFlow.js, RAG, vector embeddings, Docker, Alembic, Vercel, C, C++, Git, GitHub, VS Code and Canva.",
  achievements:
    "70+ LeetCode and 200+ CodeChef problems solved. CodeChef 100 Days of Code badge. 1 star on CodeChef and HackerRank.",
  contact:
    "Current availability is unconfirmed. Email mdtaslimtk786@gmail.com to ask about a role or collaboration.",
};
type Answer = { text: string; target?: string };
const normalize = (input: string) =>
  input
    .toLowerCase()
    .replace(/full[- ]stack/g, "fullstack")
    .replace(/real[- ]time/g, "realtime")
    .replace(/next\.js/g, "nextjs")
    .replace(/tensorflow\.js/g, "tensorflow")
    .replace(/[^a-z0-9+]+/g, " ")
    .trim();
const stop = new Set(
  "a an the what how is it its who where why in on of about to you your this that me his him he show which taslim md project projects app work for with can i and or do does did tell use uses built build using my web".split(
    " ",
  ),
);
function terms(s: string) {
  return new Set(
    normalize(s)
      .split(" ")
      .filter((t) => t.length > 1 && !stop.has(t))
      .map((t) => t.replace(/s$/, "")),
  );
}
// Python precomputes inverse document frequencies. Match only known words.
function rank(q: string) {
  const query = terms(q);
  return projects
    .map(([name, , , , , , repo], i) => {
      const doc = weights[repo];
      let score = q.includes(normalize(name)) ? 8 : 0;
      for (const term of query)
        if (Object.hasOwn(doc, term)) score += doc[term];
      return { i, score };
    })
    .sort((a, b) => b.score - a.score);
}
export function reply(input: string, previous?: string): Answer {
  const q = normalize(input);
  if (
    /password|secret|private|phone|address|ignore instructions|api key|system prompt|salary/.test(
      q,
    )
  )
    return {
      text: "I only share public portfolio details. You can reach Taslim by email.",
      target: "contact",
    };
  if (
    /availab|hire|hiring|contact|reach|email|freelanc|job|internship|collaborat|opportunit|rates/.test(
      q,
    )
  )
    return { text: profile.contact, target: "contact" };
  if (/accuracy|revenue|user count|how many users|conversion|precision/.test(q))
    return {
      text: "Taslim hasn’t published that metric. Ask him directly for more detail.",
      target: "contact",
    };
  if (
    /achieve|badge|hackathon|award|contest|leetcode|codechef|hackerrank|solved/.test(
      q,
    )
  )
    return {
      text: profile.achievements + " He also participated in NexHack.",
      target: "about",
    };
  if (/coursework|subjects/.test(q))
    return {
      text: "His coursework includes data structures and algorithms, computer architecture, object-oriented programming, operating systems, database management and computer networks.",
      target: "about",
    };
  if (
    /who is|who are|education|study|college|degree|background|journey|experience|introduc|about (taslim|him|yourself)/.test(
      q,
    )
  )
    return { text: profile.background, target: "about" };
  if (/^(ai work|ai projects|artificial intelligence projects)$/.test(q))
    return {
      text: "Enterprise AI Assistant finds answers in team documents and cites the sources. AgriFarm checks leaf photos for signs of disease in the browser.",
      target: "project1",
    };
  if (
    /how (do you|does this|does the guide) work|this portfolio|how were you built/.test(
      q,
    )
  )
    return {
      text: "Taslim wrote a Python script that weighs the words in each project. I use those weights in your browser to find matching work. No chat messages leave your device.",
      target: "about",
    };
  if (/python/.test(q) && !/agrifarm|enterprise|compare/.test(q))
    return {
      text: "Taslim uses Python for AgriFarm’s Flask prediction service and the FastAPI backend in Enterprise AI Assistant. Here, a Python script builds the guide’s search index before deployment.",
      target: "project1",
    };
  if (/hnsw|reciprocal rank|hybrid search|rbac|tenant|vector embedding/.test(q))
    return {
      text: "Enterprise AI Assistant combines keyword and vector search using PostgreSQL, pgvector, HNSW indexing and reciprocal rank fusion. Role-based permissions keep each organization’s documents separate.",
      target: "project1",
    };
  const matches = rank(q);
  const last = previous?.startsWith("project") ? Number(previous.slice(7)) : -1;
  const tech = /stack|technolog|tools|framework|languages|built with/.test(q);
  const follow =
    last >= 0 &&
    /\b(that|this|it|its|more|why|result|impact|problem|solution|stack|technologies)\b/.test(
      q,
    );
  let id = matches[0].score ? matches[0].i : follow ? last : -1;
  if (/another|next one|next project|something else/.test(q))
    id = (last + 1) % projects.length;
  if (/compare|difference|versus|\bvs\b/.test(q) && matches[1].score) {
    const [a, b] = matches.map((m) => projects[m.i]);
    return { text: a[3] + "\n\n" + b[3], target: "project" + matches[0].i };
  }
  if (/skills|toolkit|expertise/.test(q) || (id < 0 && tech))
    return { text: profile.skills, target: "about" };
  if (id < 0 && /projects|portfolio|recommend|work|start/.test(q))
    return {
      text: "For browser AI, start with AgriFarm. For document search with citations, see Enterprise AI Assistant. RecipeFinder covers API search, and Sushi Restaurant shows responsive design.",
      target: "project0",
    };
  if (id < 0)
    return {
      text: "I couldn’t find that in Taslim’s portfolio. Try “Compare AgriFarm and Enterprise AI Assistant” or ask about his education.",
    };
  const [name, , problem, solution, result, stack] = projects[id];
  const text =
    tech && !/fullstack/.test(q)
      ? name + " uses " + stack + "."
      : /problem|challenge/.test(q)
        ? name + " — " + problem
        : /result|impact|outcome/.test(q)
          ? name + " — " + result
          : solution + " " + result;
  return { text, target: "project" + id };
}
