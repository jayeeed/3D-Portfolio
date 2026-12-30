import { person } from "../content";

const Footer = () => (
  <footer className="border-t border-line text-sm text-muted">
    <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 py-8">
      <p>
        {person.name}, {person.city}, {person.country}
      </p>
      <p>
        Robot:{" "}
        <a
          className="underline"
          href="https://sketchfab.com/3d-models/late-cuterobotchallenge-cb2a7911a5f243dcbe8480946a3bd5fe"
        >
          Late
        </a>{" "}
        by Omabuarts Studio,{" "}
        <a
          className="underline"
          href="https://creativecommons.org/licenses/by-nc/4.0/"
        >
          CC BY-NC 4.0
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
