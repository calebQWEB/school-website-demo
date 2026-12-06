export const about = {
  kicker: "Why Mate",
  title: "A community built around every child.",
  text: "Christian schools for all denominations; non-Christians are welcome too. Their international curriculum supports moral and spiritual development.",
  history:
    "Mate means “God’s help”. Mate Nursery/Primary School (MNPS) was established in 1973 and Mate Comprehensive High School (MCHS) in 2000. Both were founded by Ven. & Mrs. V.S. Adenugba. Mate celebrated its 50th anniversary in 2023.",
  admissionStatement:
    "Admission is open to children from all races, nationalities, religions, creed and social-economic background.",
  purpose:
    "The schools aim to train them for life, to be useful to themselves and the nation, and to instil social values and the love of Nigeria.",
  motto: "God First is the secret of success",
  coreValues: [
    "Discipline",
    "Commitment",
    "Diligence",
    "Spiritual Development",
  ],
  vision:
    "To train and develop children who are God fearing, role model and who have great respect for their parents and country as a whole.",
  mission:
    "Mate exists to provide moral, spiritual and academic training for the pupils through a fully integrated curriculum.",
  quote: "Every child, known by name.",
  stats: [
    { value: "50+", label: "Years of excellence (since 1973)" },
    { value: "20", label: "Maximum class size" },
    { value: "1:11", label: "Teacher-to-student ratio (High School)" },
  ],
};

export const programs = {
  kicker: "Academics",
  title: "Programs for every stage of growth.",
  text: "Across MNPS and MCHS, an international curriculum supports academic learning, Christian values, moral and spiritual development, and a love of Nigeria.",
  items: [
    {
      age: "Child care",
      title: "The Crèche",
      text: "Exceptional levels of child care coupled with endless opportunities to promote a wholesome development in our young children.",
      image: "/images/early-1.jpeg",
      imageAlt: "Young child wearing a school uniform",
      href: "/early-years",
    },
    {
      age: "Ages 2–5",
      title: "Early Years · MNPS",
      text: "Play-based learning that builds curiosity, language and social confidence.",
      image: "/images/earlys-1.png",
      imageAlt: "Early Years pupil in school uniform",
      href: "/early-years",
    },
    {
      age: "Ages 5–11",
      title: "Primary School · MNPS",
      text: "Strong literacy, numeracy and science foundations with hands-on projects and clubs.",
      image: "/images/primarys-1.png",
      imageAlt: "Primary School pupil in school uniform",
      href: "/primary-school",
    },
    {
      age: "Ages 11–18",
      title: "Mate Comprehensive High School (MCHS)",
      text: "Rigorous exam preparation, mentoring and career guidance for university success.",
      image: "/images/secondarys-1.png",
      imageAlt: "Secondary School pupil in school uniform",
      href: "/secondary-school",
    },
  ],
};

export const admissions = {
  kicker: "Admissions",
  title: "Joining Mate is simple.",
  text: "Three steps from first enquiry to your child’s first day.",
  steps: [
    {
      n: "1",
      title: "Inquire",
      text: "Tell us about your child and request application information and the current fee guide.",
      cta: "Inquire",
      href: "/admissions#enquire",
    },
    {
      n: "2",
      title: "Visit",
      text: "Tour the campus, meet teachers and see classes in action.",
      cta: "Book a visit",
      href: "/schedule-visit",
    },
    {
      n: "3",
      title: "Apply",
      text: "Request application details and learn about the next steps.",
      cta: "Request application details",
      href: "/apply-now",
    },
  ],
};

export const news = {
  kicker: "News & Media",
  title: "Life at Mate.",
  featured: {
    tag: "Featured",
    date: "18 November 2026",
    title: "Ideas with impact at the Science & Innovation Fair",
    text: "Students turn curiosity into practical projects inspired by questions in science, technology and everyday Nigerian life.",
    detail:
      "From exploring ways to save water to building simple working models, students share their thinking, test ideas and explain what they learned. The fair celebrates thoughtful questions, collaboration and the confidence to keep experimenting.",
    image: "/images/sciencefare.webp",
    imageAlt: "Students celebrate a science olympiad award with their team",
  },
  stories: [
    {
      category: "Learning",
      date: "5 November 2026",
      title: "A celebration of stories from Nigeria",
      text: "Primary learners share folktales, poems and original writing, discovering how stories connect language, memory and imagination.",
      image: "/images/reading.jpg",
      imageAlt: "Students celebrating an academic achievement together",
    },
    {
      category: "Student life",
      date: "21 October 2026",
      title: "Teamwork takes centre stage",
      text: "Students bring energy and encouragement to a day of house activities, showing that effort and fair play matter as much as the result.",
      image: "/images/houseactivity.jpg",
      imageAlt: "Students competing together during a school sports event",
    },
    {
      category: "Community",
      date: "2 October 2026",
      title: "Small actions, shared responsibility",
      text: "Class groups exchange ideas for caring for shared spaces and making everyday choices with their school community in mind.",
      image: "/images/teamwork.webp",
      imageAlt: "Students gather together at a school community event",
    },
  ],
  media: [
    {
      title: "Science in action",
      text: "Testing ideas, recording observations and learning from each attempt.",
      image: "/images/sciencelife.webp",
      imageAlt:
        "Students carry out a science investigation in a school laboratory",
    },
    {
      title: "Stories on stage",
      text: "A moment from reading, recitation and creative performance.",
      image: "/images/celebration.webp",
      imageAlt: "Students perform a traditional dance at a school celebration",
    },
    {
      title: "Learning together",
      text: "Students share their thinking and work through a challenge as a team.",
      image: "/images/nigerian-school-debate.jpg",
      imageAlt: "A student shares ideas with an audience at school",
    },
  ],
  events: [
    // TODO: confirm real event names and dates with school
    {
      month: "DEC",
      day: "12",
      title: "Christmas Concert",
      text: "Sample only · Music and drama evening, Main Hall",
    },
    {
      month: "JAN",
      day: "20",
      title: "Inter-House Sports Day",
      text: "Sample only · Races, team games and house spirit",
    },
    {
      month: "FEB",
      day: "22",
      title: "Open House",
      text: "Sample only · Meet our teachers",
    },
  ],
};

