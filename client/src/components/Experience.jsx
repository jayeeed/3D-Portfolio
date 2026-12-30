import { certifications, education, experience, person, skills } from "../content";

const Experience = () => (
  <section id="experience" className="border-t border-line">
    <div className="wrap grid gap-x-16 gap-y-14 py-16 sm:py-20 lg:grid-cols-[1fr_20rem]">
      <div>
        <h2 className="display text-3xl sm:text-4xl">Experience</h2>
        <ol className="mt-8">
          {experience.map((job) => (
            <li key={job.company} className="border-t border-line py-7">
              <h3 className="text-xl font-semibold">
                {job.title}, {job.company}
              </h3>
              <p className="mt-1 text-muted">
                {job.dates}, {job.place}
              </p>
              <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 marker:text-accent">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-10">
        <img
          src="/me.jpg"
          alt={`Portrait of ${person.name}`}
          width="720"
          height="900"
          loading="lazy"
          className="w-full max-w-[20rem] rounded-md"
        />
        <div>
          <h2 className="text-2xl font-semibold">Skills</h2>
          <dl className="mt-4 space-y-4">
            {skills.map(([group, list]) => (
              <div key={group}>
                <dt className="font-semibold">{group}</dt>
                <dd className="text-muted">{list}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Education</h2>
          <p className="mt-4 font-semibold">{education.degree}</p>
          <p className="text-muted">
            {education.school}, {education.dates}
          </p>
          <p className="mt-2 text-muted">{education.detail}</p>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">Certifications</h2>
          <dl className="mt-4 space-y-4">
            {certifications.map(([name, issuer]) => (
              <div key={name}>
                <dt className="font-semibold">{name}</dt>
                <dd className="text-muted">{issuer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
