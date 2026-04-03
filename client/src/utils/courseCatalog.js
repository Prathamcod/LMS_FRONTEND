import courses from "./courses";

const categories = [
  "Web Development",
  "UI/UX Design",
  "Marketing",
  "Data Science",
  "Web Development",
  "Business",
  "Data Science",
  "UI/UX Design",
  "Web Development",
  "Business",
];

const levels = [
  "Beginner",
  "Intermediate",
  "Beginner",
  "Advanced",
  "Intermediate",
  "Beginner",
  "Advanced",
  "Beginner",
  "Intermediate",
  "Beginner",
];

const durations = [12, 9, 8, 16, 11, 7, 18, 10, 14, 6];

const categoryLearnMap = {
  "Web Development": [
    "Build modern responsive websites from scratch",
    "Understand JavaScript fundamentals and ES6 concepts",
    "Create real-world projects with modern frontend tools",
    "Deploy applications with production-ready practices",
  ],
  "UI/UX Design": [
    "Apply core design principles for web and mobile products",
    "Create user flows, wireframes, and interactive prototypes",
    "Build design systems with reusable components",
    "Conduct user-focused design improvements",
  ],
  Marketing: [
    "Plan high-converting digital campaigns",
    "Run SEO and content strategy effectively",
    "Measure growth with analytics and reporting",
    "Optimize paid campaigns for better ROI",
  ],
  "Data Science": [
    "Analyze data with practical Python workflows",
    "Build predictive models for business use-cases",
    "Visualize insights for decision making",
    "Work on end-to-end data projects",
  ],
  Business: [
    "Build strategic thinking for business decisions",
    "Improve communication and leadership skills",
    "Understand finance and growth fundamentals",
    "Apply frameworks to real scenarios",
  ],
};

const categoryCurriculumMap = {
  "Web Development": [
    {
      title: "Module 1: Introduction",
      lessons: [
        { title: "Welcome to the course", duration: "08:30" },
        { title: "Course roadmap", duration: "11:20" },
        { title: "Development setup", duration: "18:15" },
      ],
    },
    {
      title: "Module 2: HTML & CSS Fundamentals",
      lessons: [
        { title: "Semantic HTML structure", duration: "20:40" },
        { title: "Styling with modern CSS", duration: "32:10" },
        { title: "Responsive layout basics", duration: "27:55" },
      ],
    },
    {
      title: "Module 3: JavaScript Core",
      lessons: [
        { title: "Variables, functions, and arrays", duration: "34:20" },
        { title: "DOM interactions", duration: "26:50" },
        { title: "Project: Interactive web page", duration: "42:30" },
      ],
    },
  ],
  "UI/UX Design": [
    {
      title: "Module 1: UX Foundations",
      lessons: [
        { title: "User-centered design", duration: "12:30" },
        { title: "Design process overview", duration: "15:10" },
        { title: "Research methods", duration: "22:50" },
      ],
    },
    {
      title: "Module 2: Wireframing & Prototyping",
      lessons: [
        { title: "Low-fidelity wireframes", duration: "17:15" },
        { title: "Interactive prototyping", duration: "24:40" },
        { title: "Design critique", duration: "19:55" },
      ],
    },
  ],
  Marketing: [
    {
      title: "Module 1: Marketing Strategy",
      lessons: [
        { title: "Target audience research", duration: "14:10" },
        { title: "Positioning fundamentals", duration: "16:20" },
        { title: "Campaign planning", duration: "21:00" },
      ],
    },
    {
      title: "Module 2: Channels & Growth",
      lessons: [
        { title: "SEO and content", duration: "19:10" },
        { title: "Paid ads basics", duration: "23:35" },
        { title: "Analytics and optimization", duration: "27:40" },
      ],
    },
  ],
  "Data Science": [
    {
      title: "Module 1: Data Science Essentials",
      lessons: [
        { title: "Data science workflow", duration: "13:25" },
        { title: "Python setup", duration: "18:45" },
        { title: "Data exploration", duration: "29:15" },
      ],
    },
    {
      title: "Module 2: Modeling",
      lessons: [
        { title: "Feature engineering", duration: "21:35" },
        { title: "Model training", duration: "34:25" },
        { title: "Evaluation metrics", duration: "18:20" },
      ],
    },
  ],
  Business: [
    {
      title: "Module 1: Business Core",
      lessons: [
        { title: "Business fundamentals", duration: "12:40" },
        { title: "Strategic frameworks", duration: "19:10" },
        { title: "Decision making", duration: "17:30" },
      ],
    },
    {
      title: "Module 2: Execution & Leadership",
      lessons: [
        { title: "Team communication", duration: "16:50" },
        { title: "Operational planning", duration: "20:00" },
        { title: "Performance improvement", duration: "22:45" },
      ],
    },
  ],
};

