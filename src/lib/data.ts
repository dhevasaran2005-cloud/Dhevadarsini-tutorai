export type Review = {
  id: number;
  name: string;
  avatarId: string;
  rating: number;
  comment: string;
};

export type Tutor = {
  id: string;
  name: string;
  subject: string;
  price: number;
  availability: string[];
  experience: string;
  bio: string;
  imageUrl: string;
  imageId: string;
  reviews: Review[];
  rating: number;
};

export const tutors: Tutor[] = [
  {
    id: "1",
    name: "Dr. Evelyn Reed",
    subject: "Physics",
    price: 75,
    availability: ["Weekdays"],
    experience: "10+ years as a university professor",
    bio: "With a Ph.D. in Astrophysics, I specialize in making complex physics concepts understandable and exciting. My sessions are interactive, focusing on problem-solving and building a strong conceptual foundation.",
    imageUrl: "https://picsum.photos/seed/tutor1/600/400",
    imageId: "tutor1",
    reviews: [
      { id: 1, name: "Sam Jones", avatarId: "avatar1", rating: 5, comment: "Dr. Reed is amazing! She made quantum mechanics make sense." },
      { id: 2, name: "Maria Garcia", avatarId: "avatar2", rating: 5, comment: "Best physics tutor I've ever had. Highly recommend." },
    ],
    rating: 5.0,
  },
  {
    id: "2",
    name: "Ben Carter",
    subject: "Mathematics",
    price: 60,
    availability: ["Weekdays", "Weekends"],
    experience: "8 years of high school and college-level math tutoring",
    bio: "I'm a patient and methodical tutor who believes anyone can excel at math. From algebra to calculus, I break down problems into manageable steps and focus on building confidence.",
    imageUrl: "https://picsum.photos/seed/tutor2/600/400",
    imageId: "tutor2",
    reviews: [
      { id: 3, name: "Leo Kim", avatarId: "avatar3", rating: 5, comment: "Ben is a lifesaver. My calculus grades have improved dramatically." },
      { id: 4, name: "Chloe Chen", avatarId: "avatar4", rating: 4, comment: "Very helpful and patient." },
    ],
    rating: 4.5,
  },
  {
    id: "3",
    name: "Clara Oswald",
    subject: "Literature",
    price: 50,
    availability: ["Weekends"],
    experience: "5 years teaching English Literature",
    bio: "I'm passionate about the stories that shape our world. I help students with literary analysis, essay writing, and developing a deeper appreciation for classic and contemporary works.",
    imageUrl: "https://picsum.photos/seed/tutor3/600/400",
    imageId: "tutor3",
    reviews: [
      { id: 5, name: "Olivia Brown", avatarId: "avatar5", rating: 5, comment: "Clara's passion for literature is infectious! My writing has improved so much." },
      { id: 6, name: "Noah Taylor", avatarId: "avatar6", rating: 5, comment: "Incredibly insightful and helped me prepare for my AP Lit exam." },
    ],
    rating: 5.0,
  },
  {
    id: "4",
    name: "Marcus Holloway",
    subject: "Computer Science",
    price: 80,
    availability: ["Weekdays", "Weekends"],
    experience: "Software Engineer with 6 years of industry experience",
    bio: "I offer practical, real-world coding instruction in Python, JavaScript, and Java. Whether you're a beginner or looking to master advanced topics, I provide hands-on projects and interview prep.",
    imageUrl: "https://picsum.photos/seed/tutor4/600/400",
    imageId: "tutor4",
    reviews: [
      { id: 7, name: "Ethan Martinez", avatarId: "avatar7", rating: 5, comment: "Marcus is a coding wizard. He explains complex algorithms so clearly." },
      { id: 8, name: "Ava Williams", avatarId: "avatar8", rating: 5, comment: "Helped me build my first full-stack application. Awesome tutor!" },
    ],
    rating: 5.0,
  },
  {
    id: "5",
    name: "Sofia Rossi",
    subject: "Chemistry",
    price: 65,
    availability: ["Weekdays"],
    experience: "7 years as a lab researcher and tutor",
    bio: "I bring chemistry to life by connecting it to everyday phenomena. I focus on visual learning and hands-on examples to master everything from stoichiometry to organic chemistry.",
    imageUrl: "https://picsum.photos/seed/tutor5/600/400",
    imageId: "tutor5",
    reviews: [
        { id: 9, name: "James Miller", avatarId: "avatar9", rating: 5, comment: "Finally understood organic chemistry reactions thanks to Sofia!"},
        { id: 10, name: "Isabella Wilson", avatarId: "avatar10", rating: 4, comment: "Great at explaining difficult topics."},
    ],
    rating: 4.5,
  },
  {
    id: "6",
    name: "David Chen",
    subject: "History",
    price: 55,
    availability: ["Weekends"],
    experience: "Masters in World History, 4 years tutoring",
    bio: "History is a collection of incredible stories. I help students navigate timelines, understand cause and effect, and develop critical thinking skills to analyze historical events from multiple perspectives.",
    imageUrl: "https://picsum.photos/seed/tutor6/600/400",
    imageId: "tutor6",
    reviews: [
        { id: 11, name: "Liam Anderson", avatarId: "avatar11", rating: 5, comment: "David makes history so engaging and fun."},
        { id: 12, name: "Emma Johnson", avatarId: "avatar12", rating: 5, comment: "Helped me ace my AP World History exam. He knows everything!"},
    ],
    rating: 5.0,
  }
];
