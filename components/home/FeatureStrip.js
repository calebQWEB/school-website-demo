const features = [
  { title: "Academic Excellence", text: "Inquiry-led global curriculum" },
  { title: "Moral & Spiritual Growth", text: "Christian values and character" },
  { title: "Global Perspective", text: "A connected international community" },
  { title: "Future Ready", text: "Creativity, leadership and technology" },
];

export default function FeatureStrip() {
  return (
    <div className="relative z-5 mx-auto -mt-[60px] max-w-[1180px] px-7 lg:-mt-20">
      <div className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_30px_60px_-20px_rgba(8,16,40,0.35)] lg:grid-cols-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="border-b border-line p-5 odd:border-r lg:border-b-0 lg:border-r lg:p-[30px_28px] lg:last:border-r-0 [&:nth-child(n+3)]:border-b-0"
          >
            <span className="mb-[18px] block h-0.5 w-[26px] bg-accent" />
            <b className="mb-1 block font-serif text-[19px] leading-tight font-medium">
              {f.title}
            </b>
            <span className="text-[13.5px] text-muted">{f.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
