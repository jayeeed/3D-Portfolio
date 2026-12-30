import { useState } from "react";
import { person, RESUME_PDF } from "../content";

const links = [
  ["#fit", "Why hire me"],
  ["#work", "Work"],
  ["#experience", "Experience"],
  ["#contact", "Contact"],
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ink/95">
      <div className="wrap flex min-h-16 flex-wrap items-center gap-x-3 md:gap-x-8">
        <a href="#top" className="mr-auto py-3 font-semibold">
          {person.name}
        </a>
        <nav
          id="nav"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} order-last w-full pb-4 md:order-none md:block md:w-auto md:pb-0`}
        >
          <ul className="md:flex md:gap-7">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-muted transition-colors hover:text-paper"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={RESUME_PDF} className="btn btn-quiet min-h-10 px-4 max-[359px]:hidden">
          Resume
        </a>
        <button
          type="button"
          className="min-h-11 px-2 text-muted md:hidden"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
};

export default Header;
