import { useRef, useState } from "react";
import { roles } from "../content";

const Fit = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + roles.length) % roles.length;
    setActive(next);
    tabs.current[next].focus();
  };

  return (
    <section id="fit" className="border-y border-line bg-panel">
      <div className="wrap py-16 sm:py-20">
        <h2 className="display text-3xl sm:text-4xl">
          What are you hiring for?
        </h2>
        <p className="mt-3 max-w-xl text-muted">
          Pick a role to see what I would bring to it, and where I have done it
          before.
        </p>
        <div
          role="tablist"
          aria-label="Role"
          className="mt-8 flex flex-col gap-2 sm:flex-row"
          onKeyDown={onKeyDown}
        >
          {roles.map((role, i) => (
            <button
              key={role.id}
              ref={(el) => (tabs.current[i] = el)}
              type="button"
              role="tab"
              id={`tab-${role.id}`}
              aria-controls={`panel-${role.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={`btn justify-start ${i === active ? "btn-solid" : "btn-quiet"}`}
            >
              {role.label}
            </button>
          ))}
        </div>
        {roles.map((role, i) => (
          <div
            key={role.id}
            role="tabpanel"
            id={`panel-${role.id}`}
            aria-labelledby={`tab-${role.id}`}
            hidden={i !== active}
            className="mt-10"
          >
            <p className="max-w-2xl text-xl sm:text-2xl">{role.pitch}</p>
            <ul className="mt-8 grid gap-x-12 md:grid-cols-2">
              {role.proof.map((item) => (
                <li key={item.claim} className="border-t border-line py-5">
                  <h3 className="text-lg font-semibold">{item.claim}</h3>
                  <p className="mt-1 max-w-prose text-muted">{item.evidence}</p>
                  <a href={item.href} className="link mt-1 inline-block py-2">
                    {item.source}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Fit;
