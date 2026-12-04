export const site = {
  name: "Mate Group of Schools",
  shortName: "Mate",
  suffix: "Group of Schools",
  year: 2026,
  tagline: "Curiosity today. Capability tomorrow.",
  description:
    "A future-ready education that develops confidence, character and the skills to contribute meaningfully in a changing world.",
  email: "info@mateschools.edu",
  phone: "+234 800 000 0000",
  address: "12 Academy Road, Lagos",
  nav: [
    { label: "About", href: "/about" },
    {
      label: "Academics",
      href: "/academics",
      children: [
        { label: "Courses", href: "/courses" },
        { label: "Curriculum overview", href: "/curriculum-overview" },
        { label: "Calendar", href: "/calendar" },
        { label: "Early years", href: "/early-years" },
        { label: "Primary School", href: "/primary-school" },
        { label: "Secondary School", href: "/secondary-school" },
      ],
    },
    { label: "Admissions", href: "/admissions" },
    { label: "News & Media", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
};
