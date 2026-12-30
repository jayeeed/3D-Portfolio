import { StrictMode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App.jsx";
import { education, person, seo, SITE_URL, skills } from "./content";

export { SITE_URL };

export const renderApp = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: person.name,
    alternateName: "Jayed",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/me.jpg`,
    jobTitle: person.role,
    description: seo.description,
    email: `mailto:${person.email}`,
    worksFor: { "@type": "Organization", name: person.employer },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    address: {
      "@type": "PostalAddress",
      addressLocality: person.city,
      addressCountry: "BD",
    },
    knowsAbout: skills.flatMap(([, list]) => list.split(", ")),
    sameAs: [person.github, person.linkedin],
  },
};

const Head = ({ title, description }) => (
  <>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={`${SITE_URL}/`} />
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content={person.name} />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={`${SITE_URL}/`} />
    <meta property="og:image" content={`${SITE_URL}/og.jpg`} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta
      property="og:image:alt"
      content={`${person.name}, ${person.role}. ${person.headline}`}
    />
    <meta name="twitter:card" content="summary_large_image" />
  </>
);

export const renderHead = () =>
  renderToStaticMarkup(<Head {...seo} />) +
  `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`;