const instructorAvatars = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
];

const reviewMessages = [
  "Great course! Very beginner friendly and practical.",
  "Clear explanations and strong project-based learning.",
  "Helped me improve my skills and confidence quickly.",
  "Well-structured lessons with useful real-world examples.",
];

export const catalogCourses = courses.map((course, index) => {
  const category = categories[index % categories.length];
  const level = levels[index % levels.length];
  const durationHours = durations[index % durations.length];
  const isFree = index % 4 === 0;
  const reviewCount = 850 + index * 230;
  const studentsEnrolled = 4200 + index * 1680;
  const curriculum = categoryCurriculumMap[category] || categoryCurriculumMap["Web Development"];
  const learnPoints = categoryLearnMap[category] || categoryLearnMap["Web Development"];

  const totalLectures = curriculum.reduce(
    (sum, moduleItem) => sum + moduleItem.lessons.length,
    0,
  );

  const courseDurationLabel = `${durationHours} hours`;

  return {
    ...course,
    category,
    level,
    durationHours,
    durationLabel: courseDurationLabel,
    priceValue: isFree ? 0 : Number(String(course.price).replace("$", "")),
    priceLabel: isFree ? "Free" : course.price,
    popularity: 1000 - index * 37,
    createdAt: new Date(2026, 1, 20 - index),
    shortDescription: `Learn ${category.toLowerCase()} through structured, expert-led lessons and practical projects.`,
    description:
      `This course is designed to help you build job-ready ${category.toLowerCase()} skills with practical, step-by-step guidance. You will learn key concepts, apply them in projects, and gain confidence to use them in real scenarios.`,
    reviewCount,
    studentsEnrolled,
    totalLectures,
    curriculum,
    learnPoints,
    requirements: [
      "Basic computer knowledge",
      "Internet connection",
      "No prior coding experience required",
    ],
    includes: [
      `${durationHours} hours on-demand video`,
      "Downloadable resources",
      "Lifetime access",
      "Certificate of completion",
      "Access on mobile and desktop",
    ],
    instructorProfile: {
      name: course.instructor,
      avatar: instructorAvatars[index % instructorAvatars.length],
      bio: `Senior ${category} instructor with 10+ years of industry experience helping learners build practical, real-world skills.`,
      coursesTaught: 6 + (index % 10),
      totalStudents: 12000 + index * 1900,
    },
    reviews: [
      {
        id: `${course.id}-r1`,
        name: "Sarah",
        rating: 5,
        comment: reviewMessages[index % reviewMessages.length],
      },
      {
        id: `${course.id}-r2`,
        name: "Michael",
        rating: 5,
        comment: "Helped me land my first role. The curriculum is very practical.",
      },
      {
        id: `${course.id}-r3`,
        name: "Aarav",
        rating: 4,
        comment: "Great content quality and very clear teaching style.",
      },
    ],
  };
});

export const getCourseById = (id) => {
  return catalogCourses.find((course) => Number(course.id) === Number(id));
};
