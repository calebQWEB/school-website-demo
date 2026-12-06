export const site = {
  name: "Mate Group of Schools",
  shortName: "Mate",
  suffix: "Group of Schools",
  year: 2026,
  tagline: "Curiosity today. Capability tomorrow.",
  description:
    "MNPS, established in 1973, and MCHS, established in 2000, were founded by Ven. & Mrs. V.S. Adenugba. Christian schools with an international curriculum and moral and spiritual emphasis.",
  email: "info@Mate-Schools.org",
  // TODO: The school's pages list the MCHS address as both "8" and "12" Doyin Omololu Street. Confirm with the school.
  campuses: [
    {
      shortName: "MNPS",
      name: "Mate Nursery and Primary School (MNPS)",
      address: "Mate Drive, Off Davies Street, Ketu, Lagos, Nigeria",
      phone: "+234 (0)14545901",
      tel: "+23414545901",
    },
    {
      shortName: "MCHS",
      name: "Mate Comprehensive High School (MCHS)",
      address: "8, Doyin Omololu Street, Ketu, Lagos, Nigeria",
      phone: "+234 (0)14545902",
      tel: "+23414545902",
    },
  ],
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