export const testimonial = {
  text: "Thanks again for inviting us to your nursery and primary school to do an assembly. They were all well behaved and orderly even when they were not aware of our presence in the past week. The pupils are a real credit to your school.",
  by: "Emily Iwuala, Education Inspector Officer.",
};

export const finalCta = {
  title: "Give your child the Mate advantage.",
  text: "Request application details from the schools.",
  button: "Start Your Application",
};

export const calendar = {
  title: "School Calendar",
  viewAllLabel: "View Calendar",
  viewAllHref: "/calendar",
  events: [
    {
      title: "First Term Resumption",
      start: "2026-09-14",
      end: "2026-09-14",
      time: "All day",
      dateLabel: "Monday, 14 September 2026",
      category: "Term date",
      description: "Students return on Monday, 14 September 2026.",
      featured: true,
    },
    {
      title: "First Term Mid-Term Break",
      start: "2026-10-26",
      end: "2026-10-30",
      time: "All day",
      category: "School break",
      description: "A short break for students and staff.",
      featured: true,
    },
    {
      title: "Early Years Discovery Morning",
      start: "2026-11-13",
      end: "2026-11-13",
      time: "9:00 am – 12:00 pm",
      category: "School event",
      description: "A morning of play, exploration and shared activities.",
    },
    // TODO: confirm real event names and dates with school
    {
      title: "Christmas Concert",
      start: "2026-12-12",
      end: "2026-12-12",
      time: "4:00 pm – 7:00 pm",
      category: "Sample event",
      description: "Sample only; date is unconfirmed.",
    },
    {
      title: "First Term Closure",
      start: "2026-12-18",
      end: "2026-12-18",
      time: "All day",
      category: "Term date",
      description: "The first term ends for the winter break.",
      featured: true,
    },
    {
      title: "Second Term Resumption",
      start: "2027-01-11",
      end: "2027-01-11",
      time: "All day",
      category: "Term date",
      description: "Students return for the start of the second term.",
      featured: true,
    },
    {
      title: "Open Day – MNPS",
      start: "2027-02-18",
      end: "2027-02-18",
      time: "10:00 am – 3:00 pm",
      category: "School event",
      description: "Meet teachers and explore the MNPS campus.",
    },
    {
      title: "Open Day – MCHS",
      start: "2027-02-19",
      end: "2027-02-19",
      time: "10:00 am – 3:00 pm",
      category: "School event",
      description: "Meet teachers and explore the MCHS campus.",
    },
    {
      title: "Second Term Mid-Term Break",
      start: "2027-02-22",
      end: "2027-02-26",
      time: "All day",
      category: "School break",
      description: "A short break for students and staff.",
      featured: true,
    },
    {
      title: "Eid-el-Fitri Holiday",
      start: "2027-03-10",
      end: "2027-03-11",
      time: "All day",
      category: "Public holiday",
      description: "School is closed for the public holiday.",
      featured: true,
    },
    {
      title: "Good Friday",
      start: "2027-03-26",
      end: "2027-03-26",
      time: "All day",
      category: "Public holiday",
      description: "School is closed for the public holiday.",
      featured: true,
    },
    {
      title: "Easter Monday",
      start: "2027-03-29",
      end: "2027-03-29",
      time: "All day",
      category: "Public holiday",
      description: "School is closed for the public holiday.",
      featured: true,
    },
    {
      title: "Second Term Closure",
      start: "2027-04-16",
      end: "2027-04-16",
      time: "All day",
      category: "Term date",
      description: "The second term ends.",
      featured: true,
    },
    {
      title: "Workers’ Day",
      start: "2027-05-01",
      end: "2027-05-01",
      time: "All day",
      category: "Public holiday",
      description: "School is closed for the public holiday.",
      featured: true,
    },
    {
      title: "Third Term Resumption",
      start: "2027-05-03",
      end: "2027-05-03",
      time: "All day",
      category: "Term date",
      description: "Students return for the start of the third term.",
      featured: true,
    },
    {
      title: "Children’s Day Celebration",
      start: "2027-05-27",
      end: "2027-05-27",
      time: "School day",
      category: "School event",
      description: "A day of activities celebrating our students.",
    },
    {
      title: "Inter-House Sports Day",
      start: "2027-06-18",
      end: "2027-06-18",
      time: "9:00 am – 2:00 pm",
      category: "Sample event",
      description: "Sample only; date is unconfirmed.",
    },
    {
      title: "Graduation Ceremony",
      start: "2027-07-17",
      end: "2027-07-17",
      time: "10:00 am – 1:00 pm",
      category: "School event",
      description: "Celebrating the achievements of our graduating students.",
    },
    {
      title: "Third Term Closure",
      start: "2027-07-30",
      end: "2027-07-30",
      time: "All day",
      category: "Term date",
      description: "The school year ends for the summer break.",
      featured: true,
    },
  ],
};
