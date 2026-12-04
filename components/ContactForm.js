"use client";

import Button from "@/components/Button";

const topics = [
  "General enquiry",
  "Admissions",
  "Fees",
  "Campus visit",
  "News & media",
];

export default function ContactForm({ email }) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const replyTo = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? topics[0]);
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent(`${topic} from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${replyTo}\nTopic: ${topic}\n\n${message}`,
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-7">
        <h2 className="text-[28px]">Send us an enquiry</h2>
        <p className="mt-2 text-sm text-muted">
          Share a few details and we’ll prepare an email for you to review.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-semibold"
          >
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-semibold"
          >
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-topic"
            className="mb-2 block text-sm font-semibold"
          >
            What can we help with?
          </label>
          <select
            id="contact-topic"
            name="topic"
            defaultValue={topics[0]}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="mb-2 block text-sm font-semibold"
          >
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={3000}
            className="w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit">Continue in email app</Button>
        <p className="max-w-[360px] text-xs text-muted">
          This opens your email app; your message is only sent after you review
          and send the draft.
        </p>
      </div>
    </form>
  );
}
