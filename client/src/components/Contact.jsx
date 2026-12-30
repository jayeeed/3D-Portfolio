import { useState } from "react";
import { person } from "../content";

const API = import.meta.env.VITE_APP_API;

const Contact = () => {
  const [status, setStatus] = useState("idle");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = `mailto:${person.email}`;
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    // Without a mail server, hand the message to the visitor's own mail app
    if (!API) {
      const subject = encodeURIComponent(`Message from ${data.name}`);
      const body = encodeURIComponent(
        `${data.message}\n\n${data.name}\n${data.email}`
      );
      location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
      setStatus("handoff");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`${API}/email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Email API returned ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="border-t border-line bg-panel">
      <div className="wrap grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
        <div>
          <h2 className="display text-3xl sm:text-4xl">
            Tell me what you are building
          </h2>
          <p className="mt-4 max-w-md text-muted">
            A role, a project or a question about my work: email is the fastest
            way to reach me.
          </p>
          <p className="mt-8">
            <a
              href={`mailto:${person.email}`}
              className="link break-all text-lg sm:text-xl"
            >
              {person.email}
            </a>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" className="btn btn-quiet" onClick={copy}>
              <span aria-live="polite">
                {copied ? "Email copied" : "Copy email"}
              </span>
            </button>
            <a href={person.linkedin} className="btn btn-quiet">
              LinkedIn
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <label className="block">
            Your name
            <input
              name="name"
              required
              maxLength={80}
              autoComplete="name"
              className="field mt-2"
            />
          </label>
          <label className="block">
            Your email
            <input
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              className="field mt-2"
            />
          </label>
          <label className="block">
            Message
            <textarea
              name="message"
              required
              rows={5}
              maxLength={5000}
              className="field mt-2"
            />
          </label>
          <button
            type="submit"
            className="btn btn-solid"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending" : "Send message"}
          </button>
          <p role="status" className="min-h-[1.75rem]">
            {status === "sent" && "Message sent. I will reply by email."}
            {status === "handoff" &&
              "Your mail app should now be open with this message. If it is not, write to the address on this page."}
            {status === "failed" && (
              <span className="text-fail">
                The message was not sent. Please email {person.email} instead.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
