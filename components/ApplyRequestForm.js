"use client";

import Button from "@/components/Button";

const schoolStages = ["Early Years", "Primary School", "Secondary School"];

const entryOptions = [
  "As soon as a place is available",
  "Next term",
  "Next academic year",
  "Not sure yet",
];

export default function ApplyRequestForm({ email }) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const guardianName = String(formData.get("guardianName") ?? "").trim();
    const replyTo = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const stage = String(formData.get("stage") ?? schoolStages[0]);
    const yearGroup = String(formData.get("yearGroup") ?? "").trim();
    const entryPlan = String(formData.get("entryPlan") ?? entryOptions[3]);
    const message = String(formData.get("message") ?? "").trim();
    const subject = encodeURIComponent("Application details request");
    const body = encodeURIComponent(
      [
        `Parent/guardian name: ${guardianName}`,
        `Email: ${replyTo}`,
        `Phone: ${phone || "Not provided"}`,
        `School stage: ${stage}`,
        `Year group or age: ${yearGroup || "Not provided"}`,
        `Intended start: ${entryPlan}`,
        "",
        "Additional details:",
        message || "None",
      ].join("\n"),
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-7">
        <h2 className="text-[28px]">Request application details</h2>
        <p className="mt-2 text-sm text-muted">
          Share these details and we’ll prepare an email for Admissions.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="application-guardian-name"
            className="mb-2 block text-sm font-semibold"
          >
            Parent or guardian name
          </label>
          <input
            id="application-guardian-name"
            name="guardianName"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="application-email"
            className="mb-2 block text-sm font-semibold"
          >
            Email address
          </label>
          <input
            id="application-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="application-phone"
            className="mb-2 block text-sm font-semibold"
          >
            Phone number{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="application-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={32}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="application-stage"
            className="mb-2 block text-sm font-semibold"
          >
            School stage
          </label>
          <select
            id="application-stage"
            name="stage"
            defaultValue={schoolStages[0]}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {schoolStages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="application-year-group"
            className="mb-2 block text-sm font-semibold"
          >
            Child’s age or year group{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="application-year-group"
            name="yearGroup"
            type="text"
            maxLength={80}
            placeholder="e.g. age 5 or Primary 2"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="application-entry-plan"
            className="mb-2 block text-sm font-semibold"
          >
            When are you hoping to start?
          </label>
          <select
            id="application-entry-plan"
            name="entryPlan"
            defaultValue={entryOptions[3]}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            {entryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="application-message"
            className="mb-2 block text-sm font-semibold"
          >
            Questions or additional details{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="application-message"
            name="message"
            rows={4}
            maxLength={2000}
            className="w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit">Continue in email app</Button>
        <p className="max-w-[360px] text-xs text-muted">
          This request is not a completed application. Admissions will confirm
          the current requirements and next steps.
        </p>
      </div>
    </form>
  );
}
