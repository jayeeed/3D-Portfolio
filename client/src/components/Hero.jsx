import { Component, lazy, Suspense, useEffect, useState } from "react";
import { facts, person, RESUME_PDF } from "../content";

const Robot = lazy(() => import("./Robot"));

// Without WebGL the page simply has no robot
class Optional extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const Hero = () => {
  const [showRobot, setShowRobot] = useState(false);

  // The 3D code is large, so load it only on wide screens, after the text
  useEffect(() => {
    if (!matchMedia("(min-width: 1024px)").matches) return;
    if (navigator.connection?.saveData) return;
    const load = () => setTimeout(() => setShowRobot(true), 300);
    if (document.readyState === "complete") load();
    else addEventListener("load", load, { once: true });
    return () => removeEventListener("load", load);
  }, []);

  return (
    <section id="top" className="wrap pb-14 pt-10 sm:pt-14">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_24rem]">
        <div>
          <h1>
            <span className="block text-lg font-medium text-accent">
              {person.name}, {person.role}
            </span>
            <span className="display mt-4 block max-w-[19ch] text-[2.4rem] leading-[1.06] sm:text-5xl lg:text-[3.6rem]">
              {person.headline}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{person.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={RESUME_PDF} className="btn btn-solid">
              Download resume
            </a>
            <a href="#contact" className="btn btn-quiet">
              Contact me
            </a>
            <a href={person.github} className="btn btn-quiet">
              GitHub
            </a>
            <a href={person.linkedin} className="btn btn-quiet">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="hidden h-[25rem] lg:block" aria-hidden="true">
          {showRobot && (
            <Optional>
              <Suspense fallback={null}>
                <Robot />
              </Suspense>
            </Optional>
          )}
        </div>
      </div>
      <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 max-w-[16rem] text-muted">{fact.label}</dt>
            <dd className="display text-3xl">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Hero;
