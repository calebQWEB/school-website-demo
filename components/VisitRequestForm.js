"use client";

import Button from "@/components/Button";

const schoolStages = [
  "Early Years",
  "Primary School",
  "Secondary School",
  "General campus visit",
];

export default function VisitRequestForm({ email }) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const replyTo = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const stage = String(formData.get("stage") ?? schoolStages[0]);
    const preferredDate = String(formData.get("preferredDate") ?? "").trim();
    const preferredTime = String(formData.get("preferredTime") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();
    const subject = encodeURIComponent("Campus visit request");
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${replyTo}`,
        `Phone: ${phone || "Not provided"}`,
        `School stage: ${stage}`,
        `Preferred date: ${preferredDate || "Flexible"}`,
        `Preferred time: ${preferredTime || "Flexible"}`,
        "",
        "Additional details:",
        notes || "None",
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
        <h2 className="text-[28px]">Request a campus visit</h2>
        <p className="mt-2 text-sm text-muted">
          Your email app will open with a draft for you to review and send.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="visit-name"
            className="mb-2 block text-sm font-semibold"
          >
            Your name
          </label>
          <input
            id="visit-name"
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
            htmlFor="visit-email"
            className="mb-2 block text-sm font-semibold"
          >
            Email address
          </label>
          <input
            id="visit-email"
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
            htmlFor="visit-phone"
            className="mb-2 block text-sm font-semibold"
          >
            Phone number <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="visit-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={32}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="visit-stage"
            className="mb-2 block text-sm font-semibold"
          >
            School stage
          </label>
          <select
            id="visit-stage"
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
            htmlFor="visit-date"
            className="mb-2 block text-sm font-semibold"
          >
            Preferred date <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="visit-date"
            name="preferredDate"
            type="date"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="visit-time"
            className="mb-2 block text-sm font-semibold"
          >
            Preferred time <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="visit-time"
            name="preferredTime"
            type="text"
            placeholder="e.g. Morning or flexible"
            maxLength={80}
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="visit-notes"
            className="mb-2 block text-sm font-semibold"
          >
            Anything you’d like us to know?{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="visit-notes"
            name="notes"
            rows={4}
            maxLength={2000}
            className="w-full resize-y rounded-xl border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button type="submit">Continue in email app</Button>
        <p className="max-w-[360px] text-xs text-muted">
          The visit is only arranged after Admissions replies to confirm a time.
        </p>
      </div>
    </form>
  );
}
