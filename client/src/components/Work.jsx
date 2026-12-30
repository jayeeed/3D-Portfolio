import { platforms, projects } from "../content";
import RotateDemo from "./RotateDemo";
import TesonDemo from "./TesonDemo";

const Work = () => (
  <section id="work" className="wrap py-16 sm:py-20">
    <h2 className="display text-3xl sm:text-4xl">Selected work</h2>
    <div className="mt-8 grid gap-x-10 gap-y-12 lg:grid-cols-3">
      {platforms.map((p) => (
        <article key={p.name} className="border-t-2 border-accent pt-5">
          <h3 className="text-2xl font-semibold">{p.name}</h3>
          <p className="mt-1 text-muted">{p.kind}</p>
          <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 marker:text-accent">
            {p.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="mt-4 text-muted">{p.stack.join(", ")}</p>
          {p.href && (
            <a href={p.href} className="link inline-block py-2">
              Visit {p.name}
            </a>
          )}
        </article>
      ))}
    </div>

    <h2 className="display mt-20 text-3xl sm:text-4xl">Try my libraries</h2>
    <p className="mt-3 max-w-xl text-muted">
      Two of my open-source packages, running in your browser.
    </p>

    <div className="mt-10 grid gap-x-12 gap-y-14 lg:grid-cols-2">
      <article className="min-w-0">
        <h3 className="text-2xl font-semibold">gemini-rotate</h3>
        <p className="mt-2 max-w-prose text-muted">
          Gemini calls fail when a key runs out of quota or a model is
          overloaded. This library moves to the next key or model until one
          answers. Break something and send a request; responses here are
          simulated. It had 14,245 npm downloads in the year to December 2026.
        </p>
        <p className="flex gap-5">
          <a className="link py-2" href="https://pypi.org/project/gemini-rotate/">
            PyPI
          </a>
          <a className="link py-2" href="https://www.npmjs.com/package/gemini-rotate">
            npm
          </a>
          <a className="link py-2" href="https://github.com/jayeeed/gemini-rotate">
            Code
          </a>
        </p>
        <RotateDemo />
      </article>

      <article className="min-w-0">
        <h3 className="text-2xl font-semibold">TEson</h3>
        <p className="mt-2 max-w-prose text-muted">
          JSON repeats every field name, and language models charge for each
          repetition. TEson flattens JSON, including nested records, into
          compact CSV. Edit the input to see what it saves.
        </p>
        <p className="flex gap-5">
          <a className="link py-2" href="https://pypi.org/project/teson/">
            PyPI
          </a>
          <a className="link py-2" href="https://github.com/jayeeed/TEson">
            Code
          </a>
        </p>
        <TesonDemo />
      </article>
    </div>

    <h3 className="mt-16 text-2xl font-semibold">More open source</h3>
    <ul className="mt-4">
      {projects.map((p) => (
        <li
          key={p.name}
          className="grid gap-x-8 gap-y-1 border-t border-line py-5 md:grid-cols-[12rem_1fr_auto]"
        >
          <h4 className="text-lg font-semibold">{p.name}</h4>
          <div>
            <p className="max-w-prose">{p.what}</p>
            <p className="mt-1 text-muted">{p.stack.join(", ")}</p>
          </div>
          <p className="flex gap-5">
            {p.links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="link py-2 md:py-0"
                aria-label={`${label}: ${p.name}`}
              >
                {label}
              </a>
            ))}
          </p>
        </li>
      ))}
    </ul>
  </section>
);

export default Work;
